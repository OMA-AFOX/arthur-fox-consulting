import { SCORES_URL } from './data/scores';

/**
 * Counts visits and a few clicks without cookies or anything that identifies the visitor.
 * One visit per tab. The numbers are at SCORES_URL/stats.
 */
const send = (what: Record<string, string>) => {
  if (SCORES_URL && window.top === window && location.hostname.endsWith('afox.im')) navigator.sendBeacon(`${SCORES_URL}/count`, JSON.stringify(what));
};

export function countVisit(page: 'home' | 'experiments') {
  let seen = false;
  try {
    seen = Boolean(sessionStorage.getItem(`seen-${page}`));
    sessionStorage.setItem(`seen-${page}`, '1');
  } catch {
    // private mode
  }
  if (!seen) {
    const from = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, '') : '';
    send({ page, ...(from && !from.endsWith('afox.im') ? { from } : {}) });
  }

  document.addEventListener('click', (e) => {
    const link = (e.target as Element).closest?.('a');
    if (!link) return;
    const experiment = /\/experiments\/([a-z/-]+)\/$/.exec(link.pathname)?.[1];
    if (link.hostname === 'calendly.com') send({ event: 'book-a-call' });
    else if (link.protocol === 'mailto:') send({ event: 'email' });
    else if (experiment) send({ event: `open:${experiment}` });
  });
}
