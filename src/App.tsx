const CALENDLY = 'https://calendly.com/arthur-fox';

export default function App() {
  const headshotUrl = `${import.meta.env.BASE_URL}arthur-headshot.png`;

  return (
    <>
      <header className="nav">
        <div className="wrap nav-inner">
          <a href="#top" className="brand">Arthur Fox</a>
          <nav className="nav-links" aria-label="Primary">
            <a href="#services">Services</a>
            <a href="#work">Work</a>
            <a href="#testimonials">Testimonials</a>
            <a href="#background">Background</a>
          </nav>
          <a href={CALENDLY} target="_blank" rel="noreferrer" className="btn btn-primary">
            Book a call
          </a>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="wrap">
            <div className="hero-grid">
              <div>
                <div className="mono eyebrow">
                  Software Engineering · Internal AI Transformation
                </div>
                <h1>
                  Shipping high-stakes software and practical internal AI systems.
                </h1>
                <p>
                  I’m Arthur Fox — Imperial CS graduate, former Sony PlayStation engineer,
                  Employee #8 at Teya, and co-founder of TokenPage &amp; YieldSeeker. I work
                  directly with founders and leadership teams to build products and transform
                  internal operations with AI.
                </p>
                <div className="actions">
                  <a href={CALENDLY} target="_blank" rel="noreferrer" className="btn btn-primary">
                    Book a discovery call
                  </a>
                  <a href="#work" className="btn btn-secondary">
                    Selected work
                  </a>
                </div>
              </div>
              <div className="portrait">
                <img src={headshotUrl} alt="Arthur Fox" />
              </div>
            </div>

            <div className="ledger">
              <div className="ledger-cell">
                <strong>13+ yrs</strong>
                <span>Shipping production software</span>
              </div>
              <div className="ledger-cell">
                <strong>$470M+</strong>
                <span>Agentic volume at YieldSeeker</span>
              </div>
              <div className="ledger-cell">
                <strong>Employee #8</strong>
                <span>Built Teya’s first tech team (5 → 500+)</span>
              </div>
              <div className="ledger-cell">
                <strong>MEng CS</strong>
                <span>1st Class Honours · Imperial College London</span>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="band-dark">
          <div className="wrap">
            <div className="mono eyebrow">Two Core Practices</div>
            <h2>Hands-on engineering and practical AI adoption.</h2>
            <div className="two-col">
              <div className="dark-cell">
                <div className="mono eyebrow">01 / Software Development Consulting</div>
                <h3>0→1 builds, architecture, and technical unblocking.</h3>
                <p>
                  Product architecture, full-stack &amp; high-stakes systems, technical
                  diligence, and senior execution from specification through launch.
                </p>
              </div>
              <div className="dark-cell">
                <div className="mono eyebrow">02 / Internal AI Transformation</div>
                <h3>Workflows, internal agents, and team enablement.</h3>
                <p>
                  Practical AI workflow audits, custom internal agents and automations across
                  ops, sales, and research, plus guardrails and hands-on team training.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="work" className="band-light">
          <div className="wrap">
            <div className="mono eyebrow">Selected Work &amp; Proof</div>
            <h2>Products and systems shipped in the wild.</h2>
            <div className="light-grid">
              <div className="light-cell">
                <div className="mono eyebrow">AI &amp; Agents</div>
                <h3>YieldSeeker</h3>
                <p>
                  Co-founder &amp; CEO. Autonomous AI agents for onchain yield &amp; borrowing.
                  ETHGlobal AgentKit prize winner, Circle Alliance, Nethermind audited, $470M+
                  agent-led volume.
                </p>
              </div>
              <div className="light-cell">
                <div className="mono eyebrow">Software &amp; Web3</div>
                <h3>Sensay ($SNSY)</h3>
                <p>
                  Cross-chain token infrastructure across Ethereum, Base, and Arbitrum via
                  LayerZero through TokenPage; helped raise $3M+.
                </p>
              </div>
              <div className="light-cell">
                <div className="mono eyebrow">Ventures</div>
                <h3>The Everything Timeline</h3>
                <p>
                  Interactive visual history explorer from Big Bang to AI — Vite + canvas
                  timeline, 3D historical globe, and 50+ country packs.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="testimonials" className="band-dark">
          <div className="wrap">
            <div className="mono eyebrow">Testimonials</div>
            <h2>From founders and teams I’ve shipped with.</h2>
            <div className="two-col">
              <div className="dark-cell">
                <p>
                  “Arthur was meticulous in his planning making sure there was no margin for
                  error and in the end we raised over $3m from the token sale. I’d highly
                  recommend him and his team to anyone else looking to release their own
                  token.”
                </p>
                <div className="mono eyebrow">Dan Thomson · Founder, Sensay</div>
              </div>
              <div className="dark-cell">
                <p>
                  “I love YieldSeeker and I'm excited for the future of it - A Fox is one of
                  the smartest and hardest working people I've met in crypto”
                </p>
                <div className="mono eyebrow">Zeneca · Founder, Zen Academy</div>
              </div>
            </div>
          </div>
        </section>

        <section id="background" className="band-light">
          <div className="wrap">
            <div className="mono eyebrow">Background</div>
            <h2>Imperial CS → PlayStation → Teya → TokenPage → YieldSeeker.</h2>
            <p style={{ color: 'var(--muted-light)', maxWidth: '62ch', lineHeight: 1.6 }}>
              Full career ledger, interactive project filters, custom architectural diagrams,
              and FAQ accordion are scoped in PLAN.md for the post-reset polish pass.
            </p>
          </div>
        </section>
      </main>

      <footer className="band-dark">
        <div className="wrap">
          <div className="mono eyebrow">Let’s Talk</div>
          <h2>Scope a build or an internal AI audit.</h2>
          <div className="actions">
            <a href={CALENDLY} target="_blank" rel="noreferrer" className="btn btn-accent">
              Book a discovery call
            </a>
            <a
              href="mailto:arthur@yieldseeker.xyz"
              className="btn"
              style={{ borderColor: 'var(--border-dark)', color: 'var(--text-dark)' }}
            >
              arthur@yieldseeker.xyz
            </a>
          </div>
          <div className="footer-wordmark" aria-hidden="true">
            ARTHUR FOX
          </div>
        </div>
      </footer>
    </>
  );
}
