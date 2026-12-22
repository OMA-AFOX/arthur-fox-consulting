import { useState } from 'react';
import { CALENDLY_URL } from '../data/content';

const NAV_ITEMS = [
  { href: '#services', label: 'Services' },
  { href: '#work', label: 'Work' },
  { href: '#testimonials', label: 'Testimonials' },
  { href: '#background', label: 'Background' },
  { href: '#faq', label: 'FAQ' },
];

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <a href="#top" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark" aria-hidden="true" />
          <span>Arthur Fox</span>
        </a>

        <nav className="nav-links" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary btn-sm"
          >
            <span>Book a call</span>
            <span className="btn-arrow" aria-hidden="true">→</span>
          </a>

          <button
            type="button"
            className="nav-toggle"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={open}
            aria-controls="mobile-nav-drawer"
            onClick={() => setOpen((v) => !v)}
          >
            <span className={`hamburger ${open ? 'is-open' : ''}`} aria-hidden="true">
              <i />
              <i />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav-drawer" className="mobile-drawer" aria-label="Mobile navigation">
          <div className="wrap mobile-drawer-inner">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="mobile-drawer-link"
                onClick={() => setOpen(false)}
              >
                <span>{item.label}</span>
                <span className="mono" aria-hidden="true">↗</span>
              </a>
            ))}
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary mobile-drawer-cta"
              onClick={() => setOpen(false)}
            >
              <span>Book a discovery call</span>
              <span className="btn-arrow" aria-hidden="true">→</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
