'use client';

import { useState, type FormEvent } from 'react';

type Props = {
  slug: string;
  question: string;
  practices: { id: string; label: string }[];
  bookingUrl: string;
};

type State = { kind: 'idle' } | { kind: 'sending' } | { kind: 'done' } | { kind: 'error'; message: string };

export function EnquiryForm({ slug, question, practices, bookingUrl }: Props) {
  const [state, setState] = useState<State>({ kind: 'idle' });

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state.kind === 'sending') return;
    const form = new FormData(event.currentTarget);
    setState({ kind: 'sending' });
    try {
      const response = await fetch('/api/pitch/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          slug,
          name: String(form.get('name') ?? ''),
          email: String(form.get('email') ?? ''),
          practice: String(form.get('practice') ?? ''),
          message: String(form.get('message') ?? ''),
          company: String(form.get('company') ?? ''),
        }),
      });
      const result = (await response.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (response.ok && result?.ok) {
        setState({ kind: 'done' });
        return;
      }
      setState({ kind: 'error', message: result?.error || 'Something went wrong. Please try again.' });
    } catch {
      setState({ kind: 'error', message: 'We could not reach the server. Please try again.' });
    }
  }

  if (state.kind === 'done') {
    return (
      <div className="pt-confirm" role="status">
        <span className="pt-confirm__tick" aria-hidden="true">
          ✓
        </span>
        <h3>Thank you. Your message is with us.</h3>
        <p>We will reply to the email address you gave. If you would rather pick a time now, you can book a call.</p>
        <a className="pt-btn" href={bookingUrl} target="_blank" rel="noopener noreferrer">
          Book a scoping call
        </a>
      </div>
    );
  }

  const sending = state.kind === 'sending';
  return (
    <form className="pt-form" onSubmit={submit} noValidate={false}>
      <div className="pt-field">
        <label htmlFor="pt-name">Your name</label>
        <input id="pt-name" name="name" type="text" autoComplete="name" maxLength={100} required />
      </div>
      <div className="pt-field">
        <label htmlFor="pt-email">Work email</label>
        <input id="pt-email" name="email" type="email" autoComplete="email" maxLength={200} required />
      </div>
      <div className="pt-field">
        <label htmlFor="pt-practice">{question}</label>
        <select id="pt-practice" name="practice" defaultValue="" required>
          <option value="" disabled>
            Choose a practice
          </option>
          {practices.map((practice) => (
            <option key={practice.id} value={practice.id}>
              {practice.label}
            </option>
          ))}
        </select>
      </div>
      <div className="pt-field">
        <label htmlFor="pt-message">
          Anything to add <span>(optional)</span>
        </label>
        <textarea id="pt-message" name="message" rows={4} maxLength={1000} />
      </div>
      {/* Honeypot: hidden from people, filled in by bots. */}
      <div className="pt-hp" aria-hidden="true">
        <label htmlFor="pt-company">Company</label>
        <input id="pt-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      {state.kind === 'error' ? (
        <p role="alert" className="pt-error">
          {state.message}
        </p>
      ) : null}
      <div className="pt-form__actions">
        <button type="submit" className="pt-btn" disabled={sending}>
          {sending ? 'Sending…' : 'Send to Real Growth Agency'}
        </button>
        <a className="pt-btn pt-btn--ghost" href={bookingUrl} target="_blank" rel="noopener noreferrer">
          Or book a scoping call
        </a>
      </div>
    </form>
  );
}
