import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Logo from './Logo';
import LanguageSwitcher from './LanguageSwitcher';
import LiveBar from './LiveBar';
import { Chevron, Close, Menu } from './Icons';

export default function Header() {
  const { t } = useTranslation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [ddOpen, setDdOpen] = useState(false);
  const dd = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
    setDdOpen(false);
  }, [location.key]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (dd.current && !dd.current.contains(e.target as Node)) setDdOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDdOpen(false);
        setMenuOpen(false);
      }
    };
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('click', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  // Menu items slide down to the matching homepage section (from any page).
  const sec = (id: string) => ({ pathname: '/', hash: `#${id}` });

  return (
    <header className="top">
      <LiveBar />
      <div className="wrap bar">
        <Logo />
        <nav id="menu" className={`nav${menuOpen ? ' open' : ''}`} aria-label={t('nav.main')}>
          <div className="dd" ref={dd}>
            <button type="button" className="dd-btn" aria-expanded={ddOpen} aria-controls="dd-videos" onClick={() => setDdOpen((o) => !o)}>
              {t('nav.videos')} <Chevron />
            </button>
            <div id="dd-videos" className="dd-list" hidden={!ddOpen}>
              <Link to={sec('videos')}>
                {t('nav.latestTalks')}
                <small>Shaykh Nour Kabbani</small>
              </Link>
              <Link to={sec('previous')}>
                {t('nav.previousVideos')}
                <small>{t('nav.previousVideosHint')}</small>
              </Link>
              <Link to="/videos">
                {t('nav.allVideos')}
                <small>{t('nav.allVideosHint')}</small>
              </Link>
            </div>
          </div>
          <Link to={sec('teachers')}>{t('nav.teachers')}</Link>
          <Link to={sec('events')}>{t('nav.events')}</Link>
          <Link to={sec('books')}>{t('nav.books')}</Link>
          <Link to="/blog">{t('nav.blog')}</Link>
          <Link to={sec('about')}>{t('nav.about')}</Link>
          <Link to="/donate">{t('nav.donate')}</Link>
          <Link className="nav-contact" to={sec('contact')}>{t('nav.contact')}</Link>
        </nav>
        <LanguageSwitcher />
        <Link className="btn contact-btn" to={sec('contact')}>{t('nav.contact')}</Link>
        <button
          type="button"
          className="menu-btn"
          aria-expanded={menuOpen}
          aria-controls="menu"
          aria-label={menuOpen ? t('nav.closeMenu') : t('nav.openMenu')}
          onClick={() => setMenuOpen((o) => !o)}
        >
          {menuOpen ? <Close /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
