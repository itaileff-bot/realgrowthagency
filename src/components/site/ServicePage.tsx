import { SiteNav } from '@/components/site/SiteNav';
import { SiteFooter } from '@/components/site/SiteFooter';
import {
  BookCallButton,
  ContactSection,
  FaqList,
} from '@/components/site/sections';
import type { Faq } from '@/lib/pricing';
import { jsonLd, SITE_URL } from '@/lib/site';

const SERVICES = [
  { href: '/web-design', label: 'Website Design and Development' },
  { href: '/ux-ui-design', label: 'UX and UI Design' },
  { href: '/brand-design', label: 'Brand Design and Identity' },
  { href: '/seo', label: 'SEO and AI Search Optimisation' },
  { href: '/ai-services', label: 'AI Services and Automation' },
];

export type ServicePageProps = {
  path: string;
  crumb: string;
  eyebrow: string;
  h1: string;
  lead: string;
  getsYou: string[];
  changes: string[];
  faqTitle: string;
  faqs: Faq[];
};

/**
 * Shared layout for the Real Growth service pages. It uses the same classes as
 * the pricing and blog pages and never shows prices or links to /pricing.
 */
export function ServicePage({
  path,
  crumb,
  eyebrow,
  h1,
  lead,
  getsYou,
  changes,
  faqTitle,
  faqs,
}: ServicePageProps) {
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: crumb, item: `${SITE_URL}${path}` },
    ],
  };
  const others = SERVICES.filter((service) => service.href !== path);

  return (
    <div className="rg">
      <a href="#main" className="rg-skip">
        Skip to main content
      </a>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbJsonLd) }}
      />
      <SiteNav hidePricing />

      <main id="main">
        <section className="rg-hero">
          <div className="rg-wrap">
            <p className="rg-eyebrow">{eyebrow}</p>
            <h1 className="rg-h1">{h1}</h1>
            <p className="rg-lead">{lead}</p>
            <div className="rg-actions">
              <BookCallButton />
              <a href="#questions" className="rg-link">
                Read common questions
              </a>
            </div>
          </div>
        </section>

        <section className="rg-section rg-alt">
          <div className="rg-wrap">
            <div className="rg-notes">
              <div className="rg-note">
                <h2>What you get</h2>
                <ul className="rg-checks">
                  {getsYou.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="rg-note rg-note--plain">
                <h2>What changes</h2>
                <ul>
                  {changes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="rg-section">
          <div className="rg-wrap">
            <div className="rg-head">
              <h2 className="rg-h2">Other services</h2>
            </div>
            <ul className="rg-notes">
              {others.map((service) => (
                <li key={service.href}>
                  <a href={service.href}>{service.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="rg-section rg-alt" id="questions">
          <div className="rg-wrap">
            <div className="rg-head">
              <h2 className="rg-h2">{faqTitle}</h2>
            </div>
            <FaqList faqs={faqs} />
          </div>
        </section>

        <section className="rg-section rg-dark rg-close">
          <div className="rg-wrap">
            <h2 className="rg-h2">Ready when you are.</h2>
            <p className="rg-lead">
              Free 30 minute call. We review your current site, search
              visibility and brand before we speak.
            </p>
            <div className="rg-actions">
              <BookCallButton light />
            </div>
          </div>
        </section>

        <ContactSection returnPath={`${path}#contact`} />
      </main>

      <SiteFooter hidePricing />
    </div>
  );
}
