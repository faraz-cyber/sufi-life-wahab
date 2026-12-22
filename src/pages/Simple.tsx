import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import PageHead from '../components/PageHead';
import { SITE } from '../config';

const bottom = { paddingBottom: 'clamp(48px,7vw,88px)' };

function ContactBox() {
  const { t } = useTranslation();
  return (
    <div className="contact">
      <h3>{t('common.getInTouch')}</h3>
      <p>{t('common.emailUs')} <a className="mail" href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
    </div>
  );
}

export function About() {
  const { t } = useTranslation();
  return (
    <>
      <PageHead title={t('home.aboutTitle')} />
      <section className="wrap about" style={bottom}>
        <div className="prose">
          <p>{t('home.about1')}</p>
          <p>{t('home.about2')}</p>
        </div>
        <ContactBox />
      </section>
    </>
  );
}

export function Contact() {
  const { t } = useTranslation();
  return (
    <>
      <PageHead title={t('contact.title')} sub={t('contact.sub')} />
      <section className="wrap" style={bottom}><div style={{ maxWidth: 560 }}><ContactBox /></div></section>
    </>
  );
}

export function Donate() {
  const { t } = useTranslation();
  return (
    <>
      <PageHead title={t('donate.title')} sub={t('donate.sub')} />
      <section className="wrap" style={bottom}>
        <div className="panel prose">
          <p className="kicker">{t('common.comingSoon')}</p>
          <p style={{ margin: 0 }}>{t('donate.soon')}</p>
        </div>
        <div className="live-actions"><Link className="btn primary" to="/contact">{t('nav.contact')}</Link></div>
      </section>
    </>
  );
}

export function Privacy() {
  const { t } = useTranslation();
  return (
    <>
      <PageHead title={t('privacy.title')} />
      <section className="wrap prose" style={bottom}><p>{t('privacy.body')}</p></section>
    </>
  );
}
