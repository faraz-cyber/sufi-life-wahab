# Sufi.Life website

React site built from the approved homepage preview. Videos play from Bunny Stream.

## Run it on your computer
```bash
npm install
npm run dev
```
Open http://localhost:5173

## Pages
Home · Videos (search + Shaykh / topic / series / year filters) · single video page ·
Teachers (+ one page per Shaykh) · Events · Books (+ book page, reader coming later) ·
Blog (+ posts) · Live (YouTube live stream) · About · Contact · Donations · Privacy

## Where to change things
| What | File |
|---|---|
| Bunny library, YouTube channel ID, email | `src/config.ts` |
| Shaykhs (names, photos, bios) | `src/content/shaykhs.ts` |
| Events | `src/content/events.ts` (posters in `public/images/events/`) |
| Books | `src/content/books.ts` |
| Blog posts | `src/content/blog.ts` |
| All interface text | `src/locales/en.json` |
| Styles | `src/styles/global.css` |

## Load the real videos
After the migration finishes, on the server run `python3 migrate.py export`, copy
`work/videos.csv` into this folder, then:
```bash
npm run videos:import -- videos.csv
```
This writes `public/data/videos.json` (one entry per Bunny video; Drive copies merged;
date and YouTube ID read from file names). Topics and series you add by hand in that
file are kept when you import again.

In Bunny → Stream → library → **Security**, add your domain (and `localhost` for testing)
to allowed domains.

## Languages
English is on. To add Indonesian, Malay, Urdu, Arabic or Turkish: copy
`src/locales/en.json` to e.g. `src/locales/id.json`, translate it, then import it and set
`enabled: true` in `src/i18n.ts`. A language menu appears automatically, and Arabic and
Urdu switch the whole layout to right-to-left.

## Deploy to Hostinger (automatic, via GitHub)
1. Push this folder to a GitHub repository (branch `main`).
2. Repo → Settings → Secrets and variables → Actions: add `FTP_SERVER`, `FTP_USERNAME`,
   `FTP_PASSWORD` (from Hostinger hPanel → Files → FTP Accounts).
3. Every push to `main` builds the site and uploads it to `public_html`
   (`.github/workflows/deploy.yml`). `.htaccess` is included so page links work.

## Live now bar (YouTube)
`public/api/live.php` checks every minute whether SufiLive (channel `UC6_L-INyWa1S6A7oTeVFOiA`) is live.
While it is, a scrolling "Live now" bar appears above the header and the Watch live button turns red.

One-time setup on Hostinger (the API key must never go in this repo):
1. hPanel → Files → File Manager. Open the folder **above** `public_html` (your home folder).
2. Create a file named `sufi-life-config.php` containing:
   ```php
   <?php return ['youtube_api_key' => 'PASTE-YOUR-KEY-HERE'];
   ```
3. Save. Test: open `https://your-domain/api/live.php`; it shows `{"live":false}` or `{"live":true,...}`.

Preview the bar without a live stream: add `?live=test` to any page address.

## Menu
Menu items (Videos, Teachers, Events, Books, About, Contact) slide down to that section of the homepage
with a short blur-in. Each section's "See all" button opens the full page.
