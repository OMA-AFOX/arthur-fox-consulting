import { Footer } from './components/Footer';
import { Nav } from './components/Nav';
import { ProjectCard } from './components/ProjectCard';
import { EXPERIMENTS, HAS_PLACEHOLDERS } from './data/experiments';
import { useReveal } from './useReveal';

const home = import.meta.env.BASE_URL;

export function ExperimentsPage() {
  useReveal();

  return (
    <div id="top">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Nav home={home} />

      <main id="main-content">
        <section className="band band-light exp-page">
          <div className="wrap">
            <a href={`${home}#work`} className="exp-back">
              ← Back to selected work
            </a>
            <div className="section-head">
              <div>
                <span className="eyebrow">Experiments</span>
                <h1 className="exp-title">Things I build for myself.</h1>
              </div>
              <p className="section-lead">
                No client and no brief. Side projects, tools, and ideas I wanted to try out, some
                useful and some just for fun.
              </p>
            </div>

            {HAS_PLACEHOLDERS && (
              <p className="exp-note">This page is being filled in. The cards below are placeholders.</p>
            )}

            <div className="secondary-grid">
              {EXPERIMENTS.map((item) => (
                <ProjectCard key={item.name} item={item} />
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer home={home} />
    </div>
  );
}
