import { NextResponse, type NextRequest } from 'next/server';
import {
  PITCH_SLUG,
  PRIVATE_HEADERS,
  checkCredential,
  pitchCookieName,
  pitchCookieOptions,
  readPitchEnv,
  signPitchCookie,
} from '@/lib/pitchAccess';

/**
 * Scoped to private pitches only; every other route is untouched.
 *
 * - Marks all pitch responses private, no-store and noindex.
 * - Swaps ?token=... for an HttpOnly cookie and redirects to the clean URL,
 *   so the secret never stays in the address bar, history or a shared link.
 *   A wrong token is dropped the same way and the visitor sees the passphrase
 *   gate, which reveals nothing about whether the token was close.
 *
 * Page content is still checked again on the server in the page itself.
 */
export async function middleware(request: NextRequest) {
  const url = request.nextUrl;
  const slug = url.pathname.split('/')[2] ?? '';
  const token = url.searchParams.get('token');

  if (url.pathname.startsWith('/for/') && PITCH_SLUG.test(slug) && token !== null) {
    const clean = url.clone();
    clean.searchParams.delete('token');
    const response = NextResponse.redirect(clean, 302);

    const report = readPitchEnv();
    if (report.env && (await checkCredential(report.env, 'token', slug, token))) {
      response.cookies.set(pitchCookieName(slug), await signPitchCookie(report.env.secret, slug), pitchCookieOptions());
    }
    for (const [name, value] of Object.entries(PRIVATE_HEADERS)) response.headers.set(name, value);
    return response;
  }

  const response = NextResponse.next();
  for (const [name, value] of Object.entries(PRIVATE_HEADERS)) response.headers.set(name, value);
  return response;
}

export const config = {
  matcher: ['/for/:path*', '/api/pitch/:path*'],
};
