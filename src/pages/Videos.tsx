import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import PageHead from '../components/PageHead';
import VideoCard from '../components/VideoCard';
import { normalise, useVideos, yearOf, type Video } from '../lib/videos';
import { SHAYKHS } from '../content/shaykhs';
import { SITE } from '../config';

const uniq = (xs: (string | undefined)[]) =>
  [...new Set(xs.filter((x): x is string => !!x))].sort((a, b) => a.localeCompare(b));

export default function Videos() {
  const { t } = useTranslation();
  const { videos, loading, error } = useVideos();
  const [params, setParams] = useSearchParams();
  const q = params.get('q') ?? '';
  const shaykh = params.get('shaykh') ?? '';
  const section = params.get('section') ?? '';
  const topic = params.get('topic') ?? '';
  const series = params.get('series') ?? '';
  const year = params.get('year') ?? '';
  const sort = params.get('sort') === 'oldest' ? 'oldest' : 'newest';
  const [shown, setShown] = useState<number>(SITE.pageSize);
  const [text, setText] = useState(q);

  useEffect(() => {
    setText(q);
  }, [q]);
  useEffect(() => {
    setShown(SITE.pageSize);
  }, [q, shaykh, section, topic, series, year, sort]);

  // Update the address bar a moment after typing stops, so results are shareable links.
  useEffect(() => {
    const id = setTimeout(() => {
      if (text !== q) set('q', text);
    }, 250);
    return () => clearTimeout(id);
  }, [text]);

  function set(key: string, value: string) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    if (key === 'shaykh') next.delete('section');
    setParams(next, { replace: true });
  }

  const topics = useMemo(() => uniq(videos.flatMap((v) => v.topics ?? [])), [videos]);
  const seriesList = useMemo(() => uniq(videos.map((v) => v.series)), [videos]);
  const years = useMemo(() => uniq(videos.map(yearOf)).reverse(), [videos]);

  const results = useMemo(() => {
    const words = normalise(q).split(/\s+/).filter(Boolean);
    const sectionShaykhs = section ? SHAYKHS.filter((s) => s.section === section).map((s) => s.slug) : null;
    const match = (v: Video) => {
      if (shaykh && v.shaykh !== shaykh) return false;
      if (sectionShaykhs && !sectionShaykhs.includes(v.shaykh ?? '')) return false;
      if (topic && !v.topics?.includes(topic)) return false;
      if (series && v.series !== series) return false;
      if (year && yearOf(v) !== year) return false;
      if (words.length) {
        const hay = normalise([v.title, v.series, ...(v.topics ?? []), v.date].join(' '));
        if (!words.every((w) => hay.includes(w))) return false;
      }
      return true;
    };
    const list = videos.filter(match);
    return sort === 'oldest' ? [...list].reverse() : list;
  }, [videos, q, shaykh, section, topic, series, year, sort]);

  const filtered = !!(q || shaykh || section || topic || series || year);

  return (
    <>
      <PageHead title={t('videos.title')} sub={t('videos.sub')} />
      <section className="wrap" style={{ paddingBottom: 'clamp(48px,7vw,88px)' }}>
        <form className="filters" role="search" onSubmit={(e) => { e.preventDefault(); set('q', text); }}>
          <label className="field q">
            <span>{t('videos.search')}</span>
            <input type="search" value={text} placeholder={t('videos.searchPlaceholder')} onChange={(e) => setText(e.target.value)} />
          </label>
          <label className="field">
            <span>{t('videos.shaykh')}</span>
            <select value={shaykh} onChange={(e) => set('shaykh', e.target.value)}>
              <option value="">{t('videos.anyShaykh')}</option>
              {SHAYKHS.map((s) => <option key={s.slug} value={s.slug}>{s.name}</option>)}
            </select>
          </label>
          {topics.length > 0 && (
            <label className="field">
              <span>{t('videos.topic')}</span>
              <select value={topic} onChange={(e) => set('topic', e.target.value)}>
                <option value="">{t('videos.anyTopic')}</option>
                {topics.map((x) => <option key={x} value={x}>{x}</option>)}
              </select>
            </label>
          )}
          {seriesList.length > 0 && (
            <label className="field">
              <span>{t('videos.series')}</span>
              <select value={series} onChange={(e) => set('series', e.target.value)}>
                <option value="">{t('videos.anySeries')}</option>
                {seriesList.map((x) => <option key={x} value={x}>{x}</option>)}
              </select>
            </label>
          )}
          <label className="field">
            <span>{t('videos.year')}</span>
            <select value={year} onChange={(e) => set('year', e.target.value)}>
              <option value="">{t('videos.anyYear')}</option>
              {years.map((y) => <option key={y} value={y}>{y}</option>)}
            </select>
          </label>
          <label className="field">
            <span>{t('videos.sort')}</span>
            <select value={sort} onChange={(e) => set('sort', e.target.value === 'oldest' ? 'oldest' : '')}>
              <option value="newest">{t('videos.newest')}</option>
              <option value="oldest">{t('videos.oldest')}</option>
            </select>
          </label>
        </form>

        {loading ? (
          <p className="state">{t('common.loading')}</p>
        ) : error ? (
          <p className="state">{t('common.loadError')}</p>
        ) : (
          <>
            <div className="results-bar" aria-live="polite">
              <span>{t('videos.count', { count: results.length })}</span>
              {filtered && <button type="button" className="link-btn" onClick={() => setParams({}, { replace: true })}>{t('videos.clear')}</button>}
            </div>
            {results.length === 0 ? (
              <p className="state">{t('videos.none')}</p>
            ) : (
              <div className="grid vids">
                {results.slice(0, shown).map((v) => <VideoCard key={v.id} video={v} />)}
              </div>
            )}
            {results.length > shown && (
              <button type="button" className="more more-btn" onClick={() => setShown((n) => n + SITE.pageSize)}>{t('videos.loadMore')}</button>
            )}
          </>
        )}
      </section>
    </>
  );
}
