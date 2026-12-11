'use client';

import { useEffect, useState } from 'react';

/**
 * Bottom call-to-action bar for phones. CSS shows it under 768px only. It
 * hides itself once the closing section is on screen, and the visitor can
 * dismiss it.
 */
export function StickyCta({ bookingUrl, targetId }: { bookingUrl: string; targetId: string }) {
  const [dismissed, setDismissed] = useState(false);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const target = document.getElementById(targetId);
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) => setAtEnd(entry.isIntersecting), { threshold: 0.05 });
    observer.observe(target);
    return () => observer.disconnect();
  }, [targetId]);

  if (dismissed || atEnd) return null;

  return (
    <div className="pt-sticky" role="region" aria-label="Book a call">
      <a className="pt-btn" href={bookingUrl} target="_blank" rel="noopener noreferrer">
        Book a scoping call
      </a>
      <button type="button" className="pt-sticky__close" onClick={() => setDismissed(true)} aria-label="Dismiss this bar">
        ×
      </button>
    </div>
  );
}
