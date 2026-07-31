# Virtual Assistant — site

One-page **diegetic** site for the horror game **Virtual Assistant**, by JGalman Studio.

The page is not an advert for the game. It presents as **DataDesk** — the employer
software Maria works inside all week — with **VERA**, the clinic's AI assistant,
addressing the visitor directly as Maria. Short, drab, ambiguous, and quietly
wrong.

## Status

**Not live yet, on purpose.** GitHub Pages is enabled and the URL serves, but
what's deployed is the old marketing page. The rebuild is committed locally and
held back for review.

Everything swappable is in [`js/site.config.js`](js/site.config.js) — three
links, all `null`, so all three controls render locked. The page is honest in
that state; switching one on is a one-line edit.

| Set this | To light up |
|---|---|
| `links.itch` | the demo download (primary CTA) |
| `links.steam` | the wishlist button |
| `links.youtube` | the trailer, if it lives on YouTube |

Media drops in with no code change: `assets/video/teaser.{webm,mp4}` for the
trailer, `assets/img/shots/shot-01..04.webp` for the screenshots. Until then each
shows its own placeholder. See PLAN.md §6.

**Unverified in a browser.** Nothing in the dev environment that built this can
render a page, so the layout, the fonts and every glitch effect are untested
against a real browser.

See **[PLAN.md](PLAN.md)** — §1 for what the site is trying to be, §5 for the
page's regions, §8a for the glitch layer's constraints, §11 for the demo build's
pre-export notes.

## Stack

Plain HTML, CSS and JS. No build step, no bundler. The repo is the deploy artifact.

```bash
python3 -m http.server 8000   # → http://localhost:8000
```

> Serve over HTTP, not `file://` — ES module imports are blocked under that protocol.

## Two rules worth not breaking

**`css/style.css` contains no hex codes.** Every colour resolves through a token
in `css/tokens.css`, which mirrors the game's own `UITheme.gd` `COLOR_DD_*`
palette. The page and the in-game app are meant to be the same software.

**The glitch layer must stay safe.** `js/glitch.js` never strobes, never flashes
the full viewport, and disables itself entirely under
`prefers-reduced-motion`. The page should unsettle people, not hurt them. See
PLAN.md §8a.
