import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Logo from './Logo';
import { SITE } from '../config';

export default function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="foot">
      <div className="wrap">
        <Logo accent="#D2EF42" />
        <nav aria-label="Footer">
          <Link to="/videos">{t('nav.videos')}</Link>
          <Link to="/teachers">{t('nav.teachers')}</Link>
          <Link to="/events">{t('nav.events')}</Link>
          <Link to="/books">{t('nav.books')}</Link>
          <Link to="/blog">{t('nav.blog')}</Link>
          <Link to="/about">{t('nav.about')}</Link>
          <Link to="/donate">{t('nav.donate')}</Link>
          <Link to="/privacy">{t('nav.privacy')}</Link>
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </nav>
        <small>{t('footer.rights', { year: new Date().getFullYear() })}</small>
      </div>
    </footer>
  );
}
