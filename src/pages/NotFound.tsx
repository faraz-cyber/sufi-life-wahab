import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import PageHead from '../components/PageHead';

export default function NotFound() {
  const { t } = useTranslation();
  return (
    <>
      <PageHead title={t('notFound.title')} sub={t('notFound.sub')} />
      <section className="wrap" style={{ paddingBottom: 'clamp(48px,7vw,88px)' }}>
        <Link className="btn primary" to="/">{t('notFound.home')}</Link>
      </section>
    </>
  );
}
