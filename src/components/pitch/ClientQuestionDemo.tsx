'use client';

import { useEffect, useState } from 'react';
import type { DemoQuestion } from '@/content/pitches/types';

/** Event the hero question chips fire so the demo opens on the tapped question. */
export const PITCH_QUESTION_EVENT = 'pitch-question';

type Props = {
  title: string;
  label: string;
  intro: string;
  questions: DemoQuestion[];
  defaultId: string;
  bookingUrl: string;
};

/**
 * Deterministic, client-side demo. Answers and routing come from the typed
 * pitch content, so tapping a question updates instantly and no outside
 * service is called.
 */
export function ClientQuestionDemo({ title, label, intro, questions, defaultId, bookingUrl }: Props) {
  const [activeId, setActiveId] = useState(defaultId);
  const active = questions.find((item) => item.id === activeId) ?? questions[0];

  useEffect(() => {
    const onQuestion = (event: Event) => {
      const id = (event as CustomEvent<string>).detail;
      if (questions.some((item) => item.id === id)) setActiveId(id);
    };
    window.addEventListener(PITCH_QUESTION_EVENT, onQuestion);
    return () => window.removeEventListener(PITCH_QUESTION_EVENT, onQuestion);
  }, [questions]);

  return (
    <div className="pt-demo">
      <p className="pt-demo__label">{label}</p>
      <h2 id="demo-title">{title}</h2>
      <p className="pt-lede">{intro}</p>

      <div className="pt-demo__questions" role="group" aria-labelledby="demo-title">
        {questions.map((item) => (
          <button
            key={item.id}
            type="button"
            className="pt-demo__question"
            aria-pressed={item.id === active.id}
            onClick={() => setActiveId(item.id)}
          >
            {item.question}
          </button>
        ))}
      </div>

      <div className="pt-demo__panel" aria-live="polite">
        <div className="pt-demo__answer">
          <h3>A plain-English answer</h3>
          {active.answer.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p className="pt-small">Illustrative only. It is not tax, accounting or legal advice.</p>
        </div>

        <div className="pt-demo__route" aria-label="Where this enquiry would go">
          <h3>Where this founder would land</h3>
          <dl>
            <div>
              <dt>Practice</dt>
              <dd>{active.practice}</dd>
            </div>
            <div>
              <dt>Adviser</dt>
              <dd>{active.adviser}</dd>
            </div>
            <div>
              <dt>Next step</dt>
              <dd>{active.nextStep}</dd>
            </div>
          </dl>
          <a className="pt-btn pt-btn--ghost" href={bookingUrl} target="_blank" rel="noopener noreferrer">
            Talk to us about building this
          </a>
        </div>
      </div>
    </div>
  );
}

export function HeroQuestionChips({ questions }: { questions: DemoQuestion[] }) {
  const open = (id: string) => {
    window.dispatchEvent(new CustomEvent(PITCH_QUESTION_EVENT, { detail: id }));
    document.getElementById('demo')?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'start',
    });
  };
  return (
    <div className="pt-chips" aria-label="Try a client question">
      {questions.map((item) => (
        <button key={item.id} type="button" className="pt-chip" onClick={() => open(item.id)}>
          {item.question}
        </button>
      ))}
    </div>
  );
}
