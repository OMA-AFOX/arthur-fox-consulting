import { useEffect, useState } from 'react';
import { useReveal } from './useReveal';
import { Nav } from './components/Nav';
import { Footer } from './components/Footer';
import { PracticeVisual } from './components/PracticeVisual';
import { ProjectCard } from './components/ProjectCard';
import { AiInPractice } from './components/AiInPractice';
import { Rich, useContent } from './useContent';

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

export function App() {
  const {
    CALENDLY_URL,
    COPY,
    ENGAGEMENT_FORMATS,
    FAQ_ITEMS,
    FLAGSHIP_PROJECTS,
    HERO_LEDGER,
    LEDGER_PROJECTS,
    PEDIGREE_ITEMS,
    PRACTICES,
    PROCESS_STEPS,
    PUBLICATIONS,
    SOCIAL_LINKS,
    TESTIMONIALS,
  } = useContent();
  const [showAllWork, setShowAllWork] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useReveal();

  // Arriving from another page with a link like /#work: the section only exists once React has drawn it
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
  }, []);

  const featuredQuotes = TESTIMONIALS.filter((t) => t.featured);
  const secondaryQuotes = TESTIMONIALS.filter((t) => !t.featured);

  return (
    <div id="top">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Nav />

      <main id="main-content">
        {/* 1. HERO - Light Architectural Grid */}
        <section className="hero">
          <div className="wrap">
            <div className="hero-grid">
              <div className="hero-copy">
                <h1 className="hero-title">{COPY.heroTitle}</h1>
                <p className="hero-sub">{COPY.heroLead}</p>

                <div className="hero-actions">
                  <a
                    href={CALENDLY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    <span>Book a discovery call</span>
                    <span className="btn-arrow" aria-hidden="true">→</span>
                  </a>
                  <a href="#work" className="btn btn-secondary">
                    <span>Selected work</span>
                  </a>
                </div>

                <p className="hero-note">{COPY.heroNote}</p>
              </div>

              <div className="portrait-col">
                <div className="portrait-frame brk">
                  <div className="portrait-img-wrap">
                    <img
                      src={asset('arthur-headshot.png')}
                      alt="Arthur Fox, Fractional CTO and Internal AI Transformation"
                      className="portrait-img"
                      width={800}
                      height={800}
                    />
                  </div>
                  <div className="portrait-caption">
                    <span className="mono">Arthur Fox · London · Remote</span>
                    <span className="portrait-status">
                      <span className="status-dot" aria-hidden="true" />
                      <span className="mono">Selective availability</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="proof-ledger" aria-label="Key career proof points">
              {HERO_LEDGER.map((item) => (
                <div key={item.label} className="proof-cell">
                  <div className="proof-value">{item.value}</div>
                  <div className="proof-label">{item.label}</div>
                  <div className="proof-detail">{item.detail}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 2. PEDIGREE STRIP */}
        <section className="pedigree" aria-label="Background and organisations">
          <div className="wrap pedigree-inner">
            <span className="mono pedigree-label">Background &amp; recognition</span>
            <ul className="pedigree-list">
              {PEDIGREE_ITEMS.map((item) => (
                <li key={item} className="pedigree-item">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 3. TWO CORE PRACTICES (Deep Dark Band - Stands Cleanly on Its Own) */}
        <section id="services" className="band band-dark">
          <div className="wrap">
            <div className="section-head reveal">
              <div>
                <span className="eyebrow eyebrow-dark">Services</span>
                <h2 className="section-title">{COPY.servicesTitle}</h2>
              </div>
              <p className="section-lead">{COPY.servicesLead}</p>
            </div>

            <div className="practices-grid reveal">
              {PRACTICES.map((practice) => (
                <article key={practice.num} className="practice-card brk brk-dark">
                  <div className="practice-top">
                    <span className="mono practice-num">{practice.num} / PRACTICE</span>
                    <h3 className="practice-title">{practice.title}</h3>
                    <p className="practice-summary">{practice.summary}</p>
                  </div>

                  <ul className="cap-list">
                    {practice.capabilities.map((cap) => (
                      <li key={cap.heading} className="cap-item">
                        <div className="cap-heading">{cap.heading}</div>
                        <p className="cap-detail">{cap.detail}</p>
                      </li>
                    ))}
                  </ul>
                  <PracticeVisual kind={practice.visual} />
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. STANDALONE SECTION: WHAT INTERNAL AI LOOKS LIKE IN PRACTICE */}
        <AiInPractice />

        {/* 5. SELECTED WORK & PROOF (Light Band - Ventures & Marquee Proof First!) */}
        <section id="work" className="band band-light">
          <div className="wrap">
            <div className="section-head reveal">
              <div>
                <span className="eyebrow">Selected work &amp; proof</span>
                <h2 className="section-title">{COPY.workTitle}</h2>
              </div>
              <p className="section-lead">{COPY.workLead}</p>
            </div>

            {/* Flagship Case Studies */}
            <div className="work-grid reveal">
              {FLAGSHIP_PROJECTS.map((project) => (
                <article key={project.id} className="work-card">
                  <div className="work-visual-wrap">
                    <img
                      src={asset(project.image)}
                      alt={project.imageAlt}
                      className="work-visual"
                      style={project.imagePosition ? { objectPosition: project.imagePosition } : undefined}
                      loading="lazy"
                    />
                  </div>

                  <div className="work-body">
                    <div>
                      <div className="work-meta">
                        <span className="mono work-cat">{project.category}</span>
                        {project.url && (
                          <a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mono work-ext"
                          >
                            Visit ↗
                          </a>
                        )}
                      </div>

                      <h3 className="work-name">{project.name}</h3>
                      <div className="work-role">{project.role}</div>
                      <div className="mono work-metric">{project.metric}</div>
                      <p className="work-summary">{project.summary}</p>
                    </div>

                    <div className="tag-row">
                      {project.tags.map((tag) => (
                        <span key={tag} className="tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Secondary Shipped Work Visual Grid with Lively Hover Motion */}
            <div className="ledger-block is-visible">
              <div className="ledger-head">
                <div>
                  <span className="eyebrow">More shipped work</span>
                  <h3 className="ledger-title">Client launches, tools &amp; ventures</h3>
                </div>
                <span className="mono ledger-count">
                  {LEDGER_PROJECTS.length} projects
                </span>
              </div>

              <div className={`secondary-grid ${showAllWork ? '' : 'is-collapsed'}`}>
                {LEDGER_PROJECTS.map((item) => (
                  <ProjectCard key={item.name} item={item} />
                ))}
              </div>

              {/* Phones only: the first six show until this is pressed */}
              {LEDGER_PROJECTS.length > 6 && !showAllWork && (
                <button
                  type="button"
                  className="btn btn-secondary show-all-work"
                  onClick={() => setShowAllWork(true)}
                >
                  Show all {LEDGER_PROJECTS.length} projects
                </button>
              )}
            </div>

            <a href={asset('experiments/')} className="experiments-link">
              <span>
                <strong>Experiments</strong>
                <span className="experiments-link-text">{COPY.experimentsLead}</span>
              </span>
              <span className="experiments-link-cta">See experiments →</span>
            </a>
          </div>
        </section>

        {/* 6. HOW I WORK + STANDOUT ENGAGEMENT FORMATS (TokenPage-inspired Focal Conversion Block) */}
        <section id="engagement" className="band band-light-alt">
          <div className="wrap">
            <div className="section-head reveal">
              <div>
                <span className="eyebrow">How I work</span>
                <h2 className="section-title">{COPY.processTitle}</h2>
              </div>
              <p className="section-lead">{COPY.processLead}</p>
            </div>

            <div className="process-grid reveal">
              {PROCESS_STEPS.map((step) => (
                <div key={step.num} className="process-cell">
                  <span className="mono process-num">{step.num}</span>
                  <h3 className="process-title">{step.title}</h3>
                  <p className="process-detail">{step.detail}</p>
                </div>
              ))}
            </div>

            {/* Standout Dark Contrast Engagement Formats Block */}
            <div className="engagement-showcase brk brk-dark reveal">
              <div className="engagement-head">
                <div>
                  <span className="eyebrow eyebrow-dark">Engagement</span>
                  <h3 className="engagement-title">Two ways to work together.</h3>
                </div>
                <p className="engagement-sub">{COPY.engagementLead}</p>
              </div>

              <div className="formats-grid">
                {ENGAGEMENT_FORMATS.map((fmt) => (
                  <article key={fmt.num} className="format-cell">
                    <div>
                      <div className="format-head">
                        <span className="format-tag">{fmt.tag}</span>
                        <span className="mono format-fit">{fmt.fit}</span>
                      </div>
                      <h4 className="format-title">{fmt.title}</h4>
                      <div className="format-headline">{fmt.headline}</div>
                      <p className="format-desc">{fmt.description}</p>
                      <ul className="format-list">
                        {fmt.highlights.map((h) => (
                          <li key={h}>
                            <span className="format-check" aria-hidden="true">✓</span>
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="format-cta-wrap">
                      <a
                        href={CALENDLY_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-mint"
                      >
                        <span>{fmt.ctaLabel}</span>
                        <span className="btn-arrow" aria-hidden="true">→</span>
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 7. TESTIMONIALS (Deep Dark Band - With Client Avatars) */}
        <section id="testimonials" className="band band-dark">
          <div className="wrap">
            <div className="section-head reveal">
              <div>
                <span className="eyebrow eyebrow-dark">Testimonials</span>
                <h2 className="section-title">{COPY.testimonialsTitle}</h2>
              </div>
              <p className="section-lead">{COPY.testimonialsLead}</p>
            </div>

            <div className="testimonials-featured reveal">
              {featuredQuotes.map((t) => (
                <blockquote key={t.author + t.context} className="quote-card quote-card-featured">
                  <p className="quote-text">“{t.quote}”</p>
                  <footer className="quote-meta">
                    <div className="quote-person">
                      <img
                        src={asset(t.avatar)}
                        alt={t.author}
                        className="quote-avatar"
                        width={42}
                        height={42}
                        loading="lazy"
                      />
                      <div>
                        {t.url ? (
                          <a
                            href={t.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="quote-author"
                          >
                            {t.author}
                          </a>
                        ) : (
                          <div className="quote-author">{t.author}</div>
                        )}
                        <div className="quote-role">{t.role}</div>
                      </div>
                    </div>
                    <span className="mono quote-context">{t.context}</span>
                  </footer>
                </blockquote>
              ))}
            </div>

            <div className="testimonials-grid reveal">
              {secondaryQuotes.map((t) => (
                <blockquote key={t.author + t.context} className="quote-card">
                  <p className="quote-text">“{t.quote}”</p>
                  <footer className="quote-meta">
                    <div className="quote-person">
                      <img
                        src={asset(t.avatar)}
                        alt={t.author}
                        className="quote-avatar"
                        width={38}
                        height={38}
                        loading="lazy"
                      />
                      <div>
                        {t.url ? (
                          <a
                            href={t.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="quote-author"
                          >
                            {t.author}
                          </a>
                        ) : (
                          <div className="quote-author">{t.author}</div>
                        )}
                        <div className="quote-role">{t.role}</div>
                      </div>
                    </div>
                    <span className="mono quote-context">{t.context}</span>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        {/* 8. WRITING & REACH - Dedicated Substack Spotlight (Light Band) */}
        <section id="writing" className="band band-light">
          <div className="wrap">
            <div className="section-head reveal">
              <div>
                <span className="eyebrow">Writing &amp; reach</span>
                <h2 className="section-title">{COPY.writingTitle}</h2>
              </div>
              <p className="section-lead">{COPY.writingLead}</p>
            </div>

            <div className="writing-grid reveal">
              {PUBLICATIONS.map((pub) => (
                <a
                  key={pub.name}
                  href={pub.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="writing-card brk"
                >
                  <div className="writing-visual-wrap">
                    <img
                      src={asset(pub.image)}
                      alt={pub.name}
                      className="writing-visual"
                      loading="lazy"
                    />
                  </div>
                  <div className="writing-body">
                    <div className="writing-meta">
                      <span className="mono writing-subs">{pub.subscribers}</span>
                      <span className="mono writing-cadence">{pub.cadence}</span>
                    </div>
                    <h3 className="writing-name">
                      {pub.name} <span className="writing-arrow" aria-hidden="true">↗</span>
                    </h3>
                    <p className="writing-desc">{pub.description}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 9. EDITORIAL FOUNDER NARRATIVE / ABOUT (Quiet Light Band - No Self-Quote, Zero Em-Dashes) */}
        <section id="about" className="band band-light-alt">
          <div className="wrap">
            <div className="about-grid reveal">
              <div className="about-left">
                <span className="eyebrow">About</span>
                <h2 className="section-title">{COPY.aboutTitle}</h2>

                <div className="about-callout brk">
                  <div className="mono about-callout-label">How I approach work</div>
                  <p>{COPY.approach}</p>
                </div>

                <div className="about-cv-link">
                  <a
                    href="https://www.linkedin.com/in/arthur-fox/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-sm"
                  >
                    <span>Full career history on LinkedIn</span>
                    <span className="btn-arrow" aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>

              <div className="about-story">
                {COPY.story.map((text) => (
                  <p key={text}>
                    <Rich text={text} />
                  </p>
                ))}
              </div>
            </div>

            <div className="social-strip reveal" aria-label="Online profiles and newsletters">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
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

        {/* 10. FAQ - Clean 2-Column Editorial Layout on Desktop (Light Band) */}
        <section id="faq" className="band band-light">
          <div className="wrap">
            <div className="faq-layout reveal">
              <div className="faq-intro">
                <span className="eyebrow">FAQ</span>
                <h2 className="section-title">Common questions.</h2>
                <p className="faq-intro-copy">{COPY.faqLead}</p>
                <a
                  href={CALENDLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm faq-intro-cta"
                >
                  <span>Ask on a 30-min call</span>
                  <span className="btn-arrow" aria-hidden="true">→</span>
                </a>
              </div>

              <div className="faq-list">
                {FAQ_ITEMS.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={item.question} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
                      <button
                        type="button"
                        className="faq-trigger"
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${idx}`}
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                      >
                        <span className="faq-trigger-left">
                          <span className="mono faq-idx">0{idx + 1}</span>
                          <span className="faq-q">{item.question}</span>
                        </span>
                        <span className="faq-plus" aria-hidden="true">
                          {isOpen ? '−' : '+'}
                        </span>
                      </button>
                      <div
                        id={`faq-panel-${idx}`}
                        className="faq-panel"
                        hidden={!isOpen}
                      >
                        <p>{item.answer}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
