import { useEffect, useState } from 'react';
import { asset } from './asset';

/** Is SufiLive streaming on YouTube right now? Asked from /api/live.php (runs on Hostinger). */
export type LiveState = { live: boolean; title?: string; videoId?: string };

const CHECK_EVERY_MS = 2 * 60 * 1000;
let state: LiveState = { live: false };
const listeners = new Set<(s: LiveState) => void>();
let started = false;

// Preview the bar without a real stream: add ?live=test to the address (or #live-test).
const testMode = () =>
  new URLSearchParams(window.location.search).get('live') === 'test' || window.location.hash === '#live-test';

async function check() {
  if (testMode()) {
    set({ live: true, title: 'Live sohbat with Shaykh Nour Kabbani' });
    return;
  }
  try {
    const res = await fetch(asset('/api/live.php'), { cache: 'no-store' });
    const data = res.ok ? await res.json() : null;
    set(data && data.live === true ? { live: true, title: String(data.title || ''), videoId: String(data.videoId || '') } : { live: false });
  } catch {
    set({ live: false }); // no server script (local preview) or no answer: show nothing
  }
}

function set(next: LiveState) {
  state = next;
  listeners.forEach((l) => l(state));
}

function start() {
  if (started) return;
  started = true;
  check();
  window.setInterval(check, CHECK_EVERY_MS);
  document.addEventListener('visibilitychange', () => document.visibilityState === 'visible' && check());
}

export function useLive() {
  const [s, setS] = useState(state);
  useEffect(() => {
    listeners.add(setS);
    setS(state);
    start();
    return () => {
      listeners.delete(setS);
    };
  }, []);
  return s;
}
