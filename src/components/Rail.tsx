import { useRef, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowNext, ArrowPrev } from './Icons';

/** Grid on desktop; swipeable row with arrow buttons on phones (as in the preview). */
export default function Rail({ className, label, itemSelector, children, count }: {
  className: string;
  label: string;
  itemSelector: string;
  children: ReactNode;
  count: number;
}) {
  const { t } = useTranslation();
  const ref = useRef<HTMLDivElement>(null);
  const step = (dir: number) => {
    const el = ref.current;
    const item = el?.querySelector<HTMLElement>(itemSelector);
    if (!el || !item) return;
    const rtl = getComputedStyle(el).direction === 'rtl' ? -1 : 1;
    el.scrollBy({ left: dir * rtl * (item.offsetWidth + 14), behavior: 'smooth' });
  };
  return (
    <>
      <div
        ref={ref}
        className={`grid rail ${className}`}
        tabIndex={0}
        aria-label={label}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
            e.preventDefault();
            step(e.key === 'ArrowRight' ? 1 : -1);
          }
        }}
      >
        {children}
      </div>
      {count > 1 && (
        <div className="rail-nav">
          <button type="button" aria-label={t('common.previous')} onClick={() => step(-1)}><ArrowPrev /></button>
          <button type="button" aria-label={t('common.next')} onClick={() => step(1)}><ArrowNext /></button>
        </div>
      )}
    </>
  );
}
