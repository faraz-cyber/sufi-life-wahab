export type Book = {
  slug: string;
  title: string;
  by: string;
  cover: string;
  description?: string;
};

/** Books are free to read online: no prices or buy buttons. */
export const BOOKS: Book[] = [
  {
    slug: 'classical-islam-and-the-naqshbandi-sufi-tradition',
    title: 'Classical Islam and the Naqshbandi Sufi Tradition',
    by: 'Mawlana Shaykh Hisham Kabbani Q.S.',
    cover: '/images/books/classical-islam.jpg',
  },
  {
    slug: 'angels-unveiled',
    title: 'Angels Unveiled: A Sufi Perspective',
    by: 'Mawlana Shaykh Hisham Kabbani Q.S.',
    cover: '/images/books/angels-unveiled.jpg',
  },
  {
    slug: 'call-on-me',
    title: 'Call on Me: Powerful Supplications for Healing, Protection & Fulfillment of Needs',
    by: 'Mawlana Shaykh Hisham Kabbani Q.S.',
    cover: '/images/books/call-on-me.jpg',
  },
];
