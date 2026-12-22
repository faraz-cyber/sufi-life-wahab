export type Shaykh = {
  slug: string;
  name: string;
  image: string;
  bio: string;
  /** Words in a video title that mean the talk is by this Shaykh (lower case). */
  keywords: string[];
  /** Which homepage section the Shaykh's videos appear in. */
  section: 'latest' | 'previous';
};

export const SHAYKHS: Shaykh[] = [
  {
    slug: 'shaykh-nazim',
    name: 'Mawlana Shaykh Nazim Q.S.',
    image: '/images/teachers/shaykh-nazim.jpg',
    bio: 'A short biography of the Shaykh goes here.',
    keywords: ['nazim'],
    section: 'previous',
  },
  {
    slug: 'shaykh-hisham',
    name: 'Mawlana Shaykh Hisham Kabbani Q.S.',
    image: '/images/teachers/shaykh-hisham.jpg',
    bio: 'A short biography of the Shaykh goes here.',
    keywords: ['hisham'],
    section: 'previous',
  },
  {
    slug: 'shaykh-nour',
    name: 'Shaykh Nour Kabbani',
    image: '/images/teachers/shaykh-nour.jpg',
    bio: 'A short biography of the Shaykh goes here.',
    keywords: ['nour'],
    section: 'latest',
  },
];

export const shaykhBySlug = (slug?: string | null) => SHAYKHS.find((s) => s.slug === slug);
