import { Footer } from './components/Footer';
import { Nav } from './components/Nav';
import { Highlights } from './components/Highlights';
import { ProjectCard } from './components/ProjectCard';
import { CASUAL_GAMES, CORE_GAMES, EVERYDAY_APPS, EXPLORE_APPS, HIGHLIGHTS, MONEY_APPS, MUSIC, VIDEO } from './data/experiments';
import { useReturn } from './useReturn';
import { useReveal } from './useReveal';

const home = import.meta.env.BASE_URL;
const GROUPS = [
  // Core or casual goes by how complex a thing is, not its subject: Overlap and Worth Automating? are for work, but simple, so they're casual
  { title: 'Apps', parts: [{ name: 'Core apps', items: [...MONEY_APPS, ...EXPLORE_APPS] }, { name: 'Casual apps', items: EVERYDAY_APPS }] },
  { title: 'Games', parts: [{ name: 'Core games', items: CORE_GAMES }, { name: 'Casual games', items: CASUAL_GAMES }] },
  { title: 'Music', parts: [{ items: MUSIC }] },
  { title: 'Video', parts: [{ items: VIDEO }] },
];

export function ExperimentsPage() {
  useReveal();
  useReturn();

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
            {GROUPS.map(({ title, parts }) => (
              <section key={title} id={title.toLowerCase()} className="exp-group">
                <h2>{title}</h2>
                {parts.map(({ name, items }: { name?: string; items: typeof MUSIC }) => (
                  <div key={name ?? title} className="exp-part">
                    {name && <h3>{name}</h3>}
                    <div className="secondary-grid">
                      {items.map((item) => (
                        <ProjectCard key={item.name} item={item} />
                      ))}
                    </div>
                  </div>
                ))}
              </section>
            ))}
          </div>
        </section>
      </main>

      <Footer home={home} />
    </div>
  );
}
