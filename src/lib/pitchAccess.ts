/**
 * Access control for private client pitches under /for/<slug>.
 *
 * Runs in both the Edge runtime (middleware) and Node (pages and route
 * handlers), so it uses only Web Crypto and plain strings. Nothing secret is
 * stored in the repository:
 *
 *   PITCH_COOKIE_SECRET  32+ characters. Keys every HMAC below.
 *   PITCH_ACCESS_JSON    {"<slug>":{"token":"<hex>","passphrase":"<hex>"}}
 *                        where each value is hmac(secret, "<kind>:<slug>:<value>").
 *                        Generate with `npm run pitch:credentials -- <slug>`.
 *
 * A visitor proves access by opening ?token=... (middleware swaps it for a
 * cookie and redirects to a clean URL) or by entering the passphrase, which
 * /api/pitch/unlock checks. The cookie is a signed expiry, not a session.
 */
export const PITCH_SLUG = /^[a-z0-9](?:[a-z0-9-]{0,38}[a-z0-9])?$/;
export const PITCH_COOKIE_TTL_SECONDS = 30 * 24 * 60 * 60;
const HEX64 = /^[0-9a-f]{64}$/;

export type PitchCredential = { token: string; passphrase: string };
export type PitchEnv = { secret: string; access: Record<string, PitchCredential> };
export type PitchEnvReport = { ok: boolean; problems: string[]; env: PitchEnv | null };

export function pitchCookieName(slug: string): string {
  return `rga_pitch_${slug.replace(/-/g, '_')}`;
}

export function readPitchEnv(source: Record<string, string | undefined> = process.env): PitchEnvReport {
  const problems: string[] = [];
  const secret = (source.PITCH_COOKIE_SECRET ?? '').trim();
  if (secret.length < 32) problems.push('PITCH_COOKIE_SECRET (missing or shorter than 32 characters)');

  const access: Record<string, PitchCredential> = {};
  const raw = (source.PITCH_ACCESS_JSON ?? '').trim();
  if (!raw) {
    problems.push('PITCH_ACCESS_JSON (missing)');
  } else {
    try {
      const parsed: unknown = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('shape');
      for (const [slug, value] of Object.entries(parsed)) {
        const entry = value as Partial<PitchCredential> | null;
        if (!PITCH_SLUG.test(slug) || !entry || !HEX64.test(entry.token ?? '') || !HEX64.test(entry.passphrase ?? '')) {
          problems.push(`PITCH_ACCESS_JSON entry "${slug}" (expected 64 character hex token and passphrase)`);
          continue;
        }
        access[slug] = { token: entry.token!, passphrase: entry.passphrase! };
      }
    } catch {
      problems.push('PITCH_ACCESS_JSON (not valid JSON of the expected shape)');
    }
  }
  const ok = problems.length === 0;
  return { ok, problems, env: ok ? { secret, access } : null };
}

const encoder = new TextEncoder();

async function hmacHex(secret: string, message: string): Promise<string> {
  const key = await crypto.subtle.importKey('raw', encoder.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const signature = await crypto.subtle.sign('HMAC', key, encoder.encode(message));
  return Array.from(new Uint8Array(signature), (byte) => byte.toString(16).padStart(2, '0')).join('');
}

/** Equal-length compare that does not exit early on the first difference. */
export function constantTimeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export async function hashCredential(secret: string, kind: 'token' | 'passphrase', slug: string, value: string): Promise<string> {
  return hmacHex(secret, `${kind}:${slug}:${value}`);
}

/** Lowercase and trim, so "Halkinbp" and " halkinbp " are the same passphrase. */
export function normalizePassphrase(value: string): string {
  return value.trim().toLowerCase();
}

export async function checkCredential(
  env: PitchEnv,
  kind: 'token' | 'passphrase',
  slug: string,
  value: string,
): Promise<boolean> {
  const stored = env.access[slug]?.[kind];
  if (!stored || !value || value.length > 200) return false;
  // Passphrases are typed by people, so ignore case and stray spaces. Tokens stay exact.
  const candidate = kind === 'passphrase' ? normalizePassphrase(value) : value;
  if (!candidate) return false;
  return constantTimeEqual(await hashCredential(env.secret, kind, slug, candidate), stored);
}

export async function signPitchCookie(secret: string, slug: string, nowMs = Date.now()): Promise<string> {
  const exp = Math.floor(nowMs / 1000) + PITCH_COOKIE_TTL_SECONDS;
  return `${exp}.${await hmacHex(secret, `cookie:${slug}:${exp}`)}`;
}

export async function verifyPitchCookie(
  secret: string,
  slug: string,
  value: string | undefined | null,
  nowMs = Date.now(),
): Promise<boolean> {
  if (!value || value.length > 200) return false;
  const [expText, signature, extra] = value.split('.');
  const exp = Number(expText);
  if (!signature || extra !== undefined || !Number.isInteger(exp) || exp <= Math.floor(nowMs / 1000)) return false;
  return constantTimeEqual(await hmacHex(secret, `cookie:${slug}:${exp}`), signature);
}

export function pitchCookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax' as const,
    path: '/',
    maxAge: PITCH_COOKIE_TTL_SECONDS,
  };
}

/** Headers for every private pitch response, including redirects and errors. */
export const PRIVATE_HEADERS: Record<string, string> = {
  'Cache-Control': 'private, no-store, max-age=0',
  'X-Robots-Tag': 'noindex, nofollow, noarchive, nosnippet',
  'Referrer-Policy': 'no-referrer',
};
