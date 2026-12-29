import type { Metadata } from 'next';
import { ServicePage } from '@/components/site/ServicePage';
import { SITE_NAME, SITE_URL } from '@/lib/site';
import '@/styles/site.css';

const title = 'AI Services and Automation';
const description =
  'We find the two or three workflows where AI pays back fastest, build them and keep them running. Lead follow-up, content and monitoring. Book a free call.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/ai-services' },
  openGraph: {
    title: `${title} | ${SITE_NAME}`,
    description,
    url: `${SITE_URL}/ai-services`,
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

export default function AiServicesPage() {
  return (
    <ServicePage
      path="/ai-services"
      crumb="AI Services and Automation"
      eyebrow="AI Services and Automation"
      h1="AI working for your business, set up and run by people who use it daily"
      lead="Most businesses know AI could help and have no time to learn it. We identify the two or three workflows where it pays back fastest, build them, and keep them running: lead follow-up that replies in seconds, content that publishes on schedule, and agents that watch your site and fix problems before customers notice."
      getsYou={[
        'AI opportunity audit: where hours and leads are being lost today',
        'Instant lead response and qualification, connected to your inbox and calendar',
        'AI content engine for articles, social posts and video scripts in your voice',
        'Website assistant trained on your services, pricing and FAQs',
        'Self-healing monitoring agents for uptime, SEO, forms and security',
        'Team training, guardrails and a written AI usage policy',
      ]}
      changes={[
        'Every enquiry answered within minutes, around the clock',
        'A steady publishing cadence without hiring a content team',
        'Fewer manual checks and faster fixes across your digital presence',
      ]}
      faqTitle="AI Services and Automation: common questions"
      faqs={[
        {
          q: 'Which AI tools do you use?',
          a: 'We are tool-agnostic and pick per job: Claude, OpenAI and Google models, ElevenLabs for voice, and automation platforms that connect to your existing email, CRM and calendar.',
        },
        {
          q: 'Is my data safe?',
          a: 'Yes. We use business-tier APIs that do not train on your data, keep credentials in managed secret stores, and document exactly what each automation can read and write.',
        },
      ]}
    />
  );
}
