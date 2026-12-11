import 'server-only';
import { cookies } from 'next/headers';
import { loadPitch } from '@/content/pitches';
import { PITCH_SLUG, pitchCookieName, readPitchEnv, verifyPitchCookie } from './pitchAccess';

/**
 * Server-side check used by pitch pages and pitch API routes. A pitch marked
 * `open` in its content file is readable by anyone with the URL. Every other
 * pitch fails closed: a bad slug, missing configuration or an invalid cookie
 * all mean "no access".
 */
export async function hasPitchAccess(slug: string): Promise<boolean> {
  if (!PITCH_SLUG.test(slug)) return false;
  if ((await loadPitch(slug))?.open === true) return true;
  const { env } = readPitchEnv();
  if (!env || !env.access[slug]) return false;
  const value = (await cookies()).get(pitchCookieName(slug))?.value;
  return verifyPitchCookie(env.secret, slug, value);
}
