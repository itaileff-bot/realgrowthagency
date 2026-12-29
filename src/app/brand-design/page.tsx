import type { Metadata } from 'next';
import { ServicePage } from '@/components/site/ServicePage';
import { SITE_NAME, SITE_URL } from '@/lib/site';
import '@/styles/site.css';

const title = 'Brand Design and Identity';
const description =
  'Positioning first, then a name, identity and guidelines your whole team can apply consistently. Built to sell, not just to look good. Book a free call.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/brand-design' },
  openGraph: {
    title: `${title} | ${SITE_NAME}`,
    description,
    url: `${SITE_URL}/brand-design`,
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

export default function BrandDesignPage() {
  return (
    <ServicePage
      path="/brand-design"
      crumb="Brand Design and Identity"
      eyebrow="Brand Design and Identity"
      h1="A brand built to sell, not just to look good"
      lead="Brand Refinery has launched more than 23 consumer brands into major U.S. retailers. Real Growth brings that same retail-tested discipline to any business: positioning first, then a name, identity and guidelines your whole team can apply consistently."
      getsYou={[
        'Positioning workshop: audience, competitors, promise and proof',
        'Naming and trademark screening when you need a new name',
        'Logo, colour, typography and visual language with usage rules',
        'Brand guidelines document and asset library',
        'Packaging, sell sheet and social template direction for consumer brands',
      ]}
      changes={[
        'A clear story that buyers, customers and AI assistants can repeat back correctly',
        'Consistent identity across web, social, print and packaging',
        'Assets ready for a website build or retail pitch without rework',
      ]}
      faqTitle="Brand Design and Identity: common questions"
      faqs={[
        {
          q: 'Do I need a rebrand or just a refresh?',
          a: 'If customers already recognise you but the identity looks dated or inconsistent, a refresh keeps the equity and fixes the execution. A full rebrand is for a changed audience, offer or name. The positioning workshop settles which you need.',
        },
        {
          q: 'Can you design packaging?',
          a: 'We set the packaging direction and structural brief and work with print-ready designers and co-packers from our CPG network to execute it, including FDA labelling compliance.',
        },
      ]}
    />
  );
}
