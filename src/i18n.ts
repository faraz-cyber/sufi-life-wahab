import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import { initReactI18next } from 'react-i18next';
import en from './locales/en.json';

/**
 * Languages. To add one:
 *   1. Copy src/locales/en.json to src/locales/<code>.json and translate the text.
 *   2. Import it in RESOURCES below and set `enabled: true` in LANGUAGES.
 * Arabic and Urdu are right-to-left: the whole layout flips automatically.
 */
export const LANGUAGES = [
  { code: 'en', name: 'English', dir: 'ltr', enabled: true },
  { code: 'id', name: 'Bahasa Indonesia', dir: 'ltr', enabled: false },
  { code: 'ms', name: 'Bahasa Melayu', dir: 'ltr', enabled: false },
  { code: 'ur', name: 'اردو', dir: 'rtl', enabled: false },
  { code: 'ar', name: 'العربية', dir: 'rtl', enabled: false },
  { code: 'tr', name: 'Türkçe', dir: 'ltr', enabled: false },
] as const;

const RESOURCES = {
  en: { translation: en },
};

export const ENABLED_LANGUAGES = LANGUAGES.filter((l) => l.enabled);

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: RESOURCES,
    fallbackLng: 'en',
    supportedLngs: ENABLED_LANGUAGES.map((l) => l.code),
    nonExplicitSupportedLngs: true,
    interpolation: { escapeValue: false },
    detection: { order: ['querystring', 'localStorage', 'navigator'], lookupQuerystring: 'lang', caches: ['localStorage'] },
  });

function applyDir(lng: string) {
  const lang = LANGUAGES.find((l) => lng.startsWith(l.code)) ?? LANGUAGES[0];
  document.documentElement.lang = lang.code;
  document.documentElement.dir = lang.dir;
}
applyDir(i18n.resolvedLanguage || 'en');
i18n.on('languageChanged', applyDir);

export default i18n;
