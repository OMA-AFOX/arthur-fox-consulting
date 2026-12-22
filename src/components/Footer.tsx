import { CALENDLY_URL, CONTACT_EMAIL, SOCIAL_LINKS } from '../data/content';

/** Closing call to action and footer. `home` is the main page's address, for use on other pages */
export function Footer({ home = '' }: { home?: string }) {
  return (
    <footer className="band band-dark footer-band">
      <div className="wrap">
        <div className="closing-grid reveal">
          <div>
            <span className="eyebrow eyebrow-dark">Start a conversation</span>
            <h2 className="closing-title">
              Building something important, or ready to put AI to work inside your team?
            </h2>
            <p className="closing-lead">
              Book a 30-minute discovery call directly with me. We’ll talk through what you’re
              trying to ship, where your team is losing time, and whether I’m the right fit to
              help.
            </p>
            <div className="hero-actions">
              <a
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-mint"
              >
                <span>Book a discovery call</span>
                <span className="btn-arrow" aria-hidden="true">→</span>
              </a>
              <a href={`mailto:${CONTACT_EMAIL}`} className="btn btn-ghost-dark">
                <span>{CONTACT_EMAIL}</span>
              </a>
            </div>
          </div>

          <div className="closing-links">
            <div>
              <div className="mono footer-col-title">Navigation</div>
              <ul className="footer-col-list">
                <li><a href={`${home}#services`}>Services</a></li>
                <li><a href={`${home}#ai-in-practice`}>AI in Practice</a></li>
                <li><a href={`${home}#work`}>Selected Work</a></li>
                <li><a href={`${import.meta.env.BASE_URL}experiments/`}>Experiments</a></li>
                <li><a href={`${home}#testimonials`}>Testimonials</a></li>
                <li><a href={`${home}#writing`}>Writing</a></li>
                <li><a href={`${home}#about`}>About</a></li>
                <li><a href={`${home}#faq`}>FAQ</a></li>
              </ul>
            </div>
            <div>
              <div className="mono footer-col-title">Elsewhere</div>
              <ul className="footer-col-list">
                {SOCIAL_LINKS.map((s) => (
                  <li key={s.label}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-wordmark" aria-hidden="true">
          ARTHUR FOX
        </div>

        <div className="footer-bottom">
          <span className="mono">© {new Date().getFullYear()} Arthur Fox</span>
          <span className="mono">Fractional CTO · Internal AI Transformation</span>
        </div>
      </div>
    </footer>
  );
}
