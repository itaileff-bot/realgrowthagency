import type { Metadata } from 'next';
import { BOOKING_URL, SITE_NAME } from '@/lib/site';
import '@/styles/pitch.css';

/**
 * Private client pitches. Deliberately not linked from the site navigation,
 * footer or sitemap, and served noindex, no-store and without a referrer.
 * The navy accent is scoped to .pt-root and does not touch the public site.
 */
export const metadata: Metadata = {
  title: { absolute: 'Private proposal | Real Growth Agency' },
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false, noimageindex: true, nosnippet: true },
  },
  referrer: 'no-referrer',
};

export default function PitchLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="pt-root">
      <a href="#top" className="pt-skip">
        Skip to content
      </a>
      <header className="pt-header">
        <span className="pt-brand">{SITE_NAME}</span>
        <a className="pt-btn pt-btn--small" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
          Book a scoping call
        </a>
      </header>
      {children}
      <footer className="pt-footer">
        <p>
          Prepared by {SITE_NAME}, a Brand Refinery company. This page is private and was written for its named
          recipient.
        </p>
      </footer>
    </div>
  );
}
