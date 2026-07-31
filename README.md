# Virtual Assistant — Demo Site

One-page static site for the game **Virtual Assistant**, by JGalman Studio.

Maria works the graveyard shift from home outside Manila, taking calls for a US
veterinary clinic while studying for a college scholarship exam. Five days. One
chair. The demo is the first three nights.

## Status

Live at
[jgalman711.github.io/virtual-assistant-site](https://jgalman711.github.io/virtual-assistant-site/).

Built and repositioned around the demo. **One thing blocks launch:** `links.itch`
in [`js/site.config.js`](js/site.config.js) is still `null`, so every download
button renders disabled as "coming soon". Set it to the itch.io URL and the page
is done.

Also outstanding: real screenshots (the gallery ships with placeholder tiles) and
a teaser trailer (the hero shows a placeholder until video files exist).

See **[PLAN.md](PLAN.md)** for the full build plan, the launch checklist
(§8, Phase 6) and the demo build's own pre-export notes (§11).

## Stack

Plain HTML, CSS, and JS. No build step, no bundler. The repo is the deploy artifact.

## Running locally

```bash
python3 -m http.server 8000   # → http://localhost:8000
```

Or use the Live Server extension in VS Code.

> Serve over HTTP, not `file://` — ES module imports are blocked under that protocol.

## Where things get configured

Two files, by design:

| File | Holds |
|---|---|
| `css/tokens.css` | every color, typeface, and size |
| `js/site.config.js` | every URL, name, and placeholder value |

A `null` link is meaningful: it renders a disabled "coming soon" pill rather than
a dead link, so store and social links can be switched on one at a time.

See [PLAN.md §4](PLAN.md) for details.
