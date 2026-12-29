import type { Metadata } from 'next';
import { Inter, Nunito_Sans, Space_Grotesk } from 'next/font/google';
import { OG_IMAGE } from '@/lib/site';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  weight: ['500', '700'],
  display: 'swap',
});

/**
 * House typeface is Avenir (licensed; Apple devices have it locally). Everyone
 * else gets Nunito Sans, the closest free match, matching the Real Growth
 * section on cpg-advisory.com. Inter and Space Grotesk stay for proposals.
 */
const nunitoSans = Nunito_Sans({
  subsets: ['latin'],
  variable: '--font-nunito-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Real Growth Agency | Web Design, Brand, SEO and AI',
    template: '%s | Real Growth Agency',
  },
  description:
    'Websites, brands, apps and AI marketing engines built to be found, trusted and booked. Powered by AI, priced for startups, from the team behind Brand Refinery.',
  metadataBase: new URL('https://www.realgrowthagency.com'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.realgrowthagency.com',
    siteName: 'Real Growth Agency',
    title: 'Real Growth Agency | Web Design, Brand, SEO and AI',
    description:
      'Websites, brands, apps and AI marketing engines built to be found, trusted and booked. Powered by AI, priced for startups, from the team behind Brand Refinery.',
    images: [OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Real Growth Agency | Web Design, Brand, SEO and AI',
    description:
      'Websites, brands, apps and AI marketing engines built to be found, trusted and booked. Powered by AI, priced for startups, from the team behind Brand Refinery.',
    images: [OG_IMAGE],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} ${nunitoSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
