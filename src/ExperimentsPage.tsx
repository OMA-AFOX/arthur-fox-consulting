import { Footer } from './components/Footer';
import { Nav } from './components/Nav';
import { Highlights } from './components/Highlights';
import { ProjectCard } from './components/ProjectCard';
import { APPS, GAMES, HIGHLIGHTS, MUSIC, VIDEO } from './data/experiments';
import { useReveal } from './useReveal';

const home = import.meta.env.BASE_URL;
const GROUPS = [
  { title: 'Apps', items: APPS },
  { title: 'Games', items: GAMES },
  { title: 'Music', items: MUSIC },
  { title: 'Video', items: VIDEO },
];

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
          <div className="wrap exp-head">
            <div>
              <h1 className="exp-title">Experiments</h1>
              <p className="exp-lead">Apps, games, music and video I make in my own time, to try out ideas.</p>
            </div>
            <nav className="exp-jump" aria-label="Kinds of experiment">
              {GROUPS.map(({ title }) => (
                <a key={title} href={`#${title.toLowerCase()}`}>{title}</a>
              ))}
            </nav>
          </div>

          <Highlights items={HIGHLIGHTS} />

          <div className="wrap">
            {GROUPS.map(({ title, items }) => (
              <section key={title} id={title.toLowerCase()} className="exp-group">
                <h2>{title}</h2>
                <div className="secondary-grid">
                  {items.map((item) => (
                    <ProjectCard key={item.name} item={item} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        </section>
      </main>

      <Footer home={home} />
    </div>
  );
}
