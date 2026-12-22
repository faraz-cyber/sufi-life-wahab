/**
 * Smooth slide to a homepage section with a short blur-in (change 1).
 * The section starts slightly blurred and sharpens as it arrives.
 */
export function goToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const header = document.querySelector<HTMLElement>('.top');
  const top = el.getBoundingClientRect().top + window.scrollY - (header?.offsetHeight ?? 0);
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) {
    window.scrollTo({ top, behavior: 'auto' });
    return;
  }
  el.classList.remove('arriving', 'arrived');
  void el.offsetWidth; // restart the effect if clicked twice
  el.classList.add('arriving');
  window.scrollTo({ top, behavior: 'smooth' });
  window.setTimeout(() => {
    el.classList.remove('arriving');
    el.classList.add('arrived');
  }, 450);
}
