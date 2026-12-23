/**
 * Homepage content, kept out of the component so the page and its structured
 * data read from one source (FAQ schema must match the visible answers).
 */
import { FAQS } from './pricing';
import { WORK } from './portfolio';

export const HOME_PROOF = [
  {
    stat: `${WORK.length} live websites`,
    label: 'built for real businesses, from luxury resale to wine and events',
  },
  {
    stat: '23+ brands',
    label: 'launched into major U.S. retailers by the same team',
  },
  {
    stat: '2 business days',
    label: 'from your free call to a fixed price in writing',
  },
];

export type HomeService = {
  title: string;
  summary: string;
  points: string[];
  href?: string;
  more?: string;
};

export const HOME_SERVICES: HomeService[] = [
  {
    title: 'Built for you, not by you',
    summary: 'If you can describe your business on the phone, you can have a website.',
    points: [
      'Nothing to install and nothing to learn',
      'We design every page around your business',
      'You review it on your phone before it goes live',
    ],
  },
  {
    title: 'We write the words',
    summary: 'Tell us about your business in your own words. We turn it into clear, friendly pages.',
    points: [
      'Plain English, no jargon',
      'Written for the customers you want more of',
      'You approve every word',
    ],
  },
  {
    title: 'Works on every phone',
    summary: 'Most customers will see your site on a phone first, so we build for that.',
    points: [
      'Large text and clear buttons',
      'Fast to load on mobile data',
      'Looks right on tablets and computers too',
    ],
  },
  {
    title: 'Ready for Google and AI search',
    summary: 'Set up so customers can find you on Google and in tools like ChatGPT.',
    points: [
      'Page titles, descriptions and sitemap set up',
      'Business details written for AI search answers',
      'SEO and GEO optimized from day one',
    ],
  },
  {
    title: 'Customers can reach you',
    summary: 'A customer form on your site. Each time someone fills it in, you get an email.',
    points: [
      'Enquiries land straight in your inbox',
      'Optional on every package',
      'No extra software to check',
    ],
  },
  {
    title: 'Logo, store and marketing',
    summary: 'Need a brand, an online shop or help getting more customers? We do that too.',
    points: [
      'Logo and brand kit',
      'Shopify store connected to your site',
      'Google search work, content and AI marketing',
    ],
    href: '/pricing',
    more: 'See all packages',
  },
];

export const HOME_PROCESS = [
  { title: 'Talk', detail: 'Book a free 30 minute call. Tell us what you sell and who you sell to.' },
  { title: 'Agree', detail: 'You get a fixed price and clear terms in writing before any work starts.' },
  { title: 'Build', detail: 'We design the pages and write the words. You do not need to do a thing.' },
  { title: 'Approve', detail: 'You review it on your phone. We launch when you are happy.' },
  { title: 'Own it', detail: 'Your website and web address stay in your name. We keep it running.' },
];

/** The four questions shown on the homepage; also emitted as FAQPage schema. */
export const HOME_FAQS = FAQS.slice(0, 4);
