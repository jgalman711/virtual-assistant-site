// The page has exactly one swappable value now. Everything else that used to
// live here (studio name, tagline, video paths) is either in the HTML itself or
// gone with the sections that read it.
//
// null renders the work order as LOCKED, which is a coherent thing for DataDesk
// to show — so the page is honest either way, and the only edit needed to make
// the download live is the line below.
//
// To add another link: give an element data-site="links.<key>" and add the key.

export const SITE = {
  links: {
    itch: null,
  },
};
