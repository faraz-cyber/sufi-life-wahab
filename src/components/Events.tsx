import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { SiteEvent } from '../content/events';
import Rail from './Rail';
import { asset } from '../lib/asset';

function EventCard({ event, onOpen }: { event: SiteEvent; onOpen: () => void }) {
  const { t } = useTranslation();
  return (
    <article className="ev">
      <button type="button" className="poster" aria-label={t('common.viewPoster', { title: event.title })} onClick={onOpen}>
        <img src={asset(event.image)} alt="" loading="lazy" />
      </button>
      <p className="when">{event.when}</p>
      <h3>{event.title}</h3>
      <p className="where">{event.where}</p>
    </article>
  );
}

/** Event posters with a full-size lightbox. `rail` = swipe row on phones. */
export default function EventList({ events, rail = true }: { events: SiteEvent[]; rail?: boolean }) {
  const { t } = useTranslation();
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<SiteEvent | null>(null);
  const show = (e: SiteEvent) => {
    setOpen(e);
    try {
      dialog.current?.showModal();
    } catch {
      dialog.current?.setAttribute('open', '');
    }
  };
  const cards = events.map((e) => <EventCard key={e.title} event={e} onOpen={() => show(e)} />);
  return (
    <>
      {rail ? (
        <Rail className="evs" label={t('nav.events')} itemSelector=".ev" count={events.length}>{cards}</Rail>
      ) : (
        <div className="grid evs">{cards}</div>
      )}
      <dialog
        ref={dialog}
        className="lb"
        aria-label={open ? t('common.posterOf', { title: open.title }) : undefined}
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        onClose={() => setOpen(null)}
      >
        {open && <img src={asset(open.image)} alt={t('common.posterOf', { title: open.title })} />}
        <button type="button" className="lb-close" onClick={() => dialog.current?.close()}>{t('common.close')}</button>
      </dialog>
    </>
  );
}
