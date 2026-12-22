import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Play } from './Icons';
import { formatDate, thumbUrl, type Video } from '../lib/videos';
import { shaykhBySlug } from '../content/shaykhs';

export default function VideoCard({ video, showShaykh = true }: { video: Video; showShaykh?: boolean }) {
  const { i18n } = useTranslation();
  const who = showShaykh ? shaykhBySlug(video.shaykh)?.name : undefined;
  const date = formatDate(video.date, i18n.language);
  return (
    <Link className="vid" to={`/videos/${video.id}`}>
      <div className="thumb">
        <img src={thumbUrl(video)} alt="" loading="lazy" />
        <span className="play"><Play /></span>
      </div>
      <h3>{video.title}</h3>
      <p>{[who, date].filter(Boolean).join(' · ')}</p>
    </Link>
  );
}

export function FeaturedVideo({ video }: { video: Video }) {
  const { t, i18n } = useTranslation();
  const who = shaykhBySlug(video.shaykh)?.name;
  const to = `/videos/${video.id}`;
  return (
    <div className="feat vid">
      <Link to={to} className="thumb" aria-label={t('common.play', { title: video.title })}>
        <img src={thumbUrl(video)} alt="" />
        <span className="play"><Play size={24} /></span>
      </Link>
      <div>
        <h3>{video.title}</h3>
        <p>{[who, formatDate(video.date, i18n.language)].filter(Boolean).join(' · ')}</p>
        <Link className="btn primary" to={to}>{t('home.watchNow')}</Link>
      </div>
    </div>
  );
}
