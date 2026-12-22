export type Post = {
  slug: string;
  title: string;
  date: string; // YYYY-MM-DD
  excerpt: string;
  /** Paragraphs of the post. */
  body: string[];
  image?: string;
};

/** Sample post so the Blog pages have something to show. Replace with real posts. */
export const POSTS: Post[] = [
  {
    slug: 'welcome-to-sufi-life',
    title: 'Welcome to Sufi.Life',
    date: '2026-12-01',
    excerpt: 'A new home for the talks, books and events of the Naqshbandi Sufi way.',
    body: [
      'This is a sample post. Real blog posts will appear here once they are added.',
      'Posts can include reflections, event reports and notes from the talks.',
    ],
    image: '/images/hero.jpg',
  },
];
