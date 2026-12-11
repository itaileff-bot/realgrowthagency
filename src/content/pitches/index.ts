import 'server-only';
import { PITCH_SLUG } from '@/lib/pitchAccess';
import type { Pitch } from './types';

const RESERVED = new Set(['index', 'types']);

/**
 * Finds a pitch by slug. Each pitch is one file in this folder, so adding a
 * pitch needs no registry edit. Anything that is not a plain slug, or has no
 * file, resolves to null and the caller returns a real 404.
 */
export async function loadPitch(slug: string): Promise<Pitch | null> {
  if (!PITCH_SLUG.test(slug) || RESERVED.has(slug)) return null;
  try {
    const module = (await import(`./${slug}`)) as { default?: Pitch };
    const pitch = module.default;
    return pitch && pitch.slug === slug ? pitch : null;
  } catch {
    return null;
  }
}
