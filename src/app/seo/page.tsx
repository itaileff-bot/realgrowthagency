import type { Metadata } from 'next';
import { ServicePage } from '@/components/site/ServicePage';
import { SITE_NAME, SITE_URL } from '@/lib/site';
import '@/styles/site.css';

const title = 'SEO and AI Search Optimisation';
const description =
  'Technical fixes and structured data make you legible to crawlers, and entity work helps AI assistants name you. Monthly reporting. Book a free call.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/seo' },
  openGraph: {
    title: `${title} | ${SITE_NAME}`,
    description,
    url: `${SITE_URL}/seo`,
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

export default function SeoPage() {
  return (
    <ServicePage
      path="/seo"
      crumb="SEO and AI Search Optimisation"
      eyebrow="SEO and AI Search Optimisation"
      h1="Rank on Google and get cited by AI assistants"
      lead="Search is splitting in two: classic results and AI answers. We optimise for both. Technical fixes and structured data make you legible to crawlers, content earns the rankings, and entity work makes sure ChatGPT, Perplexity and Google AI Overviews name you when someone asks who to hire."
      getsYou={[
        'Technical audit: crawlability, canonicals, Core Web Vitals, indexing and structured data',
        'Keyword and topic research mapped to services, locations and buyer questions',
        'On-page optimisation and content briefs, or fully written articles',
        'Entity and GEO work: schema.org graph, llms.txt, profile consistency and citations',
        'Google Business Profile and local SEO for location-based businesses',
        'Monthly reporting on rankings, AI citations, traffic and bookings',
      ]}
      changes={[
        'Compounding organic traffic instead of rented paid clicks',
        'Every technical issue caught by automated weekly audits before it costs rankings',
      ]}
      faqTitle="SEO and AI Search Optimisation: common questions"
      faqs={[
        {
          q: 'How long until SEO results show?',
          a: 'Technical fixes and structured data are picked up within days to weeks. Rankings for competitive terms typically build over three to six months, and the traffic compounds after that.',
        },
        {
          q: 'What is AI search optimisation?',
          a: 'Also called generative engine optimisation or GEO, it is the work of making your business easy for AI assistants to understand and cite: consistent entity data, structured markup, clear declarative content and corroborating profiles across the web.',
        },
        {
          q: 'Do you run paid ads?',
          a: 'No. We focus on organic growth that compounds. If paid campaigns make sense for you we will say so and recommend a specialist.',
        },
      ]}
    />
  );
}
