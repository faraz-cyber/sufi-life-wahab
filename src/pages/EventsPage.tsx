import { useTranslation } from 'react-i18next';
import PageHead from '../components/PageHead';
import EventList from '../components/Events';
import { EVENTS } from '../content/events';

export default function EventsPage() {
  const { t } = useTranslation();
  return (
    <>
      <PageHead title={t('events.title')} sub={t('events.sub')} />
      <section className="wrap" style={{ paddingBottom: 'clamp(48px,7vw,88px)' }}>
        <EventList events={EVENTS} rail={false} />
      </section>
    </>
  );
}
