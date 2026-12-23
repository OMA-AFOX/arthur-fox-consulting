// Shows two versions of the main page, keeping both at the same place as you scroll.
const frames = [...document.querySelectorAll('iframe')];
const select = document.querySelector('select')!;
const buttons = [...document.querySelectorAll<HTMLButtonElement>('[data-to]')];
const IDS = ['top', 'services', 'ai-in-practice', 'work', 'engagement', 'testimonials', 'writing', 'about', 'faq', 'end'];
let place = { id: 'top', part: 0 };
let leader: HTMLIFrameElement | null = null;

const stops = (frame: HTMLIFrameElement) => {
  const doc = frame.contentDocument!, y = frame.contentWindow!.scrollY, nav = 72;
  return IDS.map((id) => (id === 'top' ? 0 : (id === 'end' ? doc.querySelector('.footer-band') : doc.getElementById(id))!.getBoundingClientRect().top + y - nav)).concat(doc.documentElement.scrollHeight);
};
function go(frame: HTMLIFrameElement) {
  if (!frame.contentDocument?.querySelector('.footer-band')) return;
  const at = stops(frame), i = IDS.indexOf(place.id);
  frame.contentWindow!.scrollTo({ top: at[i] + (at[i + 1] - at[i]) * place.part, behavior: 'instant' });
}
function show(view: string) {
  document.body.dataset.view = view;
  for (const b of buttons) b.setAttribute('aria-pressed', String(b.dataset.to === view));
  leader = null;
  requestAnimationFrame(() => frames.forEach(go));
}

for (const frame of frames) {
  const ready = () => {
    const doc = frame.contentDocument!, win = frame.contentWindow!;
    if (!doc.querySelector('.footer-band')) return void setTimeout(ready, 60);
    const words = doc.querySelector('#top')!.textContent!.trim().split(/\s+/).length;
    frame.parentElement!.querySelector('span')!.textContent = `· ${words.toLocaleString('en-GB')} words`;
    for (const type of ['wheel', 'touchstart', 'pointerdown', 'keydown']) doc.addEventListener(type, () => (leader = frame), { passive: true });
    win.addEventListener('scroll', () => {
      if (leader !== frame) return;
      const at = stops(frame), y = win.scrollY, i = Math.max(0, at.slice(0, IDS.length).filter((top) => top <= y + 1).length - 1);
      place = { id: IDS[i], part: Math.min(1, Math.max(0, (y - at[i]) / (at[i + 1] - at[i]))) };
      select.value = place.id;
      for (const other of frames) if (other !== frame) go(other);
    }, { passive: true });
    go(frame);
  };
  if (frame.contentDocument?.readyState === 'complete') ready();
  frame.addEventListener('load', ready);
}
select.addEventListener('change', () => { place = { id: select.value, part: 0 }; leader = null; frames.forEach(go); });
for (const b of buttons) b.addEventListener('click', () => show(b.dataset.to!));
show(innerWidth > 760 ? 'both' : 'new');
