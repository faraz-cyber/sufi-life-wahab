# Change list

Status: changes 1 to 7 BUILT (live bar needs the YouTube API key on Hostinger, see README).

## 1. Smooth scroll + blur reveal from the menu
- Clicking Teachers / Videos / Events (etc.) in the menu smoothly **slides down** to that section on the homepage, instead of jumping or opening a new page.
- While sliding, the section looks **slightly blurred**, then **fades/sharpens into view** when it arrives.
- Reference website: https://happy-beige-hedgehog-86.hostingersite.com/ (copy its blur-on-scroll menu effect).
- DECIDED: menu items (Videos, Teachers, Events, Books...) always go to the HOMEPAGE section and slide down there (from other pages too: go to homepage, then slide). Full pages are reached via each section's "See all" button.

## 2. Events = slider (homepage)
- Upcoming events become a left/right slider (desktop and mobile), not a fixed grid.

## 3. Previous videos section (homepage)
- Show 6 to 12 videos on the homepage (currently 3).
- Rename the section title: "Previous videos" sounds odd; use an Islamic-style title.
- Replace the "See all previous videos" link with "See all lectures" / "See all" style wording (Islamic tone).
- The "Previous videos" link on each Shaykh card also gets the new wording.

## 4. "Latest talks" wording
- Also replace with an Islamic-style title (and the matching links, e.g. "Latest talks" on Shaykh Nour's card).
- DECIDED (temporary): use "Sohbat" wording for now: "Latest Sohbats", "Sohbat Archive", "See all Sohbats". Not final: switch to the word SufiLive / the client actually uses once confirmed. Keep all wording in en.json so it is a one-line change.

## 5. Books = slider on PC and mobile
- The Shaykh's books row must slide left/right on desktop too, not only mobile.
- "Read online" button stays as it is.

## 6. Fix book page cover
- When a book is opened, its cover/title shows in a rounded "egg" shape; fix it to show as a normal book cover.

## 7. "Live now" alert
- When a visitor opens the website while a live lecture is streaming, show a pop-up / banner: "Live now" with a Watch button.
- The "Watch live" button on the homepage also shows that it is live right now (e.g. pulsing red dot / "LIVE").
- When nothing is live: no pop-up, button stays normal.
- DECIDED: no pop-up. An announcement bar ABOVE the header with scrolling (marquee) text, e.g. "LIVE NOW · Watch the live sohbat ·", looping continuously; only shown while live.
- How it checks if YouTube is live (needs a small server script on Hostinger with a YouTube API key, kept off the website code). SufiLive YouTube channel ID: UC6_L-INyWa1S6A7oTeVFOiA (goes in src/config.ts). YouTube API key: user creates it; goes ONLY in the Hostinger server script, never in website code or GitHub.

## Keep as is
- Shaykh images in "Learn from the Shaykhs" are good.
