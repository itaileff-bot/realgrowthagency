import test from 'node:test';
import assert from 'node:assert/strict';
import halkin from '../src/content/pitches/halkin';
import { processEnquiry, type EnquiryDeps, type Lead, type OutboundEmail } from '../src/lib/pitchEnquiry';

const valid = {
  slug: 'halkin',
  name: 'Sam <b>Founder</b>',
  email: 'Sam@Example.com',
  practice: 'outsourced-accounting',
  message: 'Line one\nLine two <script>',
};
const loadPitch = async (slug: string) => (slug === 'halkin' ? halkin : null);

function setup(overrides: Partial<EnquiryDeps> = {}) {
  const logs: { level: string; message: string; fields: Record<string, unknown> }[] = [];
  const stored: Lead[] = [];
  const sent: OutboundEmail[] = [];
  const limits: string[] = [];
  const deps: EnquiryDeps = {
    requestId: 'req-1',
    ip: '203.0.113.9',
    rateLimit: async (scope, identity) => {
      limits.push(`${scope}:${identity}`);
    },
    store: async (lead) => {
      stored.push(lead);
    },
    send: async (email) => {
      sent.push(email);
      return { sent: true, messageId: 'ses-message-123' };
    },
    owner: () => 'owner@example.com',
    escapeHtml: (value) => value.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`),
    log: {
      info: (message, fields) => logs.push({ level: 'info', message, fields }),
      warn: (message, fields) => logs.push({ level: 'warn', message, fields }),
      error: (message, fields) => logs.push({ level: 'error', message, fields }),
    },
    ...overrides,
  };
  return { deps, logs, stored, sent, limits };
}

test('success: stores the lead as pitch-halkin, emails the owner, logs the SES MessageId', async () => {
  const { deps, logs, stored, sent } = setup();
  const result = await processEnquiry(valid, loadPitch, deps);
  assert.deepEqual(result, { status: 200, body: { ok: true } });
  assert.equal(stored.length, 1);
  assert.equal(stored[0].source, 'pitch-halkin');
  assert.equal(stored[0].email, 'sam@example.com');
  assert.equal(sent.length, 1);
  assert.equal(sent[0].to, 'owner@example.com');
  assert.equal(sent[0].replyTo, 'sam@example.com');
  assert.match(sent[0].subject, /^\[pitch-halkin\]/);
  assert.doesNotMatch(sent[0].html, /<script>|<b>/, 'visitor text is escaped in the email');
  const accepted = logs.find((l) => l.message === '[pitch-enquiry] accepted');
  assert.equal(accepted?.fields.sesMessageId, 'ses-message-123');
  assert.equal(accepted?.fields.source, 'pitch-halkin');
});

test('invalid input: bad email, unknown practice, extra field, blank name', async () => {
  for (const patch of [{ email: 'nope' }, { practice: 'made-up' }, { extra: 1 }, { name: '   ' }]) {
    const { deps, stored, sent, logs } = setup();
    const result = await processEnquiry({ ...valid, ...patch }, loadPitch, deps);
    assert.equal(result.status, 400, JSON.stringify(patch));
    assert.equal(stored.length + sent.length, 0);
    const warn = logs.find((l) => l.level === 'warn');
    assert.ok(warn?.fields.field, 'logs the failing field name');
    assert.doesNotMatch(JSON.stringify(logs), /Sam|sam@example|Line one/, 'no raw input in logs');
  }
});

test('unknown pitch is refused', async () => {
  const { deps } = setup();
  assert.equal((await processEnquiry({ ...valid, slug: 'nobody' }, loadPitch, deps)).status, 403);
});

test('throttling: a rate limit returns 429 and stores nothing', async () => {
  const { deps, stored, sent } = setup({
    rateLimit: async () => {
      throw new Error('RATE_LIMITED');
    },
  });
  const result = await processEnquiry(valid, loadPitch, deps);
  assert.equal(result.status, 429);
  assert.equal(stored.length + sent.length, 0);
});

test('honeypot: looks like success but nothing is stored or sent', async () => {
  const { deps, stored, sent } = setup();
  const result = await processEnquiry({ ...valid, company: 'Bot Co' }, loadPitch, deps);
  assert.deepEqual(result, { status: 200, body: { ok: true } });
  assert.equal(stored.length + sent.length, 0);
});

test('provider failure: email down but lead stored is still success', async () => {
  const { deps, logs } = setup({
    send: async () => {
      throw Object.assign(new Error('boom'), { name: 'MessageRejected' });
    },
  });
  const result = await processEnquiry(valid, loadPitch, deps);
  assert.equal(result.status, 200);
  const error = logs.find((l) => l.message === '[pitch-enquiry] sendEmail failed');
  assert.equal(error?.fields.category, 'MessageRejected');
  assert.doesNotMatch(JSON.stringify(logs), /sam@example/);
});

test('provider failure: store and email both down returns 503 with a reference', async () => {
  const { deps } = setup({
    store: async () => {
      throw new Error('firestore down');
    },
    send: async () => ({ sent: false }),
  });
  const result = await processEnquiry(valid, loadPitch, deps);
  assert.equal(result.status, 503);
  assert.equal(result.body.reference, 'req-1');
});

test('non-rate-limit errors from the limiter are not swallowed', async () => {
  const { deps } = setup({
    rateLimit: async () => {
      throw new Error('firestore unreachable');
    },
  });
  await assert.rejects(processEnquiry(valid, loadPitch, deps), /firestore unreachable/);
});
