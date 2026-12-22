import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import PageHead from '../components/PageHead';
import TeacherCard from '../components/TeacherCard';
import VideoCard from '../components/VideoCard';
import { SHAYKHS, shaykhBySlug } from '../content/shaykhs';
import { useVideos } from '../lib/videos';
import NotFound from './NotFound';
import { asset } from '../lib/asset';

export function Teachers() {
  const { t } = useTranslation();
  return (
    <>
      <PageHead title={t('teachers.title')} sub={t('teachers.sub')} />
      <section className="wrap" style={{ paddingBottom: 'clamp(48px,7vw,88px)' }}>
        <div className="grid teach">{SHAYKHS.map((s) => <TeacherCard key={s.slug} shaykh={s} />)}</div>
      </section>
    </>
  );
}

export function TeacherPage() {
  const { slug } = useParams();
  const { t } = useTranslation();
  const { videos } = useVideos();
  const shaykh = shaykhBySlug(slug);
  if (!shaykh) return <NotFound />;
  const theirs = videos.filter((v) => v.shaykh === shaykh.slug).slice(0, 12);
  return (
    <>
      <PageHead title={shaykh.name}>
        <Link className="back" to="/teachers">{t('common.backTo', { page: t('teachers.title') })}</Link>
      </PageHead>
      <section className="wrap">
        <div className="panel teacher-hero">
          <img src={asset(shaykh.image)} alt="" />
          <div className="prose"><p>{shaykh.bio}</p></div>
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <div className="head"><h2>{t('teachers.talksBy', { name: shaykh.name })}</h2></div>
          <div className="grid vids">{theirs.map((v) => <VideoCard key={v.id} video={v} showShaykh={false} />)}</div>
          <Link className="more" to={`/videos?shaykh=${shaykh.slug}`}>{t('common.allTalksLink')}</Link>
        </div>
      </section>
    </>
  );
}
