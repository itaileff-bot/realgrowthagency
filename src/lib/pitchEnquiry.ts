import { z } from 'zod';
import type { Pitch } from '@/content/pitches/types';
import { PITCH_SLUG } from './pitchAccess';

/**
 * Core of the pitch enquiry endpoint, with its side effects injected so the
 * validation, throttling, honeypot and provider-failure paths can be tested
 * without Firebase or SES. The route adds origin, access and request plumbing.
 */
export const enquirySchema = z
  .object({
    slug: z.string().regex(PITCH_SLUG),
    name: z.string().trim().min(1).max(100),
    email: z.string().trim().toLowerCase().email().max(200),
    practice: z.string().trim().min(1).max(60),
    message: z.string().trim().max(1000).optional(),
    // Honeypot: hidden from people, filled in by bots.
    company: z.string().max(200).optional(),
  })
  .strict();

export type Lead = {
  name: string;
  email: string;
  practice: string;
  message: string;
  source: string;
  requestId: string;
};

export type OutboundEmail = { to: string; replyTo: string; subject: string; text: string; html: string };

export type EnquiryDeps = {
  requestId: string;
  ip: string;
  /** Throws an error whose message is RATE_LIMITED when the limit is hit. */
  rateLimit: (scope: string, identity: string, max: number, windowMs: number) => Promise<void>;
  store: (lead: Lead) => Promise<void>;
  send: (email: OutboundEmail) => Promise<{ sent: boolean; messageId?: string }>;
  owner: () => string | null;
  escapeHtml: (value: string) => string;
  log: {
    info: (message: string, fields: Record<string, unknown>) => void;
    warn: (message: string, fields: Record<string, unknown>) => void;
    error: (message: string, fields: Record<string, unknown>) => void;
  };
};

export type EnquiryResult = { status: number; body: { ok: boolean; error?: string; reference?: string } };

const fail = (status: number, error: string, reference?: string): EnquiryResult => ({
  status,
  body: { ok: false, error, ...(reference ? { reference } : {}) },
});

export async function processEnquiry(
  input: unknown,
  loadPitch: (slug: string) => Promise<Pitch | null>,
  deps: EnquiryDeps,
): Promise<EnquiryResult> {
  const { requestId, log } = deps;
  const parsed = enquirySchema.safeParse(input);
  if (!parsed.success) {
    log.warn('[pitch-enquiry] validation failed', { requestId, field: parsed.error.issues[0]?.path.join('.') || 'body', category: 'INVALID_INPUT' });
    return fail(400, 'Check your name, email and practice and try again.');
  }
  const { slug, name, email, practice, message, company } = parsed.data;

  const pitch = await loadPitch(slug);
  if (!pitch) return fail(403, 'This page is private.');
  const practiceLabel = pitch.close.practices.find((item) => item.id === practice)?.label;
  if (!practiceLabel) {
    log.warn('[pitch-enquiry] validation failed', { requestId, field: 'practice', category: 'INVALID_INPUT' });
    return fail(400, 'Check your name, email and practice and try again.');
  }

  try {
    await deps.rateLimit('pitch_enquiry_ip', deps.ip, 5, 60 * 60_000);
    // A filled honeypot gets the same answer as a real person, with nothing stored or sent.
    if (company) return { status: 200, body: { ok: true } };
    await deps.rateLimit('pitch_enquiry_email', email, 3, 24 * 60 * 60_000);
  } catch (error) {
    if (error instanceof Error && error.message === 'RATE_LIMITED') {
      return fail(429, 'Too many requests. Please try again later.');
    }
    throw error;
  }

  const source = pitch.leadSource;
  let stored = false;
  try {
    await deps.store({ name, email, practice, message: message || '', source, requestId });
    stored = true;
  } catch (error) {
    log.error('[pitch-enquiry] store failed', { requestId, source, category: error instanceof Error ? error.name : 'unknown' });
  }

  let emailed = false;
  let messageId: string | undefined;
  const owner = deps.owner();
  if (owner) {
    const escape = deps.escapeHtml;
    try {
      const result = await deps.send({
        to: owner,
        replyTo: email,
        subject: `[${source}] New enquiry: ${practiceLabel}`,
        text: `Source: ${source}\nName: ${name}\nEmail: ${email}\nPractice: ${practiceLabel}\n\n${message || '(no message)'}\n\nReference: ${requestId}`,
        html: `<p><strong>Source:</strong> ${escape(source)}</p><p><strong>Name:</strong> ${escape(name)}<br><strong>Email:</strong> ${escape(email)}<br><strong>Practice:</strong> ${escape(practiceLabel)}</p><p>${escape(message || '(no message)').replace(/\n/g, '<br>')}</p><p>Reference: ${requestId}</p>`,
      });
      emailed = result.sent;
      messageId = result.messageId;
    } catch (error) {
      log.error('[pitch-enquiry] sendEmail failed', { requestId, source, category: error instanceof Error ? error.name : 'unknown' });
    }
  }

  // SES acceptance means the provider took the message, not that it arrived.
  log.info('[pitch-enquiry] accepted', { requestId, source, stored, emailed, sesMessageId: messageId ?? null });

  if (!stored && !emailed) {
    return fail(503, 'We could not send that just now. Please use the booking link instead.', requestId);
  }
  return { status: 200, body: { ok: true } };
}
