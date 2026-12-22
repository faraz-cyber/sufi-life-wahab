/**
 * Site-wide settings. Change these values here; nothing else needs editing.
 */
export const SITE = {
  name: 'Sufi.Life',
  email: 'info@sufi.life',

  /** Bunny Stream (video hosting). Library ID and CDN hostname are public, not secrets. */
  bunny: {
    libraryId: '847434',
    cdnHost: 'vz-774b0c67-2bd.b-cdn.net',
  },

  /**
   * YouTube live: the public SufiLive channel ID. Whether it is live right now
   * is checked by public/api/live.php on Hostinger (the API key lives there, not here).
   */
  youtube: {
    channelId: 'UC6_L-INyWa1S6A7oTeVFOiA',
    channelUrl: 'https://www.youtube.com/@sufilive',
  },

  /** How many videos the Videos page shows before "Load more". */
  pageSize: 24,
} as const;
