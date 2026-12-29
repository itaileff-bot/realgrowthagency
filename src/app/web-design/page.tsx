import type { Metadata } from 'next';
import { ServicePage } from '@/components/site/ServicePage';
import { SITE_NAME, SITE_URL } from '@/lib/site';
import '@/styles/site.css';

const title = 'Website Design for Small Business';
const description =
  'Fast, mobile-first websites built on Next.js and Vercel with SEO, analytics and online booking wired in from day one. Book a free 30 minute call.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/web-design' },
  openGraph: {
    title: `${title} | ${SITE_NAME}`,
    description,
    url: `${SITE_URL}/web-design`,
    siteName: SITE_NAME,
    type: 'website',
    images: ['/opengraph-image'],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${title} | ${SITE_NAME}`,
    description,
    images: ['/twitter-image'],
  },
};

export default function WebDesignPage() {
  return (
    <ServicePage
      path="/web-design"
      crumb="Website Design"
      eyebrow="Website Design and Development"
      h1="A website that ranks, loads instantly and books the call for you"
      lead="Most small business websites are brochures nobody finds. We build sites on the same stack we run ourselves: Next.js on Vercel, with technical SEO, structured data, analytics and a booking flow shipped on launch day, not as a phase two."
      getsYou={[
        'Discovery call, sitemap and wireframes approved before design begins',
        'Custom design system: type, colour, spacing and components you own',
        'Next.js build on Vercel with edge caching and Core Web Vitals in the green',
        'Technical SEO: canonicals, sitemap, robots, schema.org, llms.txt and Open Graph on every page',
        'Online booking, contact and lead routing with spam protection and instant email replies',
        'Analytics, Search Console and LinkedIn Insight Tag configured and verified',
        'Training and documentation so your team can edit copy without a developer',
      ]}
      changes={[
        'Visitors can book a call or request a quote in under a minute on a phone',
        'A codebase you own, with no platform lock-in and no monthly builder fee',
      ]}
      faqTitle="Website Design and Development: common questions"
      faqs={[
        {
          q: 'How long does a website take?',
          a: 'A launch site of five to eight pages is typically live in three to four weeks from the discovery call. Larger builds with custom booking or e-commerce run six to ten weeks.',
        },
        {
          q: 'Do you work with WordPress, Squarespace or Shopify?',
          a: 'We build on Next.js and Vercel because it is faster, more secure and ranks better. We can migrate an existing WordPress, Squarespace, Wix or Shopify site, and we keep Shopify for the checkout when you sell physical products.',
        },
        {
          q: 'Will I be able to update the site myself?',
          a: 'Yes. Every build ships with a content workflow and a handover session, and we offer a monthly care plan for updates, monitoring and security patches if you would rather not touch it.',
        },
      ]}
    />
  );
}
