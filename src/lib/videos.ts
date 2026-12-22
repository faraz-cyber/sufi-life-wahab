import { useEffect, useState } from 'react';
import { SITE } from '../config';
import { SHAYKHS } from '../content/shaykhs';
import { asset } from './asset';

export type Video = {
  /** Bunny video ID (GUID). */
  id: string;
  title: string;
  /** YYYY-MM-DD, or '' when unknown. */
  date: string;
  /** Shaykh slug, see content/shaykhs.ts. */
  shaykh?: string;
  topics?: string[];
  series?: string;
  youtubeId?: string;
  /** Override thumbnail (sample data only); normally Bunny's thumbnail is used. */
  thumb?: string;
  /** Sample entries have no real Bunny video behind them. */
  sample?: boolean;
};

let cache: Promise<Video[]> | null = null;

export function loadVideos(): Promise<Video[]> {
  cache ??= fetch(asset('/data/videos.json'))
    .then((r) => {
      if (!r.ok) throw new Error(`videos.json: ${r.status}`);
      return r.json() as Promise<Video[]>;
    })
    .then((list) =>
      list
        .map((v) => ({ ...v, shaykh: v.shaykh || guessShaykh(v.title) }))
        .sort((a, b) => (b.date || '').localeCompare(a.date || '')),
    )
    .catch((e) => {
      cache = null;
      throw e;
    });
  return cache;
}

export function useVideos() {
  const [state, setState] = useState<{ videos: Video[]; loading: boolean; error: boolean }>({
    videos: [],
    loading: true,
    error: false,
  });
  useEffect(() => {
    let alive = true;
    loadVideos().then(
      (videos) => alive && setState({ videos, loading: false, error: false }),
      () => alive && setState({ videos: [], loading: false, error: true }),
    );
    return () => {
      alive = false;
    };
  }, []);
  return state;
}

export function guessShaykh(title: string): string | undefined {
  const t = title.toLowerCase();
  // Same order as scripts/build-videos-json.mjs: Hisham, then Nour, then Nazim.
  const order = ['shaykh-hisham', 'shaykh-nour', 'shaykh-nazim'];
  const sorted = [...SHAYKHS].sort((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug));
  return sorted.find((s) => s.keywords.some((k) => t.includes(k)))?.slug;
}

export const thumbUrl = (v: Video) =>
  (v.thumb ? asset(v.thumb) : null) ?? `https://${SITE.bunny.cdnHost}/${v.id}/thumbnail.jpg`;

export const embedUrl = (v: Video) =>
  `https://iframe.mediadelivery.net/embed/${SITE.bunny.libraryId}/${v.id}?autoplay=false&preload=true&responsive=true`;

export const yearOf = (v: Video) => v.date.slice(0, 4);

export function formatDate(iso: string, lang: string) {
  if (!iso) return '';
  const d = new Date(`${iso}T12:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  // English uses UK style (12 December 2026)
  const locale = lang.startsWith('en') ? 'en-GB' : lang;
  return new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', year: 'numeric' }).format(d);
}

/** Lower-case and remove accents so "Mawlid" matches "mawlid" and "Mawlîd". */
export const normalise = (s: string) =>
  s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
