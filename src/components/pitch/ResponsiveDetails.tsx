'use client';

import { useEffect, useRef, type ReactNode } from 'react';

/**
 * A <details> drawer that starts collapsed on phones (under 768px) and open on
 * larger screens. It is a native element, so it works with the keyboard and
 * screen readers, and the visitor can still toggle it either way.
 */
export function ResponsiveDetails({ summary, children }: { summary: string; children: ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    if (window.matchMedia('(min-width: 768px)').matches && ref.current) ref.current.open = true;
  }, []);

  return (
    <details ref={ref} className="pt-drawer">
      <summary>{summary}</summary>
      <div className="pt-drawer__body">{children}</div>
    </details>
  );
}
