// Everything swappable on the page lives here.
//
// A null link renders its control LOCKED rather than dead — so the page is
// honest before any of these exist, and switching one on is a one-line edit.

export const SITE = {
  links: {
    // The demo download. Primary CTA.
    itch: null,

    // Steam store page for the full week. Powers the wishlist CTA.
    steam: null,

    // Trailer on YouTube. Used only as the fallback when no self-hosted video
    // is present — a link out, never an embedded iframe, so nothing third-party
    // loads (or tracks anyone) unless a visitor chooses to go there.
    youtube: null,
  },
};
