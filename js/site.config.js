export const SITE = {
  studio: {
    name:  null,
    email: null,
    url:   null,
  },
  game: {
    title:         'Virtual Assistant',
    tagline:       "The clinic closes at six. The calls don't.",
    releaseWindow: null,          // e.g. "Q2 2027" — or null to hide the line
  },
  video: {
    mp4:        'assets/video/teaser.mp4',
    webm:       'assets/video/teaser.webm',
    poster:     'assets/img/poster.webp',
    youtubeUrl: null,              // if set, the CTA opens YouTube instead of inline
  },
  // null  → renders a disabled "Coming soon" pill
  // string → renders a live link
  links: {
    steam:   null,
    itch:    null,
    discord: null,
    twitter: null,
    youtube: null,
  },
  newsletter: {
    endpoint: null,                // form POST URL; null → form is hidden entirely
  },
};
