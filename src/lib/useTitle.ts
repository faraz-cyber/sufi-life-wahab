import { useEffect } from 'react';
import { SITE } from '../config';

export function useTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} · ${SITE.name}` : `${SITE.name} · The Naqshbandi Sufi Way`;
  }, [title]);
}
