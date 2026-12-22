import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export function Mark({ accent = 'var(--accent)' }: { accent?: string }) {
  return (
    <svg className="mark" viewBox="0 0 120 206" width="21" height="36" aria-hidden="true">
      <path strokeWidth="13" d="M60 8 C72 19 96 34 96 70 C97 95 80 104 80 122 C80 138 95 150 94 172 C93 186 74 194 60 198 C46 194 27 186 26 172 C25 150 40 138 40 122 C40 104 23 95 24 70 C24 34 48 19 60 8 Z" />
      <circle cx="60" cy="68" r="15" fill={accent} />
    </svg>
  );
}

export function Wordmark() {
  return <span>sufi<i>.</i>life</span>;
}

export default function Logo({ accent }: { accent?: string }) {
  const { t } = useTranslation();
  return (
    <Link className="logo" to="/" aria-label={t('nav.home')}>
      <Mark accent={accent} />
      <Wordmark />
    </Link>
  );
}
