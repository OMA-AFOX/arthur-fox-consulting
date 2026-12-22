import { useEffect, useState } from 'react';
import { Nav } from './components/Nav';
import { AiTransformSchematic } from './components/AiTransformSchematic';
import {
  CALENDLY_URL,
  CAREER_TIMELINE,
  CONTACT_EMAIL,
  ENGAGEMENT_FORMATS,
  FAQ_ITEMS,
  FLAGSHIP_PROJECTS,
  HERO_LEDGER,
  LEDGER_PROJECTS,
  PEDIGREE_ITEMS,
  PRACTICES,
  PROCESS_STEPS,
  SOCIAL_LINKS,
  TESTIMONIALS,
  type WorkCategory,
} from './data/content';

const CATEGORIES: WorkCategory[] = ['All', 'AI & Agents', 'Software & Web3', 'Ventures'];

export default function App() {
  const [activeCategory, setActiveCategory] = useState<WorkCategory>('All');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const headshotUrl = `${import.meta.env.BASE_URL}arthur-headshot.png`;

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' },
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const filteredFlagship =
    activeCategory === 'All'
      ? FLAGSHIP_PROJECTS
      : FLAGSHIP_PROJECTS.filter((p) => p.category === activeCategory);

  const filteredLedger =
    activeCategory === 'All'
      ? LEDGER_PROJECTS
      : LEDGER_PROJECTS.filter((p) => p.category === activeCategory);

  const countFor = (cat: WorkCategory) => {
    if (cat === 'All') return FLAGSHIP_PROJECTS.length + LEDGER_PROJECTS.length;
    return (
      FLAGSHIP_PROJECTS.filter((p) => p.category === cat).length +
      LEDGER_PROJECTS.filter((p) => p.category === cat).length
    );
  };

  const featuredQuotes = TESTIMONIALS.filter((t) => t.featured);
  const gridQuotes = TESTIMONIALS.filter((t) => !t.featured);

  return (
    <>
      <Nav />

      <main id="main-content">
        {/* 1. HERO */}
        <section id="top" className="hero">
          <div className="wrap">
            <div className="hero-grid">
              <div>
                <div className="mono eyebrow">
                  Software Engineering · Internal AI Transformation
                </div>
                <h1 className="hero-title">
                  Senior software engineering and practical internal AI systems.
                </h1>
                <p className="hero-sub">
                  I’m Arthur Fox — Imperial CS graduate, former Sony PlayStation engineer,
                  Employee #8 at Teya, and co-founder of TokenPage &amp; YieldSeeker. I work
                  directly with founders and leadership teams to ship high-stakes software and
                  build internal AI workflows that hold up in production.
                </p>
                <div className="hero-actions">
                  <a
                    href={CALENDLY_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary"
                  >
                    <span>Book a discovery call</span>
                    <span className="btn-arrow" aria-hidden="true">→</span>
                  </a>
                  <a href="#work" className="btn btn-secondary">
                    <span>Selected work</span>
                  </a>
                </div>
                <div className="hero-note">
                  Direct founder-to-founder engagements · Scoped on a first call
                </div>
              </div>

              <div className="portrait-col">
                <div className="portrait-frame brk">
                  <div className="portrait-img-wrap">
                    <img
                      src={headshotUrl}
                      alt="Arthur Fox — Software Engineer and AI Transformation Consultant"
                      className="portrait-img"
                      width={800}
                      height={800}
                    />
                  </div>
                  <div className="portrait-caption mono">
                    <span>ARTHUR FOX · LONDON / REMOTE</span>
                    <span className="status-dot">SELECTIVE AVAILABILITY</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="proof-ledger">
              {HERO_LEDGER.map((stat) => (
                <div key={stat.label} className="proof-cell">
                  <div className="proof-value">{stat.value}</div>
                  <div className="proof-label">{stat.label}</div>
                  <div className="proof-detail">{stat.detail}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 2. PEDIGREE STRIP */}
        <div className="pedigree" aria-label="Track record and affiliations">
          <div className="wrap pedigree-inner">
            <span className="mono pedigree-label">BUILT &amp; SHIPPED WITH</span>
            <div className="pedigree-list">
              {PEDIGREE_ITEMS.map((item) => (
                <span key={item} className="pedigree-item">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* 3. TWO CORE PRACTICES (DARK CONTRAST BAND) */}
        <section id="services" className="band-dark">
          <div className="wrap">
            <div className="section-head reveal">
              <div>
                <div className="mono eyebrow">Two Core Practices</div>
                <h2 className="section-title">
                  Hands-on engineering and real internal AI adoption.
                </h2>
              </div>
              <p className="section-lead">
                Whether you need a critical product shipped from scratch or an internal team
                re-wired around grounded AI workflows, the bar is the same: working systems,
                clean architecture, and zero theatre.
              </p>
            </div>

            <div className="practices-grid reveal">
              {PRACTICES.map((practice) => (
                <article key={practice.num} className="practice-card">
                  <div className="practice-top">
                    <span className="mono eyebrow">{practice.eyebrow}</span>
                    <span className="mono practice-num">{practice.num}</span>
                  </div>
                  <h3 className="practice-title">{practice.title}</h3>
                  <p className="practice-summary">{practice.summary}</p>
                  <ul className="cap-list">
                    {practice.capabilities.map((cap) => (
                      <li key={cap.heading} className="cap-item">
                        <div className="cap-heading">{cap.heading}</div>
                        <p className="cap-detail">{cap.detail}</p>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            <div className="reveal">
              <AiTransformSchematic />
            </div>
          </div>
        </section>

        {/* 4. SELECTED WORK & PROOF */}
        <section id="work" className="band-light">
          <div className="wrap">
            <div className="section-head reveal">
              <div>
                <div className="mono eyebrow">Selected Work &amp; Proof</div>
                <h2 className="section-title">
                  Production systems shipped across AI, fintech, games, and Web3.
                </h2>
              </div>
              <p className="section-lead">
                A decade-plus of real launches — from PlayStation launch titles and early
                fintech scaling at Teya to autonomous financial agents moving $470M+ onchain.
              </p>
            </div>

            <div className="filter-bar reveal">
              <div className="filter-tabs" role="tablist" aria-label="Filter projects by category">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={activeCategory === cat}
                    className={`filter-tab ${activeCategory === cat ? 'is-active' : ''}`}
                    onClick={() => setActiveCategory(cat)}
                  >
                    <span>{cat}</span>
                    <span className="filter-count">{countFor(cat)}</span>
                  </button>
                ))}
              </div>
              <span className="mono" style={{ color: 'var(--muted-light)' }}>
                SHOWING {filteredFlagship.length} FLAGSHIP · {filteredLedger.length} ADDITIONAL
              </span>
            </div>

            {filteredFlagship.length > 0 && (
              <div className="work-grid reveal">
                {filteredFlagship.map((project) => (
                  <article key={project.id} className="work-card">
                    <div className="work-meta">
                      <span className="mono work-cat">{project.category}</span>
                      {project.url && (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noreferrer"
                          className="work-ext"
                        >
                          VISIT ↗
                        </a>
                      )}
                    </div>
                    <h3 className="work-name">{project.name}</h3>
                    <div className="work-role">{project.role}</div>
                    <div className="work-metric">{project.metric}</div>
                    <p className="work-summary">{project.summary}</p>
                    <div className="tag-row">
                      {project.tags.map((tag) => (
                        <span key={tag} className="tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            )}

            {filteredLedger.length > 0 && (
              <div className="ledger-block reveal">
                <div className="ledger-head">
                  <h3>Additional Shipped Work</h3>
                  <span className="mono" style={{ color: 'var(--muted-light)' }}>
                    CLIENT BUILDS, AUDITS &amp; IN-HOUSE TOOLS
                  </span>
                </div>
                <div className="ledger-table">
                  {filteredLedger.map((item) => (
                    <div key={item.name} className="ledger-row">
                      <div className="ledger-row-top">
                        {item.url ? (
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noreferrer"
                            className="ledger-name"
                          >
                            {item.name} ↗
                          </a>
                        ) : (
                          <span className="ledger-name">{item.name}</span>
                        )}
                        <span className="ledger-outcome">{item.outcome}</span>
                      </div>
                      <div className="ledger-context">{item.context}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* 5. HOW I WORK */}
        <section id="process" className="band-light-alt">
          <div className="wrap">
            <div className="section-head reveal">
              <div>
                <div className="mono eyebrow">How I Work</div>
                <h2 className="section-title">
                  Clear scope, fast execution, clean handover.
                </h2>
              </div>
              <p className="section-lead">
                No bloated discovery phases or black-box retainers. We define the highest-leverage
                outcome, ship working software early, and leave your team stronger than we found it.
              </p>
            </div>

            <div className="process-grid reveal">
              {PROCESS_STEPS.map((step) => (
                <div key={step.num} className="process-cell">
                  <div className="mono process-num">{step.num}</div>
                  <h3 className="process-title">{step.title}</h3>
                  <p className="process-detail">{step.detail}</p>
                </div>
              ))}
            </div>

            <div className="formats-block reveal">
              <div className="ledger-head">
                <h3>Engagement Formats</h3>
                <span className="mono" style={{ color: 'var(--muted-light)' }}>
                  SCOPED DIRECTLY ON A DISCOVERY CALL
                </span>
              </div>
              <div className="formats-grid">
                {ENGAGEMENT_FORMATS.map((fmt) => (
                  <div key={fmt.code} className="format-cell">
                    <div className="mono" style={{ color: 'var(--muted-light)' }}>
                      {fmt.code}
                    </div>
                    <h4 className="format-title">{fmt.title}</h4>
                    <div className="format-fit">{fmt.fit}</div>
                    <p className="format-desc">{fmt.description}</p>
                  </div>
                ))}
              </div>
              <div className="formats-foot">
                <span>
                  Every project is scoped around leverage and timeline — reach out to discuss fit.
                </span>
                <a
                  href={CALENDLY_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  <span>Book a discovery call</span>
                  <span className="btn-arrow" aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 6. TESTIMONIALS (DARK CONTRAST BAND) */}
        <section id="testimonials" className="band-dark">
          <div className="wrap">
            <div className="section-head reveal">
              <div>
                <div className="mono eyebrow">Testimonials</div>
                <h2 className="section-title">
                  In the words of founders and teams I’ve built with.
                </h2>
              </div>
              <p className="section-lead">
                Direct quotes from clients and partners across YieldSeeker and TokenPage — from
                multi-million token launches to weekend MVPs and smart-contract audit reviews.
              </p>
            </div>

            <div className="testimonials-featured reveal">
              {featuredQuotes.map((t) => (
                <blockquote key={t.author + t.context} className="quote-card quote-card-featured" style={{ margin: 0 }}>
                  <p className="quote-text">“{t.quote}”</p>
                  <footer className="quote-meta">
                    <div>
                      {t.url ? (
                        <a href={t.url} target="_blank" rel="noreferrer" className="quote-author">
                          {t.author}
                        </a>
                      ) : (
                        <div className="quote-author">{t.author}</div>
                      )}
                      <div className="quote-role">{t.role}</div>
                    </div>
                    <span className="mono quote-context">{t.context}</span>
                  </footer>
                </blockquote>
              ))}
            </div>

            <div className="testimonials-grid reveal">
              {gridQuotes.map((t) => (
                <blockquote key={t.author + t.context} className="quote-card" style={{ margin: 0 }}>
                  <p className="quote-text">“{t.quote}”</p>
                  <footer className="quote-meta">
                    <div>
                      {t.url ? (
                        <a href={t.url} target="_blank" rel="noreferrer" className="quote-author">
                          {t.author}
                        </a>
                      ) : (
                        <div className="quote-author">{t.author}</div>
                      )}
                      <div className="quote-role">{t.role}</div>
                    </div>
                    <span className="mono quote-context">{t.context}</span>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        {/* 7. BACKGROUND & CAREER LEDGER */}
        <section id="background" className="band-light">
          <div className="wrap">
            <div className="section-head reveal">
              <div>
                <div className="mono eyebrow">Background</div>
                <h2 className="section-title">
                  13+ years across games, fintech, startups, and AI agents.
                </h2>
              </div>
              <p className="section-lead">
                Trained as a computer scientist at Imperial College London, shaped by shipping AAA
                titles at Sony and scaling early engineering at Teya, and now building autonomous AI
                systems in production.
              </p>
            </div>

            <div className="career-list reveal">
              {CAREER_TIMELINE.map((entry) => (
                <div key={entry.org + entry.period} className="career-row">
                  <div className="mono career-period">{entry.period}</div>
                  <div>
                    <div className="career-org">{entry.org}</div>
                    <div className="career-role">{entry.role}</div>
                  </div>
                  <p className="career-detail">{entry.detail}</p>
                </div>
              ))}
            </div>

            <div className="social-strip reveal">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="social-cell"
                >
                  <div>
                    <span className="social-label">{s.label}</span>
                    <span className="social-handle">{s.handle}</span>
                  </div>
                  <span className="mono" aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 8. FAQ */}
        <section id="faq" className="band-light-alt">
          <div className="wrap">
            <div className="section-head reveal">
              <div>
                <div className="mono eyebrow">FAQ</div>
                <h2 className="section-title">Common questions before we talk.</h2>
              </div>
              <p className="section-lead">
                Straight answers on how engagements work. If something isn’t covered here, bring it
                straight to a discovery call.
              </p>
            </div>

            <div className="faq-list reveal">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.question} className="faq-item">
                    <button
                      type="button"
                      className="faq-trigger"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${idx}`}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                    >
                      <span>{item.question}</span>
                      <span className="faq-plus" aria-hidden="true">
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                    {isOpen && (
                      <div id={`faq-panel-${idx}`} className="faq-panel">
                        <p>{item.answer}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* 9. CLOSING CTA & FOOTER (DARK CONTRAST BAND) */}
      <footer className="band-dark footer-band">
        <div className="wrap">
          <div className="closing-grid reveal">
            <div>
              <div className="mono eyebrow">Start a Conversation</div>
              <h2 className="closing-title">
                Have a product to ship or an internal team ready for AI leverage?
              </h2>
              <p className="closing-lead">
                Book a 30-minute discovery call directly with me. We’ll talk through your goals,
                stress-test the approach, and see whether it makes sense to work together.
              </p>
              <div className="hero-actions">
                <a
                  href={CALENDLY_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-accent"
                >
                  <span>Book a discovery call</span>
                  <span className="btn-arrow" aria-hidden="true">→</span>
                </a>
                <a href={`mailto:${CONTACT_EMAIL}`} className="btn btn-dark-outline">
                  <span>{CONTACT_EMAIL}</span>
                </a>
              </div>
            </div>

            <div className="closing-links">
              <div>
                <div className="mono footer-col-title">Navigation</div>
                <ul className="footer-col-list">
                  <li><a href="#services">Services</a></li>
                  <li><a href="#work">Selected Work</a></li>
                  <li><a href="#process">How I Work</a></li>
                  <li><a href="#testimonials">Testimonials</a></li>
                  <li><a href="#background">Background</a></li>
                  <li><a href="#faq">FAQ</a></li>
                </ul>
              </div>
              <div>
                <div className="mono footer-col-title">Elsewhere</div>
                <ul className="footer-col-list">
                  {SOCIAL_LINKS.map((s) => (
                    <li key={s.label}>
                      <a href={s.url} target="_blank" rel="noreferrer">
                        {s.label}
                      </a>
                    </li>
                  ))}
                  <li>
                    <a href="https://yieldseeker.xyz" target="_blank" rel="noreferrer">
                      YieldSeeker
                    </a>
                  </li>
                  <li>
                    <a href="https://tokenpage-web.vercel.app/" target="_blank" rel="noreferrer">
                      TokenPage
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="footer-wordmark" aria-hidden="true">
            ARTHUR FOX
          </div>

          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} Arthur Fox</span>
            <span>Software Development Consulting · Internal AI Transformation</span>
          </div>
        </div>
      </footer>
    </>
  );
}
