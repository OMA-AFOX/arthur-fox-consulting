import { useLayoutEffect } from 'react';

const KEY = 'experiments-place';

/**
 * Remembers where you were on the page. When you come back from one of the experiments, the card you opened is
 * where you left it. Opening the page any other way starts at the top, as usual.
 */
export function useReturn() {
  useLayoutEffect(() => {
    const here = new URL('.', location.href).href;
    const back = (performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined)?.type === 'back_forward';
    const fromOne = document.referrer.startsWith(here) && document.referrer.split(/[?#]/)[0] !== here;
    let moved = false;
    const stop = () => { moved = true; };
    if (back || (fromOne && !location.hash)) {
      try {
        const { href, top, y } = JSON.parse(sessionStorage.getItem(KEY) ?? 'null');
        const go = () => {
          if (moved) return;
          const card = [...document.querySelectorAll<HTMLAnchorElement>('.exp-group a')].find((a) => a.href === href);
          window.scrollTo({ top: card ? card.getBoundingClientRect().top + scrollY - top : y, behavior: 'instant' });
        };
        go();
        document.fonts?.ready.then(go); // text can change height once the fonts arrive
      } catch { /* nothing remembered */ }
    } else if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
    let clicked: { href: string; top: number } | undefined;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest<HTMLAnchorElement>('.exp-group a');
      clicked = a ? { href: a.href, top: a.getBoundingClientRect().top } : undefined;
    };
    const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify({ ...clicked, y: scrollY })); } catch { /* private window */ } };
    document.addEventListener('click', onClick, true);
    window.addEventListener('pagehide', save);
    for (const kind of ['wheel', 'touchstart', 'keydown', 'mousedown']) window.addEventListener(kind, stop, { passive: true });
    return () => {
      document.removeEventListener('click', onClick, true);
      window.removeEventListener('pagehide', save);
      for (const kind of ['wheel', 'touchstart', 'keydown', 'mousedown']) window.removeEventListener(kind, stop);
    };
  }, []);
}
