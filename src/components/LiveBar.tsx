import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useLive } from '../lib/live';

/** Scrolling announcement bar above the header, shown only while SufiLive is live (change 7). */
export default function LiveBar() {
  const { t } = useTranslation();
  const { live, title } = useLive();
  if (!live) return null;
  const item = (
    <span className="lb-item">
      <span className="dot" aria-hidden="true" />
      <b>{t('live.now')}</b>
      {title && <span>{title}</span>}
      <span className="lb-cta">{t('live.watchNow')} →</span>
    </span>
  );
  const group = <>{item}{item}{item}{item}</>;
  return (
    <Link to="/live" className="livebar" aria-label={`${t('live.now')}: ${title || ''} ${t('live.watchNow')}`}>
      <span className="lb-track" aria-hidden="true">
        <span className="lb-group">{group}</span>
        <span className="lb-group">{group}</span>
      </span>
    </Link>
  );
}
