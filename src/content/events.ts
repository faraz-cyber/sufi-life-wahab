export type SiteEvent = {
  image: string;
  /** Shown as written, e.g. "22 to 24 January". */
  when: string;
  title: string;
  where: string;
};

export const EVENTS: SiteEvent[] = [
  {
    image: '/images/events/uk-grand-mawlid.jpg',
    when: 'Friday 14 August 2026, 7pm',
    title: 'Shaykh Nour Kabbani visit to UK: Grand Mawlid',
    where: 'The Grove Venue, Blackburn',
  },
  {
    image: '/images/events/atlanta-tour.jpg',
    when: '22 to 24 January',
    title: 'Atlanta Tour',
    where: 'Marietta, Alpharetta, Norcross and Duluth',
  },
  {
    image: '/images/events/uk-tour-reviving-hearts.jpg',
    when: '29 to 31 May 2025',
    title: 'UK Tour: Reviving Hearts',
    where: 'Manchester, Nelson and Feltham',
  },
  {
    image: '/images/events/bay-area-tour.jpg',
    when: '14 to 16 May',
    title: 'Bay Area Tour',
    where: 'Stanford and Oakland, California',
  },
];
