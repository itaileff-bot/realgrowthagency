import type { Metadata } from 'next';
import Home from '@/components/Home';
import { jsonLd, SITE_NAME, SITE_URL } from '@/lib/site';
import { HOME_FAQS, HOME_SERVICES } from '@/lib/home';

const title = 'Websites Built for You';
const description =
  'A real person builds your business website for you. No software to learn, no tech talk. We build for corporate, small business, creatives, SaaS and AI. Book a free call with Real Growth Agency.';

/**
 * The canonical is declared here, not in the root layout, so it is never
 * inherited by another route.
 */
export const metadata: Metadata = {
  // The root layout's title template does not apply to its own page.
  title: { absolute: `${title} | ${SITE_NAME}` },
  description,
  alternates: { canonical: '/' },
  openGraph: { title: `${title} | ${SITE_NAME}`, description, url: SITE_URL },
  twitter: { title: `${title} | ${SITE_NAME}`, description },
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/icon-512.png`,
  sameAs: [
    'https://x.com/RealGrowthHQ',
    'https://www.linkedin.com/company/real-growth-agency',
    'https://www.instagram.com/realgrowthagency',
  ],
};

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: SITE_NAME,
  url: SITE_URL,
  publisher: { '@id': `${SITE_URL}/#organization` },
};

const serviceJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${SITE_URL}/#service`,
  name: SITE_NAME,
  url: SITE_URL,
  description,
  parentOrganization: {
    '@type': 'Organization',
    name: 'Brand Refinery',
    url: 'https://www.cpg-advisory.com/',
  },
  areaServed: 'US',
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Website services',
    itemListElement: HOME_SERVICES.map((service) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: service.title, description: service.summary },
    })),
  },
};

// Mirrors the four questions visible on the page, word for word.
const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: HOME_FAQS.map((faq) => ({
    '@type': 'Question',
    name: faq.q,
    acceptedAnswer: { '@type': 'Answer', text: faq.a },
  })),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(organizationJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(websiteJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(faqJsonLd) }}
      />
      <Home />
    </>
  );
}
