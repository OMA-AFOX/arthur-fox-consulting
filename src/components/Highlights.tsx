import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { Highlight } from '../data/experiments';

const SECONDS = 6;

/**
 * Big pictures that slide past by themselves, like the top of an app store. Swipe, use the arrows, or pause it.
 * It goes round for ever: the list is drawn three times, and whenever it comes to rest outside the middle copy
 * it hops to the same card in the middle one, which looks identical.
 */
export function Highlights({ items }: { items: Highlight[] }) {
  const n = items.length;
  const track = useRef<HTMLUListElement>(null);
  const place = useRef(n);
  const [at, setAt] = useState(n);
  const [paused, setPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [held, setHeld] = useState(false);

  const go = useCallback((to: number, behavior: ScrollBehavior = 'smooth') => {
    const list = track.current!, card = list.children[to] as HTMLElement | undefined;
    if (card) list.scrollTo({ left: card.offsetLeft - (list.clientWidth - card.clientWidth) / 2, behavior });
  }, []);
  const hop = useCallback(() => {
    const middle = n + (place.current % n);
    if (middle !== place.current) go(middle, 'instant');
  }, [go, n]);
  const move = (by: number) => { hop(); go(n + (place.current % n) + by); };
  const moveTo = (i: number) => {
    const by = (i - (place.current % n) + n) % n;
    move(by > n / 2 ? by - n : by);
  };

  useLayoutEffect(() => {
    const centre = () => go(place.current, 'instant');
    centre();
    window.addEventListener('resize', centre);
    return () => window.removeEventListener('resize', centre);
  }, [go]);

  // Which card is nearest the middle, and hopping back once the sliding stops
  const settle = useRef(0);
  const onScroll = () => {
    const list = track.current!, middle = list.scrollLeft + list.clientWidth / 2;
    const gaps = [...list.children].map((c) => Math.abs((c as HTMLElement).offsetLeft + (c as HTMLElement).clientWidth / 2 - middle));
    place.current = gaps.indexOf(Math.min(...gaps));
    setAt(place.current);
    window.clearTimeout(settle.current);
    settle.current = window.setTimeout(() => { if (Math.min(...gaps) < 3) hop(); }, 140);
  };

  useEffect(() => {
    if (paused || held) return;
    const timer = setInterval(() => { if (!document.hidden) go(place.current + 1); }, SECONDS * 1000);
    return () => clearInterval(timer);
  }, [at % n, paused, held, go]); // eslint-disable-line react-hooks/exhaustive-deps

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
        {[...items, ...items, ...items].map((item, i) => (
          <li key={i} className={i % n === at % n ? 'is-at' : ''} aria-hidden={i < n || i >= 2 * n}>
            <a href={item.url} className="hl-card" tabIndex={i === at ? 0 : -1} onClick={(e) => { if (i !== at) { e.preventDefault(); go(i); } }}>
              <img src={`${import.meta.env.BASE_URL}${item.image}`} alt="" width={1600} height={782} decoding="sync" draggable={false} style={{ objectPosition: `${item.focus} 50%` }} />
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
        <button type="button" aria-label="Previous" onClick={() => move(-1)}>←</button>
        <span className="hl-dots">
          {items.map((item, i) => (
            <button key={item.url} type="button" aria-label={item.name} aria-current={i === at % n} onClick={() => moveTo(i)} />
          ))}
        </span>
        <button type="button" aria-label="Next" onClick={() => move(1)}>→</button>
        <button type="button" className="hl-pause" onClick={() => setPaused((v) => !v)}>{paused ? 'Play' : 'Pause'}</button>
      </div>
    </section>
  );
}
