import type { Pitch } from '@/content/pitches/types';
import { workById } from '@/lib/portfolio';
import { ClientQuestionDemo, HeroQuestionChips } from './ClientQuestionDemo';
import { EnquiryForm } from './EnquiryForm';
import { ResponsiveDetails } from './ResponsiveDetails';
import { StageTabs } from './StageTabs';
import { StickyCta } from './StickyCta';

/** The nine sections of a pitch, in order. Content comes entirely from the Pitch. */
export function PitchView({ pitch, bookingUrl }: { pitch: Pitch; bookingUrl: string }) {
  const { hero, findings, demo, build, proof, discovery, process, close } = pitch;
  const leadCards = findings.cards.filter((card) => card.lead);
  const supportingCards = findings.cards.filter((card) => !card.lead);

  return (
    <main id="top">
      {/* 1. Hero */}
      <section className="pt-hero" aria-labelledby="hero-title">
        <div className="pt-wrap">
          <p className="pt-eyebrow">{hero.eyebrow}</p>
          <h1 id="hero-title">{hero.headline}</h1>
          <p className="pt-lede">{hero.sub}</p>
          <p className="pt-byline">{hero.byline}</p>
          <div className="pt-actions">
            <a className="pt-btn" href={bookingUrl} target="_blank" rel="noopener noreferrer">
              Book a scoping call
            </a>
            <a className="pt-btn pt-btn--ghost" href="#demo">
              Try the client demo
            </a>
          </div>
          <HeroQuestionChips questions={demo.questions} />
        </div>
      </section>

      {/* 2. What we found */}
      <section className="pt-section" id="found" aria-labelledby="found-title">
        <div className="pt-wrap">
          <h2 id="found-title">What we found</h2>
          <p className="pt-lede">{findings.intro}</p>
          <div className="pt-cards">
            {[...leadCards, ...supportingCards].map((card) => (
              <article className="pt-card" key={card.id}>
                <h3>{card.title}</h3>
                <dl>
                  <dt>What we saw</dt>
                  <dd>{card.observation}</dd>
                  <dt>Why it matters</dt>
                  <dd>{card.why}</dd>
                  <dt>What we would change</dt>
                  <dd>{card.improvement}</dd>
                </dl>
                <p className="pt-sources">
                  Checked {pitch.checkedOn}:{' '}
                  {card.sources.map((source, index) => (
                    <span key={source.url}>
                      {index > 0 ? ' · ' : ''}
                      <a href={source.url} target="_blank" rel="noopener noreferrer">
                        {source.label}
                      </a>
                    </span>
                  ))}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Interactive demo */}
      <section className="pt-section pt-section--tint" id="demo" aria-labelledby="demo-title">
        <div className="pt-wrap">
          <ClientQuestionDemo
            title={demo.title}
            label={demo.label}
            intro={demo.intro}
            questions={demo.questions}
            defaultId={demo.defaultId}
            bookingUrl={bookingUrl}
          />
        </div>
      </section>

      {/* 4. What we would build */}
      <section className="pt-section" id="build" aria-labelledby="build-title">
        <div className="pt-wrap">
          <h2 id="build-title">What we would build</h2>
          <p className="pt-lede">{build.intro}</p>
          <StageTabs stages={build.stages} />
        </div>
      </section>

      {/* 5. Proof */}
      <section className="pt-section pt-section--tint" id="proof" aria-labelledby="proof-title">
        <div className="pt-wrap">
          <h2 id="proof-title">{proof.heading}</h2>
          <p className="pt-lede">{proof.intro}</p>
          <ul className="pt-list">
            {proof.facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
          <h3>What Google showed on {pitch.checkedOn}</h3>
          <p className="pt-small">{proof.capture.method}</p>
          <div className="pt-table-wrap">
            <table className="pt-table">
              <caption className="pt-sr">Search results for our own advisory site</caption>
              <thead>
                <tr>
                  <th scope="col">Search</th>
                  <th scope="col">Type</th>
                  <th scope="col">What appeared</th>
                </tr>
              </thead>
              <tbody>
                {proof.capture.rows.map((row) => (
                  <tr key={row.query}>
                    <th scope="row">{row.query}</th>
                    <td>{row.kind === 'branded' ? 'Brand' : 'Buyer question'}</td>
                    <td>{row.result}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="pt-two">
            <div>
              <h3>What this shows</h3>
              <ul className="pt-list">
                {proof.capture.supports.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3>What it does not show</h3>
              <ul className="pt-list">
                {proof.capture.doesNotSupport.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
          <p>
            <a className="pt-btn pt-btn--ghost" href={proof.siteUrl} target="_blank" rel="noopener noreferrer">
              Open the live site
            </a>
          </p>
        </div>
      </section>

      {/* 6. How clients will find Halkin */}
      <section className="pt-section" id="discovery" aria-labelledby="discovery-title">
        <div className="pt-wrap">
          <h2 id="discovery-title">How clients will find {pitch.recipient.organisation}</h2>
          <p>
            <strong>SEO.</strong> {discovery.seo}
          </p>
          <p>
            <strong>GEO.</strong> {discovery.geo}
          </p>
          <ol className="pt-journey" aria-label="The buyer journey">
            {discovery.journey.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <p className="pt-small">
            The wider ambition: {hero.ambition} That is a direction, not a promise. We measure it and report what we
            find.
          </p>

          <h3>Two LinkedIn posts, drafted for approval</h3>
          <div className="pt-posts">
            {discovery.posts.map((post) => (
              <figure className="pt-post" key={post.id}>
                <figcaption>
                  <strong>{post.label}</strong>
                  <span>{post.approval}</span>
                </figcaption>
                <blockquote>
                  <p>{post.body}</p>
                  {post.link ? (
                    <p>
                      <a href={post.link.url} target="_blank" rel="noopener noreferrer">
                        {post.link.text}
                      </a>
                    </p>
                  ) : null}
                </blockquote>
              </figure>
            ))}
          </div>

          <ResponsiveDetails summary="The search backend we would build">
            <div className="pt-table-wrap">
              <table className="pt-table">
                <caption className="pt-sr">Search backend workstreams</caption>
                <thead>
                  <tr>
                    <th scope="col">Workstream</th>
                    <th scope="col">What Real Growth Agency delivers</th>
                  </tr>
                </thead>
                <tbody>
                  {discovery.backend.map((row) => (
                    <tr key={row.workstream}>
                      <th scope="row">{row.workstream}</th>
                      <td>{row.delivers}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ResponsiveDetails>

          <ResponsiveDetails summary="LinkedIn and Insights: a four-week calendar">
            <p>{discovery.calendarNote}</p>
            <div className="pt-table-wrap">
              <table className="pt-table">
                <caption className="pt-sr">Four-week editorial calendar</caption>
                <thead>
                  <tr>
                    <th scope="col">Week</th>
                    <th scope="col">Article or buyer question</th>
                    <th scope="col">Company post</th>
                    <th scope="col">Adviser post</th>
                  </tr>
                </thead>
                <tbody>
                  {discovery.calendar.map((row) => (
                    <tr key={row.week}>
                      <th scope="row">{row.week}</th>
                      <td>{row.article}</td>
                      <td>{row.company}</td>
                      <td>{row.adviser}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ResponsiveDetails>

          <ResponsiveDetails summary="What you receive each month">
            <p>{discovery.reportingLead}</p>
            {discovery.reporting.map((group) => (
              <div key={group.group}>
                <h4>{group.group}</h4>
                <ul className="pt-list">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </ResponsiveDetails>
        </div>
      </section>

      {/* 7. Our work */}
      <section className="pt-section pt-section--tint" id="work" aria-labelledby="work-title">
        <div className="pt-wrap">
          <h2 id="work-title">Our work</h2>
          <p className="pt-lede">{pitch.work.intro}</p>
          <ul className="pt-work">
            {pitch.work.ids.map((id) => {
              const work = workById(id);
              if (!work) return null;
              return (
                <li key={work.id} data-work-id={work.id}>
                  <a href={work.href} target="_blank" rel="noopener noreferrer">
                    <span
                      className={work.fit === 'logo' ? 'pt-work__img pt-work__img--logo' : 'pt-work__img'}
                      style={work.background ? { background: work.background } : undefined}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={work.image}
                        alt={`${work.name}`}
                        loading="lazy"
                        decoding="async"
                        style={work.filter ? { filter: work.filter } : undefined}
                      />
                    </span>
                    <strong>{work.name}</strong>
                    <span>{work.about}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 8. Process, timeline and investment */}
      <section className="pt-section" id="process" aria-labelledby="process-title">
        <div className="pt-wrap">
          <h2 id="process-title">Process, timeline and investment</h2>
          <ol className="pt-timeline">
            {process.timeline.map((step) => (
              <li key={step.name}>
                <span className="pt-timeline__days">{step.days}</span>
                <strong>{step.name}</strong>
                <span>{step.detail}</span>
              </li>
            ))}
          </ol>
          <p className="pt-small">{process.timelineNote}</p>

          <h3>Investment: {process.investmentLabel}</h3>
          <div className="pt-two">
            <div>
              <h4>The 15-day core build includes</h4>
              <ul className="pt-list">
                {process.coreBuild.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4>The monthly growth retainer delivers</h4>
              <ul className="pt-list">
                {process.monthly.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
          <h4>What {pitch.recipient.organisation} supplies at kickoff</h4>
          <ul className="pt-list">
            {process.halkinSupplies.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p>{process.investmentNote}</p>
          <p>
            <a className="pt-btn" href={bookingUrl} target="_blank" rel="noopener noreferrer">
              Book a scoping call
            </a>
          </p>
        </div>
      </section>

      {/* 9. Closing CTA and contact */}
      <section className="pt-section pt-section--navy" id="contact" aria-labelledby="contact-title">
        <div className="pt-wrap pt-wrap--narrow">
          <h2 id="contact-title">{close.question}</h2>
          <p>
            Tell us, {pitch.recipient.first}, and we will come back with the first steps for that practice. Your message
            goes to Real Growth Agency.
          </p>
          <EnquiryForm slug={pitch.slug} question="Which practice?" practices={close.practices} bookingUrl={bookingUrl} />
          <p className="pt-small">{close.policy}</p>
        </div>
      </section>

      <StickyCta bookingUrl={bookingUrl} targetId="contact" />
    </main>
  );
}
