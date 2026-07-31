export const SITE = {
  studio: {
    name:  'JGalman Studio',
    email: null,                   // set to a real address to show a contact line
    url:   null,
  },
  game: {
    title:         'Virtual Assistant',
    tagline:       "The clinic closes at six. The calls don't.",
    releaseWindow: null,           // e.g. "Q2 2027" — or null to hide the line
  },
  video: {
    mp4:    'assets/video/teaser.mp4',
    webm:   'assets/video/teaser.webm',
    poster: 'assets/img/poster.webp',
  },
  // null  → renders a disabled "Coming soon" pill
  // string → renders a live link
  links: {
    // ▸ THE ONE LINE TO FILL. This is the demo's primary CTA — it appears
    //   in the nav, the hero, the demo section, and the follow row.
    //   Until it is a real URL, all four render disabled as "coming soon".
    itch:    null,
    steam:   null,
    discord: null,
    twitter: null,
    youtube: null,
  },
};
