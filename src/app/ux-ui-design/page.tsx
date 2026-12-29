import type { Metadata } from 'next';
import { ServicePage } from '@/components/site/ServicePage';
import { SITE_NAME, SITE_URL } from '@/lib/site';
import '@/styles/site.css';

const title = 'UX and UI Design for Small Business';
const description =
  'Good UX is the difference between a visitor who books and one who leaves. We map the journey from first search to booked call. Book a free 30 minute call.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/ux-ui-design' },
  openGraph: {
    title: `${title} | ${SITE_NAME}`,
    description,
    url: `${SITE_URL}/ux-ui-design`,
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

export default function UxUiDesignPage() {
  return (
    <ServicePage
      path="/ux-ui-design"
      crumb="UX and UI Design"
      eyebrow="UX and UI Design"
      h1="Design decided by how people actually use it"
      lead="Good UX is the difference between a visitor who books and one who leaves. We map the journey from first search to booked call, remove every step that does not earn its place, and hand your developers a design system they can build without guessing."
      getsYou={[
        'User research, journey mapping and conversion audit of your current site or app',
        'Low and high fidelity wireframes for every key screen, mobile first at 375px',
        'Clickable prototype for stakeholder review and user testing',
        'Complete design system: tokens, components, states and accessibility rules',
        'Developer handoff with specs, assets and a component inventory',
      ]}
      changes={[
        'A consistent product that scales without redesigning every new page',
        'WCAG AA accessibility built in rather than retrofitted',
      ]}
      faqTitle="UX and UI Design: common questions"
      faqs={[
        {
          q: 'Do you design apps as well as websites?',
          a: 'Yes. We design web apps, customer portals, booking flows and mobile app interfaces, and we can build the web versions on Next.js.',
        },
        {
          q: 'Can you redesign only the parts that are not converting?',
          a: 'Yes. A conversion audit identifies the pages and steps losing people, and we can scope the work to those screens rather than a full redesign.',
        },
      ]}
    />
  );
}
