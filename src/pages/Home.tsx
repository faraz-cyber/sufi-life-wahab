import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Trans, useTranslation } from 'react-i18next';
import VideoCard, { FeaturedVideo } from '../components/VideoCard';
import Rail from '../components/Rail';
import EventList from '../components/Events';
import TeacherCard from '../components/TeacherCard';
import BookCard from '../components/BookCard';
import { ArrowNext, ArrowPrev } from '../components/Icons';
import { Wordmark } from '../components/Logo';
import { useVideos } from '../lib/videos';
import { useTitle } from '../lib/useTitle';
import { SHAYKHS } from '../content/shaykhs';
import { EVENTS } from '../content/events';
import { BOOKS } from '../content/books';
import { SITE } from '../config';
import { asset } from '../lib/asset';
import { goToSection } from '../lib/sections';
import { useLive } from '../lib/live';

const LATEST_COUNT = 7; // 1 featured + 6 behind "Show more talks"
const PREVIOUS_COUNT = 12;

export default function Home() {
  const { t } = useTranslation();
  useTitle();
  const { videos, loading } = useVideos();
  const live = useLive();
  const location = useLocation();
  const handled = useRef('');
  // Menu click (e.g. /#events): wait until the video lists have loaded, then slide there.
  useEffect(() => {
    if (!location.hash || loading || handled.current === location.key) return;
    handled.current = location.key;
    requestAnimationFrame(() => goToSection(decodeURIComponent(location.hash.slice(1))));
  }, [location.hash, location.key, loading]);
  const latestShaykhs = SHAYKHS.filter((s) => s.section === 'latest').map((s) => s.slug);
  const previousShaykhs = SHAYKHS.filter((s) => s.section === 'previous');
  const latest = videos.filter((v) => v.shaykh && latestShaykhs.includes(v.shaykh)).slice(0, LATEST_COUNT);
  const [first, ...rest] = latest;
  const [moreOpen, setMoreOpen] = useState(false);
  const [filter, setFilter] = useState('all');
  const previous = videos
    .filter((v) => (filter === 'all' ? previousShaykhs.some((s) => s.slug === v.shaykh) : v.shaykh === filter))
    .slice(0, PREVIOUS_COUNT);

  return (
    <>
      <section className="wrap hero">
        <div>
          <h1>{t('home.title')}</h1>
          <p>
            <Trans i18nKey="home.intro" components={{ wm: <span className="wm"><Wordmark /></span> }} />
          </p>
          <div className="cta">
            <Link className="btn primary" to="/videos">{t('home.watchVideos')}</Link>
            <Link className="btn ghost" to="/books">{t('home.browseBooks')}</Link>
            <Link className={`btn live${live.live ? ' on' : ''}`} to="/live"><span className="dot" aria-hidden="true" />{live.live ? t('live.now') : t('home.watchLive')}</Link>
          </div>
        </div>
        <figure><img src={asset('/images/hero.jpg')} alt={t('home.heroAlt')} /></figure>
      </section>

      <section id="videos" className="band alt">
        <div className="wrap">
          <div className="head">
            <div><p className="kicker">Shaykh Nour Kabbani</p><h2>{t('nav.latestTalks')}</h2></div>
          </div>
          {first && <FeaturedVideo video={first} />}
          {moreOpen && (
            <div id="latest" className="grid vids latest-more">
              {rest.map((v) => <VideoCard key={v.id} video={v} />)}
            </div>
          )}
          {rest.length > 0 && (
            <button type="button" className="more more-btn" aria-expanded={moreOpen} aria-controls="latest" onClick={() => setMoreOpen((o) => !o)}>
              {moreOpen ? t('home.showFewerTalks') : t('home.showMoreTalks')}
            </button>
          )}
        </div>
      </section>

      <section id="events" className="band">
        <div className="wrap">
          <div className="head"><div><p className="kicker">{t('nav.events')}</p><h2>{t('home.eventsTitle')}</h2><p className="sub">{t('home.eventsSub')}</p></div></div>
          <EventList events={EVENTS} />
        </div>
      </section>

      <section id="previous" className="band alt">
        <div className="wrap">
          <div className="head stack">
            <div><p className="kicker">{t('home.archive')}</p><h2>{t('nav.previousVideos')}</h2><p className="sub">{t('home.previousSub')}</p></div>
            <div className="chips seg" role="group" aria-label={t('common.filterByShaykh')}>
              <button type="button" aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>{t('common.all')}</button>
              {previousShaykhs.map((s) => (
                <button key={s.slug} type="button" aria-pressed={filter === s.slug} onClick={() => setFilter(s.slug)}>{s.name}</button>
              ))}
            </div>
          </div>
          <Rail key={filter} className="vids" label={t('nav.previousVideos')} itemSelector=".vid" count={previous.length}>
            {previous.map((v) => <VideoCard key={v.id} video={v} />)}
          </Rail>
          {previous.length === 0 && videos.length > 0 && <p className="empty">{t('common.noVideosForShaykh')}</p>}
          <Link className="more" to={filter === 'all' ? '/videos?section=previous' : `/videos?shaykh=${filter}`}>{t('home.seeAllPrevious')}</Link>
        </div>
      </section>

      <section id="teachers" className="band">
        <div className="wrap">
          <div className="head"><div><p className="kicker">{t('nav.teachers')}</p><h2>{t('home.teachersTitle')}</h2></div></div>
          <div className="grid teach">{SHAYKHS.map((s) => <TeacherCard key={s.slug} shaykh={s} />)}</div>
        </div>
      </section>

      <BookRow />

      <section id="about" className="band">
        <div className="wrap about">
          <div>
            <p className="kicker">{t('nav.about')}</p>
            <h2>{t('home.aboutTitle')}</h2>
            <p>{t('home.about1')}</p>
            <p>{t('home.about2')}</p>
          </div>
          <div id="contact" className="contact">
            <h3>{t('common.getInTouch')}</h3>
            <p>{t('common.emailUs')} <a className="mail" href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
          </div>
        </div>
      </section>
    </>
  );
}

