import { useTranslation } from 'react-i18next';
import { ENABLED_LANGUAGES } from '../i18n';

/** Hidden while only one language is switched on (see src/i18n.ts). */
export default function LanguageSwitcher() {
  const { t, i18n } = useTranslation();
  if (ENABLED_LANGUAGES.length < 2) return null;
  const current = ENABLED_LANGUAGES.find((l) => i18n.resolvedLanguage?.startsWith(l.code))?.code ?? 'en';
  return (
    <label className="lang">
      <span className="sr-only">{t('nav.language')}</span>
      <select value={current} onChange={(e) => i18n.changeLanguage(e.target.value)}>
        {ENABLED_LANGUAGES.map((l) => (
          <option key={l.code} value={l.code} lang={l.code}>{l.name}</option>
        ))}
      </select>
    </label>
  );
}
