type P = { size?: number };
const s = { fill: 'none', stroke: 'currentColor', strokeLinecap: 'round' as const };

export const Chevron = ({ size = 16 }: P) => (
  <svg viewBox="0 0 24 24" width={size} height={size} {...s} strokeWidth="2.2" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
);
export const ArrowPrev = ({ size = 20 }: P) => (
  <svg viewBox="0 0 24 24" width={size} height={size} {...s} strokeWidth="2" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg>
);
export const ArrowNext = ({ size = 20 }: P) => (
  <svg viewBox="0 0 24 24" width={size} height={size} {...s} strokeWidth="2" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
);
export const ArrowRight = ({ size = 16 }: P) => (
  <svg className="arrow" viewBox="0 0 24 24" width={size} height={size} {...s} strokeWidth="2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
export const Menu = ({ size = 22 }: P) => (
  <svg viewBox="0 0 24 24" width={size} height={size} {...s} strokeWidth="2" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
);
export const Close = ({ size = 22 }: P) => (
  <svg viewBox="0 0 24 24" width={size} height={size} {...s} strokeWidth="2" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
);
export const Play = ({ size = 20 }: P) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true"><path d="M8 5 L19 12 L8 19 Z" fill="#fff" /></svg>
);
