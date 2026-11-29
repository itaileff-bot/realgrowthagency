import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteFooter } from '@/components/site/SiteFooter';
import { SiteNav } from '@/components/site/SiteNav';
import { MANUAL } from '@/lib/training';
import '@/styles/site.css';
import '@/styles/offers.css';

export const metadata: Metadata = {
  title: 'Your manual is ready',
  robots: { index: false, follow: false },
};

export default function ManualThanksPage() {
  return (
    <div className="rg">
      <SiteNav />
      <main id="main">
        <section className="rg-hero">
          <div className="rg-wrap rg-offer__simple">
            <p className="rg-eyebrow">Thank you</p>
            <h1 className="rg-h1">Your manual is ready.</h1>
            <p className="rg-lead">Download {MANUAL.title} and start with Part 1.</p>
            <a className="rg-btn" href={MANUAL.path} download>
              Download the manual (PDF)
            </a>
            <p className="rg-offer__more">
              Want a guide while you build? <Link href="/website-training">See the live website training</Link>.
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
