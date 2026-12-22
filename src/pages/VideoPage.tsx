import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import VideoCard from '../components/VideoCard';
import { embedUrl, formatDate, thumbUrl, useVideos } from '../lib/videos';
import { useTitle } from '../lib/useTitle';
import { shaykhBySlug } from '../content/shaykhs';
import NotFound from './NotFound';

export default function VideoPage() {
  const { id } = useParams();
  const { t, i18n } = useTranslation();
  const { videos, loading, error } = useVideos();
  const video = videos.find((v) => v.id === id);
  useTitle(video?.title ?? t('videos.title'));

  if (loading) return <p className="wrap state">{t('common.loading')}</p>;
  if (error) return <p className="wrap state">{t('common.loadError')}</p>;
  if (!video) return <NotFound />;

  const shaykh = shaykhBySlug(video.shaykh);
  const related = videos.filter((v) => v.id !== video.id && v.shaykh === video.shaykh).slice(0, 6);

  return (
    <>
      <section className="wrap page-head">
        <Link className="back" to="/videos">{t('common.backTo', { page: t('videos.title') })}</Link>
        <div className="player">
          {video.sample ? (
            <>
              <img src={thumbUrl(video)} alt="" />
              <p className="notice">{t('videos.sample')}</p>
            </>
          ) : (
            <iframe
              src={embedUrl(video)}
              title={video.title}
              loading="lazy"
              allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          )}
        </div>
        <h1 className="video-title">{video.title}</h1>
        <p className="video-meta">
          {shaykh && <Link to={`/teachers/${shaykh.slug}`}>{shaykh.name}</Link>}
          {video.date && <span>{formatDate(video.date, i18n.language)}</span>}
          {video.youtubeId && (
            <a href={`https://www.youtube.com/watch?v=${video.youtubeId}`} target="_blank" rel="noreferrer">{t('videos.watchOnYoutube')}</a>
          )}
        </p>
        {(video.series || video.topics?.length) && (
          <div className="tags">
            {video.series && <Link to={`/videos?series=${encodeURIComponent(video.series)}`}>{video.series}</Link>}
            {video.topics?.map((x) => <Link key={x} to={`/videos?topic=${encodeURIComponent(x)}`}>{x}</Link>)}
          </div>
        )}
      </section>
      {related.length > 0 && (
        <section className="band">
          <div className="wrap">
            <div className="head"><h2>{t('videos.related')}</h2></div>
            <div className="grid vids">{related.map((v) => <VideoCard key={v.id} video={v} />)}</div>
            {shaykh && <Link className="more" to={`/videos?shaykh=${shaykh.slug}`}>{t('common.allTalksLink')}</Link>}
          </div>
        </section>
      )}
    </>
  );
}
