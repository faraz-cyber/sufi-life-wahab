/**
 * Path to a file in /public that works whether the site is at the domain root
 * (Hostinger: "/") or in a sub-folder (GitHub Pages: "/sufi-life-wahab/").
 */
export const asset = (path: string) =>
  path.startsWith('/') ? import.meta.env.BASE_URL + path.slice(1) : path;
