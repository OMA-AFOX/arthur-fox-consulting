import { useEffect, useState } from 'react';
import { Nav } from './components/Nav';
import { LookSwitcher } from './components/LookSwitcher';
import { AiInPractice } from './components/AiInPractice';
import {
  CALENDLY_URL,
  CONTACT_EMAIL,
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
  type WorkCategory,
} from './data/content';

const CATEGORIES: WorkCategory[] = ['All', 'AI & Agents', 'Software & Web3', 'Ventures'];

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

export function App() {
  const [activeCategory, setActiveCategory] = useState<WorkCategory>('All');
  const [showAllWork, setShowAllWork] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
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
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' },
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const flagshipIn = (cat: WorkCategory) =>
    FLAGSHIP_PROJECTS.filter(
      (p) => cat === 'All' || p.category === cat || p.alsoIn?.some((c) => c === cat),
    );

  const filteredFlagship = flagshipIn(activeCategory);

  const filteredSecondary =
    activeCategory === 'All'
      ? LEDGER_PROJECTS
      : LEDGER_PROJECTS.filter((p) => p.category === activeCategory);

  const featuredQuotes = TESTIMONIALS.filter((t) => t.featured);
  const secondaryQuotes = TESTIMONIALS.filter((t) => !t.featured);

  return (
    <div id="top">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <LookSwitcher />

      <Nav />

      <main id="main-content">
        {/* 1. HERO - Light Architectural Grid */}
        <section className="hero">
          <div className="wrap">
            <div className="hero-grid">
              <div className="hero-copy">
                <h1 className="hero-title">
                  Fractional CTO & practical internal AI transformation.
                </h1>
                <p className="hero-sub">
                  I’m Arthur Fox, a software engineer and multi-time startup CEO behind YieldSeeker,
                  TokenPage, and Teya’s first engineering team. Having run product, sales, and
                  marketing in my own businesses, I help founders ship hard software and build
                  internal AI workflows around real commercial bottlenecks.
                </p>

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

                <p className="hero-note">
                  Direct founder-to-founder engagements · Scoped on a first call
                </p>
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
                    <span className="mono">Arthur Fox · Remote · Global</span>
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
                <h2 className="section-title">Two practices, one hands-on builder.</h2>
              </div>
              <p className="section-lead">
                Whether you need a new product built from scratch or want your team getting real
                day-to-day value out of AI, I work directly alongside you to get it built and
                running.
              </p>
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
                <h2 className="section-title">
                  Real products shipped across AI, fintech, games, and Web3.
                </h2>
              </div>
              <p className="section-lead">
                Over a decade of live launches, from PlayStation launch titles and Teya’s early
                fintech scaling to autonomous financial agents moving $470M+ onchain.
              </p>
            </div>

            <div className="filter-bar reveal">
              <div className="filter-tabs" role="tablist" aria-label="Filter projects by category">
                {CATEGORIES.map((cat) => {
                  const count =
                    cat === 'All'
                      ? FLAGSHIP_PROJECTS.length + LEDGER_PROJECTS.length
                      : flagshipIn(cat).length +
                        LEDGER_PROJECTS.filter((p) => p.category === cat).length;

                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={activeCategory === cat}
                      className={`filter-tab ${activeCategory === cat ? 'is-active' : ''}`}
                      onClick={() => setActiveCategory(cat)}
                    >
                      <span>{cat}</span>
                      <span className="filter-count">{count}</span>
                    </button>
                  );
                })}
              </div>
              <span className="mono filter-summary">
                Showing {filteredFlagship.length} flagship
                {filteredSecondary.length > 0 && ` · ${filteredSecondary.length} additional`}
              </span>
            </div>

            {/* Flagship Case Studies */}
            <div className="work-grid reveal">
              {filteredFlagship.map((project) => (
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
            {filteredSecondary.length > 0 && (
            <div className="ledger-block is-visible">
              <div className="ledger-head">
                <div>
                  <span className="eyebrow">More shipped work</span>
                  <h3 className="ledger-title">Client launches, tools &amp; ventures</h3>
                </div>
                <span className="mono ledger-count">
                  {filteredSecondary.length} {filteredSecondary.length === 1 ? 'project' : 'projects'}
                </span>
              </div>

              <div className={`secondary-grid ${showAllWork ? '' : 'is-collapsed'}`}>
                {filteredSecondary.map((item) => {
                  const content = (
                    <>
                      <div className="sec-thumb-wrap">
                        <img
                          src={asset(item.image)}
                          alt={item.name}
                          className="sec-thumb"
                          loading="lazy"
                        />
                        <span className="sec-sheen" aria-hidden="true" />
                      </div>
                      <div className="sec-info">
                        <div className="sec-top">
                          <span className="sec-name">
                            {item.name}
                            {item.url ? <span className="sec-arrow">{'\u00a0'}↗</span> : null}
                          </span>
                        </div>
                        <p className="sec-desc">{item.description}</p>
                        <div className="mono sec-outcome">{item.outcome}</div>
                      </div>
                    </>
                  );

                  return item.url ? (
                    <a
                      key={item.name}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sec-card sec-card-link"
                    >
                      {content}
                    </a>
                  ) : (
                    <div key={item.name} className="sec-card">
                      {content}
                    </div>
                  );
                })}
              </div>

              {/* Phones only: the first six show until this is pressed */}
              {filteredSecondary.length > 6 && !showAllWork && (
                <button
                  type="button"
                  className="btn btn-secondary show-all-work"
                  onClick={() => setShowAllWork(true)}
                >
                  Show all {filteredSecondary.length} projects
                </button>
              )}
            </div>
            )}
          </div>
        </section>

        {/* 6. HOW I WORK + STANDOUT ENGAGEMENT FORMATS (TokenPage-inspired Focal Conversion Block) */}
        <section id="engagement" className="band band-light-alt">
          <div className="wrap">
            <div className="section-head reveal">
              <div>
                <span className="eyebrow">How I work</span>
                <h2 className="section-title">Direct, fast, and easy to work with.</h2>
              </div>
              <p className="section-lead">
                No layers of account managers and no vague roadmaps. Clear scope up front, weekly
                working builds, and clean handover so your team owns what we ship.
              </p>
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
                <p className="engagement-sub">
                  Every engagement is scoped directly with you on a first call.
                </p>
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
                <h2 className="section-title">From founders and teams I’ve built with.</h2>
              </div>
              <p className="section-lead">
                Feedback from clients and partners across YieldSeeker and TokenPage, from
                multi-million token launches to weekend MVPs and smart-contract audit reviews.
              </p>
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
                <h2 className="section-title">~40,000 readers across two newsletters.</h2>
              </div>
              <p className="section-lead">
                I write regularly to explain complex technical and financial ideas clearly. Good
                technical leadership is as much about clear communication as it is about code.
              </p>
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
                <h2 className="section-title">
                  An engineer’s depth, with a founder’s view of the whole business.
                </h2>

                <div className="about-callout brk">
                  <div className="mono about-callout-label">How I approach work</div>
                  <p>
                    Most technical consultants understand the code or understand the commercial
                    pressure, rarely both. Having built engineering teams from scratch and run
                    product, sales, and marketing as a CEO myself, I focus on shipping what actually
                    moves the business forward.
                  </p>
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
                <p>
                  I studied Computing at <strong>Imperial College London</strong> (Masters in
                  Computer Science, First Class Honours) and started my career at{' '}
                  <strong>Sony PlayStation’s London Studio</strong>. I worked on{' '}
                  <em>Wonderbook: Book of Spells</em> and then spent three years helping take{' '}
                  <em>PlayStation VR Worlds</em> from early prototypes to a global launch title.
                  Working on real-time console games taught me to care deeply about reliability,
                  performance, and finishing what you start.
                </p>
                <p>
                  From Sony I moved into startups. I co-founded the 360° VR video platform VReel,
                  built coinnodes.io during the 2018 crypto cycle, and joined <strong>Teya</strong>{' '}
                  as Employee #8 to build its first engineering team as the payments company grew into
                  a multi-billion dollar business.
                </p>
                <p>
                  In 2021 I co-founded <strong>TokenPage</strong>, building web apps, smart
                  contracts, and MVPs for teams including Sensay, Zen Academy, Cameo, Frontdoor, and
                  SwapShop. Today I also run <strong>YieldSeeker</strong> as co-founder and CEO,
                  where our autonomous AI agents have processed over $470M in onchain volume across
                  280,000+ transactions.
                </p>
                <p>
                  Running my own companies has meant spending just as much time on the commercial
                  side: talking to customers, running sales and marketing, and dealing with messy
                  day-to-day operations. That mix is what I bring into every Fractional CTO and AI
                  engagement: straight talk, practical systems, and software built to hold up.
                </p>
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
                <p className="faq-intro-copy">
                  Straight answers on how engagements work, who you work with, and how we get
                  started.
                </p>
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

      {/* 11. CLOSING CTA & FOOTER (Deep Dark Band) */}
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
                  <li><a href="#services">Services</a></li>
                  <li><a href="#ai-in-practice">AI in Practice</a></li>
                  <li><a href="#work">Selected Work</a></li>
                  <li><a href="#testimonials">Testimonials</a></li>
                  <li><a href="#writing">Writing</a></li>
                  <li><a href="#about">About</a></li>
                  <li><a href="#faq">FAQ</a></li>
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
    </div>
  );
}

export default App;
