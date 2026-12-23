import { useCallback, useEffect, useRef, useState } from 'react';
import type { Highlight } from '../data/experiments';

const SECONDS = 6;

/** Big pictures that slide past by themselves, like the top of an app store. Swipe, use the arrows, or pause it */
export function Highlights({ items }: { items: Highlight[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [at, setAt] = useState(0);
  const [paused, setPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [held, setHeld] = useState(false);

  const go = useCallback((to: number, behavior: ScrollBehavior = 'smooth') => {
    const list = track.current!, card = list.children[(to + list.children.length) % list.children.length] as HTMLElement;
    list.scrollTo({ left: card.offsetLeft - (list.clientWidth - card.clientWidth) / 2, behavior });
  }, []);

  // Which card is nearest the middle
  const onScroll = () => {
    const list = track.current!, middle = list.scrollLeft + list.clientWidth / 2;
    const gaps = [...list.children].map((c) => Math.abs((c as HTMLElement).offsetLeft + (c as HTMLElement).clientWidth / 2 - middle));
    setAt(gaps.indexOf(Math.min(...gaps)));
  };

  useEffect(() => {
    if (paused || held) return;
    const timer = setTimeout(() => { if (!document.hidden) go(at + 1); }, SECONDS * 1000);
    return () => clearTimeout(timer);
  }, [at, paused, held, go]);

  return (
    <section
      className="hl"
      aria-label="Highlights"
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
      onTouchStart={() => setPaused(true)}
    >
      <ul className="hl-track" ref={track} onScroll={onScroll}>
        {items.map((item, i) => (
          <li key={item.url} className={i === at ? 'is-at' : ''}>
            <a href={item.url} className="hl-card" tabIndex={i === at ? 0 : -1} onClick={(e) => { if (i !== at) { e.preventDefault(); go(i); } }}>
              <img src={`${import.meta.env.BASE_URL}${item.image}`} alt="" width={1600} height={782} loading={i < 2 ? 'eager' : 'lazy'} draggable={false} style={{ objectPosition: `${item.focus} 50%` }} />
              <span className="hl-words">
                <span className="hl-kind">{item.kind}</span>
                <strong>{item.name}</strong>
                <span className="hl-line">{item.line}</span>
                <span className="hl-cta">{item.cta}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      <div className="hl-controls">
        <button type="button" aria-label="Previous" onClick={() => go(at - 1)}>←</button>
        <span className="hl-dots">
          {items.map((item, i) => (
            <button key={item.url} type="button" aria-label={item.name} aria-current={i === at} onClick={() => go(i)} />
          ))}
        </span>
        <button type="button" aria-label="Next" onClick={() => go(at + 1)}>→</button>
        <button type="button" className="hl-pause" onClick={() => setPaused((v) => !v)}>{paused ? 'Play' : 'Pause'}</button>
      </div>
    </section>
  );
}
