#!/usr/bin/env node
/**
 * Turns the migration's videos.csv (from `python3 migrate.py export`) into
 * public/data/videos.json for the website.
 *
 *   npm run videos:import -- path/to/videos.csv
 *
 * - One entry per Bunny video (Drive copies of the same video are merged).
 * - Date and YouTube ID are read from file names like
 *   "2013-06-30 - London Mawlana Shaykh Hisham [f_7TuHnP6YQ].mp4".
 * - Fields edited by hand in videos.json (shaykh, topics, series, title)
 *   are kept when you import again.
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const csvPath = process.argv[2] || 'videos.csv';
const outPath = 'public/data/videos.json';
if (!existsSync(csvPath)) {
  console.error(`Not found: ${csvPath}\nUsage: npm run videos:import -- path/to/videos.csv`);
  process.exit(1);
}

function parseCsv(text) {
  const rows = [];
  let row = [], field = '', quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') { row.push(field); field = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(field); field = '';
      if (row.some((f) => f !== '')) rows.push(row);
      row = [];
    } else field += c;
  }
  if (field || row.length) { row.push(field); rows.push(row); }
  return rows;
}

// Checked in this order: a title naming both Shaykhs (e.g. "... to Mawlana Shaykh Nazim | Mawlana Shaykh
// Hisham Kabbani") is almost always Shaykh Hisham speaking.
const KEYWORDS = { 'shaykh-hisham': ['hisham'], 'shaykh-nour': ['nour'], 'shaykh-nazim': ['nazim'] };
const guessShaykh = (t) =>
  Object.entries(KEYWORDS).find(([, ks]) => ks.some((k) => t.toLowerCase().includes(k)))?.[0];

const [header, ...rows] = parseCsv(readFileSync(csvPath, 'utf8'));
const col = (name) => header.indexOf(name);
const iPath = col('drive_path'), iId = col('bunny_video_id');
if (iPath < 0 || iId < 0) {
  console.error('videos.csv must have drive_path and bunny_video_id columns.');
  process.exit(1);
}

const old = existsSync(outPath) ? JSON.parse(readFileSync(outPath, 'utf8')) : [];
const keep = new Map(old.filter((v) => !v.sample).map((v) => [v.id, v]));

const byId = new Map();
for (const r of rows) {
  const id = r[iId];
  if (!id || byId.has(id)) continue;
  let name = r[iPath].split('/').pop().replace(/\.[^.]+$/, '');
  const yt = name.match(/\s*\[([\w-]{11})\]\s*$/);
  if (yt) name = name.slice(0, yt.index).trim();
  const dm = name.match(/^(\d{4}-\d{2}-\d{2})\s*-\s*/);
  const date = dm ? dm[1] : '';
  if (dm) name = name.slice(dm[0].length).trim();
  name = name.replace(/\s*\[sufilive-\d+\]/gi, '').replace(/\s+ق\s*$/, '').trim();
  const fresh = { id, title: name || 'Untitled', date };
  if (yt) fresh.youtubeId = yt[1];
  const shaykh = guessShaykh(name);
  if (shaykh) fresh.shaykh = shaykh;
  byId.set(id, { ...fresh, ...(keep.get(id) || {}) });
}

const list = [...byId.values()].sort((a, b) => (b.date || '').localeCompare(a.date || ''));
writeFileSync(outPath, JSON.stringify(list));
const tagged = list.filter((v) => v.shaykh).length;
console.log(`Wrote ${list.length} videos to ${outPath} (${tagged} with a Shaykh, ${list.length - tagged} without).`);
