import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { PITCH_SLUG } from '@/lib/pitchAccess';
import { hasPitchAccess } from '@/lib/pitchGuard';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const TYPES: Record<string, string> = {
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  webp: 'image/webp',
  svg: 'image/svg+xml',
  pdf: 'application/pdf',
};
const FILE_NAME = /^[a-z0-9][a-z0-9._-]{0,80}\.(png|jpe?g|webp|svg|pdf)$/;

/**
 * Evidence files for a private pitch live outside public/, in
 * src/content/pitches/evidence/<slug>/, so they are only reachable here and
 * only with the pitch access cookie. Every refusal looks the same (404).
 */
export async function GET(_request: Request, { params }: { params: Promise<{ slug: string; file: string }> }) {
  const { slug, file } = await params;
  const notFound = () => new Response('Not found', { status: 404, headers: { 'Cache-Control': 'private, no-store' } });
  try {
    if (!PITCH_SLUG.test(slug) || !FILE_NAME.test(file)) return notFound();
    if (!(await hasPitchAccess(slug))) return notFound();
    const body = await readFile(path.join(process.cwd(), 'pitch-evidence', slug, file));
    const extension = file.split('.').pop() as string;
    return new Response(new Uint8Array(body), {
      headers: {
        'Content-Type': TYPES[extension],
        'Cache-Control': 'private, no-store',
        'X-Content-Type-Options': 'nosniff',
        ...(extension === 'svg' ? { 'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'" } : {}),
      },
    });
  } catch (error) {
    const missing = (error as NodeJS.ErrnoException)?.code === 'ENOENT';
    if (!missing) console.error('[pitch-asset] GET failed', { category: error instanceof Error ? error.name : 'unknown' });
    return notFound();
  }
}
