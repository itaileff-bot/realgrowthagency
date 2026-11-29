import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteFooter } from '@/components/site/SiteFooter';
import { SiteNav } from '@/components/site/SiteNav';
import { getCheckoutSession, isCheckoutSessionId } from '@/lib/stripe';
import { TRAINING } from '@/lib/training';
import '@/styles/site.css';
import '@/styles/offers.css';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Enrolment',
  robots: { index: false, follow: false },
};

/** Confirms the payment with Stripe before showing the booking link. */
async function isPaid(sessionId: unknown): Promise<boolean> {
  if (!TRAINING.paidEnrolmentOpen || !isCheckoutSessionId(sessionId)) return false;
  try {
    const session = await getCheckoutSession(sessionId);
    return session.payment_status === 'paid' && session.metadata?.offer === TRAINING.id;
  } catch (error) {
    console.error('[training-success] getCheckoutSession failed', { category: error instanceof Error ? error.message : 'unknown' });
    return false;
  }
}

export default async function TrainingSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string | string[] }>;
}) {
  const paid = await isPaid((await searchParams).session_id);
  return (
    <div className="rg">
      <SiteNav />
      <main id="main">
        <section className="rg-hero">
          <div className="rg-wrap rg-offer__simple">
            {paid ? (
              <>
                <p className="rg-eyebrow">Payment received</p>
                <h1 className="rg-h1">You are enrolled</h1>
                <p className="rg-lead">
                  Thank you. Stripe has emailed your receipt. Book your first session now and we will take it from
                  there.
                </p>
                <a className="rg-btn" href={TRAINING.bookingUrl} target="_blank" rel="noopener noreferrer">
                  Book your first session
                </a>
              </>
            ) : (
              <>
                <p className="rg-eyebrow">Enrolment</p>
                <h1 className="rg-h1">We could not confirm a payment</h1>
                <p className="rg-lead">
                  If you have just paid, your receipt from Stripe is your confirmation and we will be in touch. If
                  not, you can go back and enrol.
                </p>
                <Link className="rg-btn" href="/website-training">
                  Back to website training
                </Link>
              </>
            )}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
