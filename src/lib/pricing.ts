export type Package = {
  id: string;
  name: string;
  price: string;
  summary: string;
  features: string[];
  featured?: boolean;
};

export const STARTER_PRICE = '$599';
export const HOSTING_PRICE = '$20 a year';

export const PACKAGES: Package[] = [
  {
    id: 'website',
    name: 'Landing Page',
    price: STARTER_PRICE,
    summary:
      'A landing page for your business, plus 3 more pages and an optional customer form.',
    features: [
      'A landing page, built by a real person',
      'Plus 3 more pages',
      'Optional customer form that emails you',
      'We write the words with you',
      'Works on phones, tablets and computers',
      'Set up so Google can find you (SEO and GEO optimized)',
      `Hosting for ${HOSTING_PRICE} (domain name not included)`,
    ],
    featured: true,
  },
  {
    id: 'brand-website',
    name: 'Brand + Website',
    price: '$1,499',
    summary: 'A new logo and look, plus your website.',
    features: [
      'Everything in Landing Page',
      'Logo and brand kit',
      'Colors and lettering chosen for you',
      'Matching look across every page',
    ],
  },
  {
    id: 'growth',
    name: 'Growth',
    price: '$4,997',
    summary: 'Brand, website and marketing working together.',
    features: [
      'Everything in Brand + Website',
      'Full brand identity system',
      'Custom-built website or web app',
      'Real Growth Bot marketing setup',
      '3 months of Google search work and content',
      'Unlimited revisions',
    ],
  },
  {
    id: 'scale',
    name: 'Scale',
    price: '$6,890',
    summary: 'A full-service partnership for a growing business.',
    features: [
      'Everything in Growth',
      'Mobile app for iPhone and Android',
      'Advanced automation',
      'Dedicated growth manager',
      '6 months of support and improvements',
      'Priority 24-hour response',
    ],
  },
];

export type Faq = { q: string; a: string };

export const FAQS: Faq[] = [
  {
    q: `What do I get for ${STARTER_PRICE}?`,
    a: 'A finished landing page plus 3 more pages, with an optional customer form. Set up so Google and AI search can find you.',
  },
  {
    q: 'Do I need to know anything about computers?',
    a: 'No. We ask in plain English and do the rest.',
  },
  {
    q: 'Are there monthly fees?',
    a: `No monthly fees. ${STARTER_PRICE} is one-time. Hosting is ${HOSTING_PRICE}. Your domain name is paid separately.`,
  },
  {
    q: 'Who owns the website?',
    a: 'You do. Your website and web address are in your name.',
  },
  {
    q: 'I already have a website. Can you replace it?',
    a: 'Yes. We can rebuild it and keep your existing web address, so your customers find you in the same place.',
  },
  {
    q: 'What if I need changes later?',
    a: 'Send us an email and tell us what you want changed. We give you a price before we start, and small updates are usually quick.',
  },
  {
    q: 'Can I sell products online?',
    a: 'Yes. For an additional fee, we connect your website to Shopify so customers can buy from you. Because we build the website, you do not need to buy a Shopify theme.',
  },
  {
    q: 'What if I need more pages?',
    a: 'Tell us what you need on the free call. We will give you a fixed price in writing before any work begins.',
  },
  {
    q: 'How do I get started?',
    a: 'Book a free 30 minute call or send us a message. There is no cost and no obligation.',
  },
];
