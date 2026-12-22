import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import type { Shaykh } from '../content/shaykhs';
import { asset } from '../lib/asset';

export default function TeacherCard({ shaykh }: { shaykh: Shaykh }) {
  const { t } = useTranslation();
  return (
    <article className="card">
      <img src={asset(shaykh.image)} alt={shaykh.name} />
      <div>
        <h3>{shaykh.name}</h3>
        <p>{shaykh.bio}</p>
        <Link to={`/teachers/${shaykh.slug}`}>
          {shaykh.section === 'latest' ? t('common.latestTalksLink') : t('common.previousVideosLink')}
        </Link>
      </div>
    </article>
  );
}
