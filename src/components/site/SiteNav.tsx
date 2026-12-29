'use client';

import Link from 'next/link';
import { useState } from 'react';
import { BOOKING_URL } from '@/lib/site';

const LINKS = [
  { href: '/#process', label: 'How it works' },
  { href: '/#services', label: 'What you get' },
  { href: '/#portfolio', label: 'Our work' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/#diy', label: 'Do it yourself' },
  { href: '/blog', label: 'Blog' },
];

export function SiteNav({ hidePricing = false }: { hidePricing?: boolean }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const links = LINKS.filter((link) => !(hidePricing && link.href === '/pricing'));

  return (
    <nav className="rg-nav" aria-label="Main">
      <div className="rg-nav__inner">
        <Link href="/" className="rg-brand" onClick={close}>
          <span className="rg-brand__mark">Real Growth</span> Agency
        </Link>
        <button
          type="button"
          className="rg-nav__toggle"
          aria-expanded={open}
          aria-controls="rg-nav-links"
          onClick={() => setOpen(!open)}
        >
          <span className="rg-nav__bars" aria-hidden="true" />
          <span className="rg-sr">{open ? 'Close menu' : 'Open menu'}</span>
        </button>
        <div
          id="rg-nav-links"
          className={open ? 'rg-nav__links is-open' : 'rg-nav__links'}
        >
          {links.map((link) => (
            <Link key={link.href} href={link.href} onClick={close}>
              {link.label}
            </Link>
          ))}
          <a
            href={BOOKING_URL}
            className="rg-btn"
            target="_blank"
            rel="noopener noreferrer"
          >
            Free 30 min call
          </a>
        </div>
      </div>
    </nav>
  );
}
