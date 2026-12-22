/**
 * Menu "blur jump" (change 1): the page glides to a homepage section behind a
 * full-screen blur veil. The blur rises, peaks half-way and clears on arrival.
 * The target section stays sharp the whole way (it sits above the veil), as does the header.
 * Visitors who prefer reduced motion get an instant jump with no blur.
 */
const MAX_BLUR = 14; // px at the middle of the trip
const MAX_TINT = 0.18; // slight darkening at the middle of the trip

let veil: HTMLDivElement | null = null;
let raf = 0;
let running = false;
let lifted: HTMLElement | null = null; // the section kept sharp above the veil

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function getVeil() {
  if (!veil) {
    veil = document.createElement('div');
    veil.className = 'jump-veil';
    veil.setAttribute('aria-hidden', 'true');
    document.body.appendChild(veil);
  }
  return veil;
}

function setVeil(p: number) {
  const v = getVeil();
  v.style.setProperty('--jump-blur', `${(MAX_BLUR * p).toFixed(2)}px`);
  v.style.setProperty('--jump-tint', (MAX_TINT * p).toFixed(3));
}

function stop() {
  if (!running) return;
  running = false;
  cancelAnimationFrame(raf);
  getVeil().classList.remove('is-on');
  setVeil(0);
  lifted?.classList.remove('jump-target');
  lifted = null;
  document.documentElement.style.scrollBehavior = '';
  ['wheel', 'touchstart', 'keydown'].forEach((ev) => window.removeEventListener(ev, stop));
}

export function goToSection(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  stop();
  const header = document.querySelector<HTMLElement>('.top');
  const startY = window.scrollY;
  const endY = Math.max(0, Math.min(
    target.getBoundingClientRect().top + startY - (header?.offsetHeight ?? 0),
    document.documentElement.scrollHeight - window.innerHeight,
  ));
  const dist = Math.abs(endY - startY);
  if (reduced() || dist < 40) {
    window.scrollTo(0, endY);
    return;
  }
  // Longer trips take a little longer, within limits.
  const duration = Math.min(1100, Math.max(550, dist * 0.22));
  let t0: number | null = null;
  running = true;
  lifted = target;
  target.classList.add('jump-target');
  document.documentElement.style.scrollBehavior = 'auto'; // we drive the scroll ourselves
  getVeil().classList.add('is-on');
  // Scrolling or tapping during the trip cancels it.
  ['wheel', 'touchstart', 'keydown'].forEach((ev) => window.addEventListener(ev, stop, { passive: true }));
  const frame = (now: number) => {
    if (!running) return;
    if (t0 === null) t0 = now;
    const t = Math.min(1, (now - t0) / duration);
    window.scrollTo(0, startY + (endY - startY) * ease(t));
    setVeil(Math.sin(Math.PI * t)); // blur rises, peaks mid-way, clears on arrival
    if (t < 1) raf = requestAnimationFrame(frame);
    else stop();
  };
  raf = requestAnimationFrame(frame);
}

/** Opening another page (Blog, Donate…): the new page starts blurred and clears. */
export function clearIn() {
  if (reduced()) return;
  stop();
  const v = getVeil();
  const duration = 450;
  let t0: number | null = null;
  running = true;
  v.classList.add('is-on');
  setVeil(1);
  const frame = (now: number) => {
    if (!running) return;
    if (t0 === null) t0 = now;
    const t = Math.min(1, (now - t0) / duration);
    setVeil(1 - ease(t));
    if (t < 1) raf = requestAnimationFrame(frame);
    else stop();
  };
  raf = requestAnimationFrame(frame);
}
