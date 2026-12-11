import { notFound } from 'next/navigation';
import { loadPitch } from '@/content/pitches';
import { PassphraseGate } from '@/components/pitch/PassphraseGate';
import { PitchView } from '@/components/pitch/PitchView';
import { hasPitchAccess } from '@/lib/pitchGuard';
import { BOOKING_URL } from '@/lib/site';

export const dynamic = 'force-dynamic';

type Props = { params: Promise<{ slug: string }> };

/**
 * Private pitch. An unknown slug is a real 404 for everyone. A known slug
 * shows the pitch only to a visitor holding a valid access cookie; everyone
 * else gets the passphrase gate and none of the content.
 */
export default async function PitchPage({ params }: Props) {
  const { slug } = await params;
  const pitch = await loadPitch(slug);
  if (!pitch) notFound();

  if (!(await hasPitchAccess(slug))) return <PassphraseGate slug={slug} />;

  const bookingUrl = `${BOOKING_URL.split('?')[0]}?utm_source=realgrowthagency&utm_medium=pitch&utm_campaign=${encodeURIComponent(pitch.leadSource)}`;
  return <PitchView pitch={pitch} bookingUrl={bookingUrl} />;
}
