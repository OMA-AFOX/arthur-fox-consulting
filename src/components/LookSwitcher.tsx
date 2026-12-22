import { useEffect, useState } from 'react';

export const LOOKS = [
  { id: 'current', label: 'Current' },
  { id: 'obsidian', label: 'Obsidian' },
  { id: 'editorial', label: 'Editorial' },
  { id: 'bento', label: 'Bento' },
] as const;

export type LookId = (typeof LOOKS)[number]['id'];

const STORAGE_KEY = 'arthur-fox-look';

const isLook = (value: unknown): value is LookId =>
  typeof value === 'string' && LOOKS.some((l) => l.id === value);

function readInitialLook(): LookId {
  try {
    const fromUrl = new URLSearchParams(window.location.search).get('look');
    if (isLook(fromUrl)) return fromUrl;
  } catch {
    /* ignore */
  }
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (isLook(stored)) return stored;
  } catch {
    /* ignore */
  }
  return 'current';
}

function applyLook(look: LookId) {
  document.documentElement.setAttribute('data-look', look);
}

function syncUrl(look: LookId) {
  try {
    const url = new URL(window.location.href);
    if (look === 'current') url.searchParams.delete('look');
    else url.searchParams.set('look', look);
    window.history.replaceState(window.history.state, '', url.pathname + url.search + url.hash);
  } catch {
    /* ignore */
  }
}

export function LookSwitcher() {
  const [look, setLook] = useState<LookId>(readInitialLook);

  useEffect(() => {
    applyLook(look);
    // A shared ?look= link becomes this browser's remembered choice.
    try {
      const fromUrl = new URLSearchParams(window.location.search).get('look');
      if (isLook(fromUrl)) window.localStorage.setItem(STORAGE_KEY, fromUrl);
    } catch {
      /* ignore */
    }
  }, [look]);

  const choose = (next: LookId) => {
    setLook(next);
    applyLook(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* ignore */
    }
    syncUrl(next);
  };

  return (
    <div className="look-switcher" role="region" aria-label="Design look switcher">
      <div className="wrap look-switcher-inner">
        <span className="look-switcher-label mono">Design look</span>
        <div className="look-switcher-options" role="group" aria-label="Choose a design look">
          {LOOKS.map((option, idx) => (
            <button
              key={option.id}
              type="button"
              className={`look-btn ${look === option.id ? 'is-active' : ''}`}
              aria-pressed={look === option.id}
              data-look-option={option.id}
              onClick={() => choose(option.id)}
            >
              <span className="look-btn-num">{idx + 1}</span>
              <span className="look-btn-sep" aria-hidden="true">·</span>
              <span>{option.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default LookSwitcher;
