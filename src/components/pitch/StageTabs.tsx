'use client';

import { useRef, useState, type KeyboardEvent } from 'react';
import type { Stage } from '@/content/pitches/types';

/** Accessible three-tab switcher: Assess, Enhance, Elevate. */
export function StageTabs({ stages }: { stages: Stage[] }) {
  const [index, setIndex] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const active = stages[index];

  const move = (next: number) => {
    const target = (next + stages.length) % stages.length;
    setIndex(target);
    refs.current[target]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowRight') move(index + 1);
    else if (event.key === 'ArrowLeft') move(index - 1);
    else if (event.key === 'Home') move(0);
    else if (event.key === 'End') move(stages.length - 1);
    else return;
    event.preventDefault();
  };

  return (
    <div className="pt-stages">
      <div className="pt-stages__tabs" role="tablist" aria-label="Assess, Enhance, Elevate">
        {stages.map((stage, i) => (
          <button
            key={stage.id}
            ref={(node) => {
              refs.current[i] = node;
            }}
            type="button"
            role="tab"
            id={`stage-tab-${stage.id}`}
            aria-selected={i === index}
            aria-controls={`stage-panel-${stage.id}`}
            tabIndex={i === index ? 0 : -1}
            className="pt-stages__tab"
            onClick={() => setIndex(i)}
            onKeyDown={onKeyDown}
          >
            <span>{stage.name}</span>
            <small>{stage.when}</small>
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id={`stage-panel-${active.id}`}
        aria-labelledby={`stage-tab-${active.id}`}
        className="pt-stages__panel"
      >
        <div className="pt-stages__compare">
          <div>
            <h3>Today’s visitor journey</h3>
            <p>{active.today}</p>
          </div>
          <div className="pt-stages__proposed">
            <h3>With the proposed site</h3>
            <p>{active.proposed}</p>
          </div>
        </div>
        <ul className="pt-list">
          {active.delivers.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
