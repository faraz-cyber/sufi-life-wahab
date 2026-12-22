import { useTranslation } from 'react-i18next';
import PageHead from '../components/PageHead';
import { SITE } from '../config';

/**
 * Plays the SufiLive YouTube live stream. YouTube's "live_stream" embed shows
 * the current broadcast, or YouTube's own offline/upcoming message.
 */
export default function Live() {
  const { t } = useTranslation();
  const { channelId, channelUrl } = SITE.youtube;
  return (
    <>
      <PageHead title={t('live.title')} sub={t('live.sub')} />
      <section className="wrap" style={{ paddingBottom: 'clamp(48px,7vw,88px)' }}>
        {channelId ? (
          <>
            <div className="player">
              <iframe
                src={`https://www.youtube.com/embed/live_stream?channel=${encodeURIComponent(channelId)}`}
                title="SufiLive"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <p className="sub">{t('live.offline')}</p>
          </>
        ) : (
          <div className="panel">
            <p className="prose" style={{ margin: 0 }}>{t('live.notSet')}</p>
          </div>
        )}
        <div className="live-actions">
          <a className="btn live" href={channelUrl} target="_blank" rel="noreferrer"><span className="dot" aria-hidden="true" />{t('live.openYoutube')}</a>
        </div>
      </section>
    </>
  );
}
