# Virtual Assistant — Teaser Site

One-page static site for the game **Virtual Assistant**.

Maria works the graveyard shift from home outside Manila, taking calls for a US
veterinary clinic while studying for an entrance exam. Five days. One chair.

## Status

Planning. No site code yet — see **[PLAN.md](PLAN.md)** for the full build and
deployment plan.

- Approved wireframe: [`docs/wireframe.html`](docs/wireframe.html) — open it in a browser.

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

See [PLAN.md §4](PLAN.md) for details.
