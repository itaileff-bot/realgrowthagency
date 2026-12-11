/**
 * Shape of a private client pitch. A new pitch is one new file in this folder
 * named after its slug (lowercase letters, digits, hyphens) that default
 * exports a `Pitch`. Rendering lives in src/app/for/[slug]/page.tsx.
 */
export type FindingCard = {
  id: string;
  title: string;
  /** What the public page showed on the check date. */
  observation: string;
  sources: { label: string; url: string }[];
  /** Why it matters to a prospective client. */
  why: string;
  /** The concrete change, and what a visitor would see. */
  improvement: string;
  /** Lead cards are the three or four most likely to help a buyer choose. */
  lead: boolean;
};

export type DemoQuestion = {
  id: string;
  question: string;
  /** Plain-English answer, one paragraph per entry. Illustrative, not advice. */
  answer: string[];
  practice: string;
  adviser: string;
  nextStep: string;
};

export type Stage = {
  id: string;
  name: string;
  when: string;
  today: string;
  proposed: string;
  delivers: string[];
};

export type SearchCapture = {
  query: string;
  kind: 'branded' | 'unbranded';
  result: string;
};

export type LinkedInSample = {
  id: string;
  label: string;
  approval: string;
  body: string;
  link?: { text: string; url: string };
};

export type Pitch = {
  slug: string;
  /** Used for the lead tag, e.g. pitch-halkin. */
  leadSource: string;
  /**
   * When true, anyone with the URL can open the pitch: no token or passphrase.
   * It still serves noindex, no-store and is disallowed in robots.txt.
   * Remove the flag (or set false) to put the access gate back.
   */
  open?: boolean;
  recipient: { first: string; full: string; team: string; organisation: string };
  checkedOn: string;
  hero: {
    eyebrow: string;
    headline: string;
    sub: string;
    byline: string;
    /** Original headline, shown only as a labelled ambition in the search section. */
    ambition: string;
  };
  findings: { intro: string; cards: FindingCard[] };
  demo: { title: string; label: string; intro: string; questions: DemoQuestion[]; defaultId: string };
  build: { intro: string; stages: Stage[] };
  proof: {
    heading: string;
    intro: string;
    siteUrl: string;
    facts: string[];
    capture: {
      method: string;
      rows: SearchCapture[];
      supports: string[];
      doesNotSupport: string[];
    };
  };
  discovery: {
    seo: string;
    geo: string;
    journey: string[];
    posts: LinkedInSample[];
    backend: { workstream: string; delivers: string }[];
    calendar: { week: string; article: string; company: string; adviser: string }[];
    calendarNote: string;
    reporting: { group: string; items: string[] }[];
    reportingLead: string;
  };
  work: { intro: string; ids: string[] };
  process: {
    timeline: { days: string; name: string; detail: string }[];
    timelineNote: string;
    investmentLabel: string;
    coreBuild: string[];
    monthly: string[];
    halkinSupplies: string[];
    investmentNote: string;
  };
  close: { question: string; practices: { id: string; label: string }[]; policy: string };
};