function BookRow() {
  const { t } = useTranslation();
  const ref = useRef<HTMLDivElement>(null);
  const [nav, setNav] = useState({ show: false, atStart: true, atEnd: false });
  const update = () => {
    const el = ref.current;
    if (!el) return;
    const pos = Math.abs(el.scrollLeft);
    setNav({ show: el.scrollWidth > el.clientWidth + 4, atStart: pos < 4, atEnd: pos + el.clientWidth >= el.scrollWidth - 4 });
  };
  useEffect(() => {
    update();
    const ro = new ResizeObserver(update);
    if (ref.current) ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);
  const step = (dir: number) => {
    const el = ref.current;
    const item = el?.querySelector<HTMLElement>('.book');
    if (!el) return;
    const rtl = getComputedStyle(el).direction === 'rtl' ? -1 : 1;
    el.scrollBy({ left: dir * rtl * (item ? item.offsetWidth + 22 : 240), behavior: 'smooth' });
  };
  return (
    <section id="books" className="band alt">
      <div className="wrap">
        <div className="head">
          <div><p className="kicker">{t('nav.books')}</p><h2>{t('home.booksTitle')}</h2><p className="books-note">{t('home.booksNote')}</p></div>
          {(
            <div className="book-nav">
              <button type="button" aria-label={t('common.previous')} disabled={nav.atStart} onClick={() => step(-1)}><ArrowPrev /></button>
              <button type="button" aria-label={t('common.next')} disabled={nav.atEnd} onClick={() => step(1)}><ArrowNext /></button>
            </div>
          )}
        </div>
        <div
          ref={ref}
          className="books"
          tabIndex={0}
          aria-label={t('home.booksTitle')}
          onScroll={update}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
              e.preventDefault();
              step(e.key === 'ArrowRight' ? 1 : -1);
            }
          }}
        >
          {BOOKS.map((b) => <BookCard key={b.slug} book={b} />)}
        </div>
      </div>
    </section>
  );
}

