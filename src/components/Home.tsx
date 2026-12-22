import Link from 'next/link';
import { SiteNav } from '@/components/site/SiteNav';
import { SiteFooter } from '@/components/site/SiteFooter';
import { MANUAL } from '@/lib/training';
import {
  BookCallButton,
  ContactSection,
  FaqList,
} from '@/components/site/sections';
import { FAQS } from '@/lib/pricing';
import { WORK } from '@/lib/portfolio';
import { HOME_FAQS, HOME_PROCESS, HOME_PROOF, HOME_SERVICES } from '@/lib/home';
import '@/styles/site.css';

export default function Home() {
  return (
    <div className="rg">
      <a href="#main" className="rg-skip">
        Skip to main content
      </a>
      <SiteNav />

      <main id="main">
        <section className="rg-hero rg-hero--left">
          <div className="rg-wrap">
            <p className="rg-eyebrow">Real Growth Agency by Brand Refinery</p>
            <h1 className="rg-h1">
              A real website for your business, built to be{' '}
              <span className="rg-grad-text">found, trusted and booked</span>
            </h1>
            <p className="rg-lead">
              For business owners who know they need a better website and do
              not have the time or know-how to build one. A real person designs
              it, writes the words, gets it on Google and keeps it running. No
              software to learn.
            </p>
            <div className="rg-actions">
              <BookCallButton />
              <Link href="/#portfolio" className="rg-btn rg-btn--outline">
                See our work
              </Link>
            </div>
            <p className="rg-hero__note">
              The call is free. There is no obligation.
            </p>
          </div>
        </section>

        <section className="rg-proof" aria-label="Why owners choose us">
          <div className="rg-wrap">
            <ul className="rg-proof__grid">
              {HOME_PROOF.map((item) => (
                <li key={item.stat}>
                  <span className="rg-proof__stat">{item.stat}</span>
                  <span className="rg-proof__label">{item.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="rg-section" id="services">
          <div className="rg-wrap">
            <div className="rg-head">
              <p className="rg-eyebrow">What you get</p>
              <h2 className="rg-h2">Everything a small business needs, from one team</h2>
              <p className="rg-lead">
                Every website we build includes the first five. Add a brand or
                an online store when you are ready.
              </p>
            </div>
            <div className="rg-tiles">
              {HOME_SERVICES.map((service) => {
                const body = (
                  <>
                    <h3>{service.title}</h3>
                    <p>{service.summary}</p>
                    <ul className="rg-plus">
                      {service.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                    {service.href && (
                      <span className="rg-tile__more">{service.more}</span>
                    )}
                  </>
                );
                return service.href ? (
                  <Link key={service.title} href={service.href} className="rg-tile">
                    {body}
                  </Link>
                ) : (
                  <div key={service.title} className="rg-tile">
                    {body}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="rg-section rg-alt" id="process">
          <div className="rg-wrap">
            <div className="rg-head">
              <p className="rg-eyebrow">How it works</p>
              <h2 className="rg-h2">You do the talking. We do the building.</h2>
            </div>
            <ol className="rg-steps rg-steps--5">
              {HOME_PROCESS.map((step) => (
                <li key={step.title} className="rg-step">
                  <h3>{step.title}</h3>
                  <p>{step.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="rg-section" id="portfolio">
          <div className="rg-wrap">
            <div className="rg-head">
              <p className="rg-eyebrow">Our work</p>
              <h2 className="rg-h2">Websites we have built</h2>
              <p className="rg-lead">
                Real businesses, live today. Tap any one to visit it.
              </p>
            </div>
            <div className="rg-work">
              {WORK.map((work) => (
                <a
                  key={work.name}
                  href={work.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rg-work__card"
                >
                  <div
                    className="rg-work__thumb"
                    style={{ background: work.background }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      className={
                        work.fit === 'logo' ? 'rg-work__logo' : 'rg-work__fill'
                      }
                      src={work.image}
                      alt={`${work.name} logo`}
                      loading="lazy"
                      style={{ filter: work.filter }}
                    />
                  </div>
                  <div className="rg-work__body">
                    <h3>{work.name}</h3>
                    <p>{work.about}</p>
                    <span>Visit website</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="rg-section rg-alt" id="pricing">
          <div className="rg-wrap">
            <div className="rg-price-hero">
              <p className="rg-eyebrow">A landing page plus 3 more pages</p>
              <p className="rg-price-hero__amount">Built for you</p>
              <p className="rg-price-hero__terms">
                A real person builds it, with no software to learn. Fixed price
                in writing before any work starts.
              </p>
              <ul className="rg-checks">
                <li>A landing page built by a real person</li>
                <li>Optional customer form that emails you</li>
                <li>Works on phones, tablets and computers</li>
                <li>Your website and web address stay in your name</li>
              </ul>
              <div className="rg-actions">
                <BookCallButton />
                <Link href="/pricing" className="rg-btn rg-btn--outline">
                  See full pricing
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="rg-section" id="diy">
          <div className="rg-wrap">
            <div className="rg-head">
              <p className="rg-eyebrow">Do it yourself</p>
              <h2 className="rg-h2">Rather build it yourself? We can help with that too.</h2>
              <p className="rg-lead">
                Start with our free step-by-step manual, or have us beside you
                on live calls while you build your own site.
              </p>
            </div>
            <div className="rg-diy">
              <Link href="/free-website-manual" className="rg-diy__card">
                <span className="rg-diy__tag">Free download</span>
                <h3>The Website Builder Manual</h3>
                <p>
                  A {MANUAL.pages}-page guide for people who have never built a
                  website: accounts, benchmark sites, brand kit, build, go live,
                  SEO, AI search, social and back end, in order.
                </p>
                <span className="rg-tile__more">Get the free manual</span>
              </Link>
              <Link href="/website-training" className="rg-diy__card">
                <span className="rg-diy__tag">Live training</span>
                <h3>Guided website training</h3>
                <p>
                  Four live one-to-one sessions. We work through the manual with
                  you on your own site, and you own everything at the end.
                </p>
                <span className="rg-tile__more">See the training</span>
              </Link>
            </div>
          </div>
        </section>

        <section className="rg-section rg-alt" id="questions">
          <div className="rg-wrap">
            <div className="rg-head">
              <p className="rg-eyebrow">Questions</p>
              <h2 className="rg-h2">Common questions</h2>
            </div>
            <FaqList faqs={HOME_FAQS} />
            <p className="rg-more">
              <Link href="/pricing#questions" className="rg-link">
                Read all {FAQS.length} questions
              </Link>
            </p>
          </div>
        </section>

        <ContactSection returnPath="/#contact" />
      </main>

      <SiteFooter />
    </div>
  );
}
