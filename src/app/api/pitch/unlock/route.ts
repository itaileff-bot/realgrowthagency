import { randomUUID } from 'node:crypto';
import { z } from 'zod';
import { assertSameOrigin } from '@/lib/apiSecurity';
import {
  PITCH_SLUG,
  checkCredential,
  pitchCookieName,
  pitchCookieOptions,
  readPitchEnv,
  signPitchCookie,
} from '@/lib/pitchAccess';
import { clientIp, enforcePublicRateLimit, RateLimitError } from '@/lib/rateLimit';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const schema = z
  .object({
    slug: z.string().regex(PITCH_SLUG),
    passphrase: z.string().trim().min(1).max(200),
  })
  .strict();

function reply(body: unknown, status = 200) {
  return Response.json(body, { status, headers: { 'Cache-Control': 'private, no-store' } });
}

/** Passphrase gate for a private pitch. Sets the access cookie on success. */
export async function POST(request: Request) {
  const requestId = randomUUID();
  try {
    assertSameOrigin(request);
    if (!request.headers.get('content-type')?.toLowerCase().startsWith('application/json')) throw new Error('INVALID_INPUT');
    if (Number(request.headers.get('content-length') || 0) > 1_000) throw new Error('INVALID_INPUT');
    const parsed = schema.safeParse(await request.json().catch(() => null));
    if (!parsed.success) {
      console.warn('[pitch-unlock] validation failed', { requestId, field: parsed.error.issues[0]?.path.join('.') || 'body', category: 'INVALID_INPUT' });
      throw new Error('INVALID_INPUT');
    }
    const { slug, passphrase } = parsed.data;

    // Per visitor only. A limit shared by everyone would let a stranger lock the real recipient out.
    await enforcePublicRateLimit('pitch_unlock_ip', clientIp(request), 10, 15 * 60_000);

    const { env, problems } = readPitchEnv();
    if (!env) {
      console.error('[pitch-unlock] configuration invalid', { requestId, category: 'CONFIG', problems });
      return reply({ ok: false, error: 'This page is unavailable right now.' }, 503);
    }
    if (!(await checkCredential(env, 'passphrase', slug, passphrase))) {
      console.warn('[pitch-unlock] passphrase rejected', { requestId, slug, category: 'DENIED' });
      return reply({ ok: false, error: 'That passphrase is not right.' }, 401);
    }

    const response = reply({ ok: true });
    response.headers.append(
      'Set-Cookie',
      serializeCookie(pitchCookieName(slug), await signPitchCookie(env.secret, slug)),
    );
    return response;
  } catch (error) {
    const code = error instanceof Error ? error.message : '';
    if (error instanceof RateLimitError) return reply({ ok: false, error: 'Too many attempts. Please wait and try again.' }, 429);
    if (code === 'ORIGIN_DENIED') return reply({ ok: false, error: 'Request origin denied.' }, 403);
    if (code === 'INVALID_INPUT') return reply({ ok: false, error: 'Enter the passphrase.' }, 400);
    console.error('[pitch-unlock] POST failed', { requestId, category: code || 'SERVER_ERROR' });
    return reply({ ok: false, error: 'Something went wrong. Please try again.', reference: requestId }, 500);
  }
}

function serializeCookie(name: string, value: string): string {
  const options = pitchCookieOptions();
  return [
    `${name}=${value}`,
    `Path=${options.path}`,
    `Max-Age=${options.maxAge}`,
    'HttpOnly',
    options.secure ? 'Secure' : '',
    'SameSite=Lax',
  ]
    .filter(Boolean)
    .join('; ');
}
