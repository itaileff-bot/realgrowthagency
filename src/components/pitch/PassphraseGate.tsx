'use client';

import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';

/** Single-field gate shown when a visitor has no valid access cookie. */
export function PassphraseGate({ slug }: { slug: string }) {
  const router = useRouter();
  const [value, setValue] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setError('');
    try {
      const response = await fetch('/api/pitch/unlock', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slug, passphrase: value }),
      });
      const result = (await response.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (response.ok && result?.ok) {
        router.refresh();
        return;
      }
      setError(result?.error || 'Something went wrong. Please try again.');
    } catch {
      setError('We could not reach the server. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <main id="top" className="pt-gate">
      <form className="pt-gate__card" onSubmit={submit}>
        <p className="pt-eyebrow">Private proposal</p>
        <h1>Enter your passphrase</h1>
        <p>This page was prepared for a named recipient. Use the passphrase you were sent, or open your personal link.</p>
        <label htmlFor="pt-pass">Passphrase</label>
        <input
          id="pt-pass"
          type="password"
          autoComplete="off"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? 'pt-pass-error' : undefined}
          required
        />
        {error ? (
          <p id="pt-pass-error" role="alert" className="pt-error">
            {error}
          </p>
        ) : null}
        <button type="submit" className="pt-btn" disabled={busy}>
          {busy ? 'Checking…' : 'Open proposal'}
        </button>
      </form>
    </main>
  );
}
