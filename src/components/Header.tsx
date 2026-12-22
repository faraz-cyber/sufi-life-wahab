import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Logo from './Logo';
import LanguageSwitcher from './LanguageSwitcher';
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
  }, [location.pathname, location.search]);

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

  const navCls = ({ isActive }: { isActive: boolean }) => (isActive ? 'active' : undefined);

  return (
    <header className="top">
      <div className="wrap bar">
        <Logo />
        <nav id="menu" className={`nav${menuOpen ? ' open' : ''}`} aria-label={t('nav.main')}>
          <div className="dd" ref={dd}>
            <button type="button" className="dd-btn" aria-expanded={ddOpen} aria-controls="dd-videos" onClick={() => setDdOpen((o) => !o)}>
              {t('nav.videos')} <Chevron />
            </button>
            <div id="dd-videos" className="dd-list" hidden={!ddOpen}>
              <Link to="/videos?shaykh=shaykh-nour">
                {t('nav.latestTalks')}
                <small>Shaykh Nour Kabbani</small>
              </Link>
              <Link to="/videos?section=previous">
                {t('nav.previousVideos')}
                <small>{t('nav.previousVideosHint')}</small>
              </Link>
              <Link to="/videos">
                {t('nav.allVideos')}
                <small>{t('nav.allVideosHint')}</small>
              </Link>
            </div>
          </div>
          <NavLink to="/teachers" className={navCls}>{t('nav.teachers')}</NavLink>
          <NavLink to="/events" className={navCls}>{t('nav.events')}</NavLink>
          <NavLink to="/books" className={navCls}>{t('nav.books')}</NavLink>
          <NavLink to="/blog" className={navCls}>{t('nav.blog')}</NavLink>
          <NavLink to="/about" className={navCls}>{t('nav.about')}</NavLink>
          <NavLink to="/donate" className={navCls}>{t('nav.donate')}</NavLink>
          <Link className="nav-contact" to="/contact">{t('nav.contact')}</Link>
        </nav>
        <LanguageSwitcher />
        <Link className="btn contact-btn" to="/contact">{t('nav.contact')}</Link>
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
