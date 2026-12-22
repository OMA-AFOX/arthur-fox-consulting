import { useEffect, useState } from 'react';
import { CALENDLY_URL } from '../data/content';

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Writing', href: '#writing' },
  { label: 'About', href: '#about' },
  { label: 'FAQ', href: '#faq' },
];

/** `home` is the main page's address, needed when the nav is shown on another page */
export function Nav({ home = '' }: { home?: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <a href={home || '#top'} className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark" aria-hidden="true" />
          <span className="brand-name">Arthur Fox</span>
        </a>

        <nav className="nav-links" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <a key={item.href} href={home + item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-sm"
          >
            <span>Book a call</span>
            <span className="btn-arrow" aria-hidden="true">→</span>
          </a>

          <button
            type="button"
            className="nav-toggle"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-nav-drawer"
            onClick={() => setOpen((v) => !v)}
          >
            <span className={`hamburger ${open ? 'is-open' : ''}`} aria-hidden="true">
              <span />
              <span />
            </span>
          </button>
        </div>
      </div>

      <div id="mobile-nav-drawer" className={`mobile-drawer ${open ? 'is-open' : ''}`}>
        <div className="wrap mobile-drawer-inner">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={home + item.href}
              className="mobile-drawer-link"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary mobile-drawer-cta"
            onClick={() => setOpen(false)}
          >
            <span>Book a discovery call</span>
            <span className="btn-arrow" aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </header>
  );
}
