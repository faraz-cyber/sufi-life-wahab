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
   * YouTube live. Put the SufiLive channel ID here (starts with "UC", found in
   * YouTube Studio → Settings → Channel → Advanced settings). Until it is set,
   * the Live page links to the channel instead of embedding the stream.
   */
  youtube: {
    channelId: '',
    channelUrl: 'https://www.youtube.com/@sufilive',
  },

  /** How many videos the Videos page shows before "Load more". */
  pageSize: 24,
} as const;
