import { useEffect, useState } from 'react';
import { CALENDLY_URL } from '../data/content';

const NAV_LINKS: Array<{ label: string; href: string; isHash?: boolean }> = [
  { label: 'Services', href: '#services', isHash: true },
  { label: 'Work', href: '#work', isHash: true },
  { label: 'Experiments', href: `${import.meta.env.BASE_URL}experiments/` },
  { label: 'Testimonials', href: '#testimonials', isHash: true },
  { label: 'Writing', href: '#writing', isHash: true },
  { label: 'About', href: '#about', isHash: true },
  { label: 'FAQ', href: '#faq', isHash: true },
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

  const resolveHref = (item: (typeof NAV_LINKS)[number]) =>
    item.isHash ? home + item.href : item.href;

  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <a href={home || '#top'} className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark" aria-hidden="true" />
          <span className="brand-name">Arthur Fox</span>
        </a>

        <nav className="nav-links" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <a key={item.label} href={resolveHref(item)} className="nav-link">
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
              key={item.label}
              href={resolveHref(item)}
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
