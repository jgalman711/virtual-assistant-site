# Virtual Assistant — Website Build Plan

One-page teaser site for the game **Virtual Assistant**.

- **Status:** 🔴 **NOT SERVING.** `jgalman711.github.io/virtual-assistant-site` returns Pages' "Site not found" because **the repo is private**, and Pages only serves private repos on a paid plan (§7). This was recorded as deployed and never was. Fix by making the repo public, or move to a host that serves private repos free (§7, Alternative). **Repositioned 2026-08-01 from a wishlist teaser to a demo landing page** — the game's three-night demo is complete (`virtual-assistant` branch `demo-v1`, `AppConfig.IS_DEMO = true`), so the primary CTA is now *Play the Demo*, not *Wishlist*. Two things block launch: the itch.io URL (§10.2) and real screenshots (§8, Phase 3).
- **Wireframe:** [`docs/wireframe.html`](docs/wireframe.html) (open in a browser) · [hosted copy](https://claude.ai/code/artifact/bfa983bd-758a-42a9-b899-0bbb7553155f) — predates the demo repositioning; the Demo section (§5, 02a) is not in it.
- **Last updated:** 2026-08-01

---

## 1. What we're building

A single static page that does three jobs, in order of priority:

1. Play the teaser trailer.
2. Explain the premise in under 30 seconds of reading.
3. Capture intent — wishlist click or email signup.

Everything else is supporting material. If a section doesn't serve one of those three, it doesn't ship.

### Non-goals

- No multi-page site, no blog, no CMS.
- No cast/character section (cut deliberately — the reveal stays in the game).
- No live camera-feed motif anywhere in the visuals. Maria works from home; there is no surveillance system in this story.
- No framework, no bundler, no `node_modules` in the deploy output.

---

## 2. Stack

Plain HTML + CSS + JS. No build step.

**Why:** the page is one document with a video and a form. A bundler would add a toolchain to maintain and buy us nothing — the deploy artifact is the source. Anyone can open `index.html` and see the site. Node is installed for tooling only (formatters, optional local server), never as a runtime dependency of the page.

| Concern | Tool |
|---|---|
| Editing / live reload | VS Code + Live Server extension (installed) |
| Formatting | Prettier (installed) |
| Video encoding | ffmpeg 7.0.2 (installed) |
| Version control | git + `gh` CLI 2.96.0 (installed) |
| Hosting | GitHub Pages (see §7) |

---

## 3. Repo structure

```
virtual-assistant-site/
├── index.html              # the entire page
├── css/
│   ├── tokens.css          # ← ALL colors, type, spacing. Swap-in point for art direction.
│   └── style.css           # layout + components. Consumes tokens, defines no raw colors.
├── js/
│   ├── site.config.js      # ← ALL placeholder values. Swap-in point for real URLs/names.
│   └── hydrate.js          # applies site.config.js to the DOM
├── assets/
│   ├── video/              # teaser.mp4, teaser.webm, poster.webp
│   ├── img/                # screenshots, og-image, favicon
│   └── fonts/              # self-hosted woff2
├── docs/
│   └── wireframe.html      # approved wireframe, for reference
├── .nojekyll               # tell GitHub Pages not to run Jekyll
├── .gitignore
├── PLAN.md                 # this file
└── README.md
```

**Hard rule:** `style.css` must never contain a hex code. Every color resolves through a token. This is what makes §4 work.

---

## 4. Configuration — the two swap-in points

The whole point: when real values arrive, we edit **two files**, not twenty.

### 4a. Colors and type → `css/tokens.css`

Every visual value is a CSS custom property defined once, for both themes.

```css
:root {
  /* ---- Brand ---- */
  --bg:            #0b0e13;
  --surface:       #131820;
  --ink:           #e9edf2;
  --ink-soft:      #93a0b0;
  --accent:        #c2452f;   /* single accent — the phone-line red */
  --accent-ink:    #ffffff;
  --line:          #24303d;

  /* ---- Type ---- */
  --font-display:  'TBD', system-ui, sans-serif;
  --font-body:     'TBD', Georgia, serif;
  --font-mono:     'TBD', ui-monospace, monospace;

  /* ---- Scale ---- */
  --step-base:     1rem;
  --step-h1:       clamp(2.6rem, 8vw, 4.6rem);
  --maxw:          1100px;
  --radius:        2px;
}

@media (prefers-color-scheme: light) { :root { /* light overrides */ } }
:root[data-theme="light"] { /* must win over the media query */ }
:root[data-theme="dark"]  { /* must win over the media query */ }
```

> ⚠️ **The wireframe palette is not the site palette.** The teal/red in `docs/wireframe.html` is *document styling* for a blueprint — it deliberately reads as a spec sheet, not as the game. The values above are a provisional starting direction (night, desk lamp, a single alarm-red). Real art direction replaces them by editing this file only.

**Decide before writing `style.css`:**
- [ ] Final palette — dark-first is assumed; confirm.
- [ ] Whether the site ships **dark-only** (a deliberate single-world commitment, valid for horror) or supports both themes. Dark-only is cheaper and probably stronger here. **Recommendation: dark-only**, and if so, delete the light-theme blocks rather than leaving them half-tuned.
- [ ] Typefaces (see §8).

### 4b. Copy placeholders and links → `js/site.config.js`

One object holds every value that is currently a `[BRACKETED PLACEHOLDER]`.

```js
export const SITE = {
  studio: {
    name:  "[STUDIO NAME]",
    email: "[contact@email]",
    url:   null,
  },
  game: {
    title:         "Virtual Assistant",
    tagline:       "The clinic closes at six. The calls don't.",
    releaseWindow: "[TBD]",          // e.g. "Q2 2027" — or null to hide the line
  },
  video: {
    mp4:        "assets/video/teaser.mp4",
    webm:       "assets/video/teaser.webm",
    poster:     "assets/img/poster.webp",
    youtubeUrl: null,                 // if set, the CTA opens YouTube instead of inline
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
    endpoint: null,                   // form POST URL; null → form is hidden entirely
  },
};
```

**How it reaches the page.** HTML carries the real draft copy as its own fallback; `hydrate.js` overwrites it at load:

```html
<a data-site="links.steam" href="#">Wishlist on Steam</a>
<span data-site="studio.name">[STUDIO NAME]</span>
```

`hydrate.js` walks `[data-site]`, resolves the dotted key, and sets `href` on anchors or `textContent` on everything else. A `null` value adds a `.is-pending` class and swaps the label to "Coming soon".

**Why this shape:**
- The page still renders fully readable with JS disabled or broken — the fallback copy *is* in the HTML, so search engines and no-JS visitors get real content. This is progressive enhancement, not client-side rendering.
- `null` is meaningful. We can ship the page today with every store link unannounced, then flip them on one at a time by editing one line.

**Hard rule:** no URL, studio name, or email is ever typed directly into `index.html` except as the fallback next to its `data-site` attribute.

---

## 5. Page structure

Matches the approved wireframe. Section numbering is the wireframe's.

| # | Section | Content | Notes |
|---|---|---|---|
| 00 | Nav | Wordmark, 5 anchors, demo CTA | Sticky; collapses to menu button < 768px |
| 01 | Hero | Title, tagline, teaser video, 2 CTAs | Primary CTA is **Play the Demo**; secondary jumps to §02a |
| 02 | Premise | The job, the setup, the hook line | Backstory stays off the page (see §9) |
| 02a | **Demo** | What the three nights contain, download CTA | **Added 2026-08-01.** The conversion section — a playable build outranks a mailing list |
| 03 | Gameplay | 4 cards: chair, calls, exam, endings | Endings card carries the three-outcome framing; closes on a line marking the demo as a slice of five nights |
| 04 | Gallery | 4 screenshots, lightbox on click | Ship with 4; more is padding |
| 05 | Follow | Store + social pills | Email capture cut — see §10.5 |
| 06 | Footer | Studio, copyright, content notice | |

---

## 6. Video pipeline

The teaser is the most important asset on the page and the easiest one to get wrong.

### Encode

Master file in, two web-ready outputs out. Run from `assets/video/`:

```bash
# H.264 MP4 — universal fallback, plays everywhere
ffmpeg -i master.mov -vf "scale=1920:-2" \
  -c:v libx264 -profile:v high -crf 23 -preset slow -pix_fmt yuv420p \
  -movflags +faststart -c:a aac -b:a 128k teaser.mp4

# VP9 WebM — ~30% smaller where supported
ffmpeg -i master.mov -vf "scale=1920:-2" \
  -c:v libvpx-vp9 -crf 33 -b:v 0 -row-mt 1 \
  -c:a libopus -b:a 96k teaser.webm

# Poster frame (pick a timestamp with a strong composition)
ffmpeg -i teaser.mp4 -ss 00:00:03 -frames:v 1 -q:v 2 ../img/poster.jpg
ffmpeg -i ../img/poster.jpg -c:v libwebp -quality 82 ../img/poster.webp
```

`-movflags +faststart` is not optional — without it the browser must download the whole file before the first frame.

### The autoplay loop

The hero uses a **short, silent** loop, not the full trailer. Browsers only autoplay muted video.

```bash
# ~20s silent loop for the hero, audio stripped
ffmpeg -i master.mov -t 20 -an -vf "scale=1280:-2" \
  -c:v libx264 -crf 26 -preset slow -pix_fmt yuv420p -movflags +faststart loop.mp4
```

Click/tap on the loop → opens the full trailer with sound (inline `<video controls>` or YouTube per `SITE.video.youtubeUrl`).

- [ ] Honor `prefers-reduced-motion`: serve the poster image, not the loop.
- [ ] Serve the poster only on mobile data-saver / small screens.

### Where the video lives

⚠️ **Decide before the first video commit.** Binary video in git history is permanent and bloats every clone.

| Option | Verdict |
|---|---|
| Commit directly to repo | Fine **only** if final files stay under ~20 MB total. GitHub hard-limits single files at 100 MB and Pages sites at ~1 GB. Every re-encode adds a new copy to history forever. |
| Git LFS | Adds a bandwidth quota to manage. Reasonable if we expect many re-encodes. |
| YouTube embed | Zero hosting cost, free CDN, but a third-party player frame and a privacy/consent consideration. |
| **Recommended** | Self-host the small silent loop in-repo (a few MB); put the **full trailer on YouTube** and link out. Best of both. |

---

## 7. Deployment

**Target: GitHub Pages**, deploying from the `main` branch. Chosen because the repo is already on GitHub for cross-device access, it's free, it's HTTPS by default, and for a no-build static site the repo *is* the artifact — there is nothing to compile, so a CI pipeline would be ceremony.

### One-time setup

```bash
# 1. Authenticate (interactive — opens a browser or takes a token)
gh auth login

# 2. Create the remote and push. Public is required for Pages on free accounts.
cd ~/projects/virtual-assistant-site
gh repo create virtual-assistant-site --public --source=. --remote=origin --push

# 3. Turn on Pages, serving from the repo root of main
gh api -X POST repos/:owner/virtual-assistant-site/pages \
  -f "source[branch]=main" -f "source[path]=/"
```

Or via the web UI: **Settings → Pages → Source: Deploy from a branch → `main` / `(root)`**.

Live at `https://<username>.github.io/virtual-assistant-site/` within a minute or two.

### Every deploy after that

```bash
git add -A && git commit -m "..." && git push
```

That's the whole pipeline. Pages rebuilds on push.

### Notes

- **`.nojekyll`** — an empty file at the repo root. Without it GitHub runs the content through Jekyll, which silently ignores files and folders starting with `_`. Commit it before the first deploy.
- **Relative paths only.** The site is served from a subpath (`/virtual-assistant-site/`), so `/css/style.css` will 404. Use `css/style.css`. A custom domain removes this constraint — but write relative paths from day one so the move is free.
- **Cache busting.** Pages sets a 10-minute CDN cache. When swapping an asset in place, bump a query string: `style.css?v=3`.
- **Custom domain** (optional, later): add a `CNAME` file containing the bare domain, point DNS `A` records at GitHub's four Pages IPs (or `CNAME` to `<username>.github.io` for a subdomain), then tick **Enforce HTTPS**.

### Alternative

If we later want deploy previews on pull requests or a serverless endpoint for the email form, **Cloudflare Pages** or **Netlify** both import a GitHub repo and deploy it unchanged — no lock-in from this choice.

---

## 8. Build phases

### Phase 1 — Skeleton
- [x] `index.html` with all 7 sections, semantic landmarks, real draft copy from the wireframe
- [x] `css/tokens.css` with the provisional palette
- [x] `css/style.css` — layout via flex/grid + `gap`; no hex codes
- [x] `.nojekyll`, `.gitignore`, `README.md`
- [x] Verify with Live Server

### Phase 2 — Config layer
- [x] `js/site.config.js` with every key from §4b
- [x] `js/hydrate.js` + `data-site` attributes wired through the HTML
- [x] Confirm the page is fully readable with JS disabled

### Phase 3 — Assets
- [x] Self-host fonts as `woff2` + `@font-face` — Space Grotesk (display) / Source Serif 4 (body) / JetBrains Mono (mono), resolving open decision #8
- [ ] Encode teaser per §6 — blocked, no master footage exists yet. **The hero ships showing the fallback and swaps the video in only on `loadedmetadata`** (2026-08-01) — it used to ship the video and fall back on `error`, which left an empty black box whenever the files were merely missing rather than broken. Dropping the encoded files into `assets/video/` is now the entire change
- [ ] Screenshots exported as WebP, `width`/`height` set on every `<img>` — blocked, the demo has no captured screenshots yet; gallery ships with captioned placeholder tiles. **This is the weakest part of the page**: a demo landing page with no images of the game converts badly, and the demo is finished, so the shots are capturable today
- [x] Favicon + `og:image` (1200×630) + Twitter card meta — provisional branded card, not final art direction

### Phase 4 — Polish
- [x] Scroll-reveal on section entry, gated behind `prefers-reduced-motion`
- [x] Gallery lightbox — keyboard accessible (native `<dialog>`), focus trapped, `Esc` closes
- [x] Visible `:focus-visible` state on every interactive element
- [ ] Mobile pass at 360px, 768px, 1440px — responsive CSS is in place but unverified in a real browser (no browser available in the dev environment that built this)

### Phase 5 — Ship
- [ ] Lighthouse ≥ 95 on Performance and Accessibility — untestable in the dev environment that built this (no Chrome/Lighthouse available)
- [x] Page weight under 2 MB excluding video (~276 KB currently)
- [ ] Test in Chrome, Firefox, Safari (iOS Safari especially — autoplay rules are strictest there)
- [ ] Deploy per §7 — **was ticked in error.** The push happened; the site never served. The repo is private and Pages requires public on a free plan, so the URL has always returned "Site not found". Verified 2026-08-01

### Phase 6 — Demo launch (2026-08-01)
- [x] Reposition the page around the demo — nav/hero/follow CTAs, new §02a Demo section, "wishlist a future game" copy retired
- [x] Fix the exam to match the game (open decision #9)
- [x] Cut the email form (open decision #5) — markup, config key and CSS all removed, not just hidden
- [ ] **Set `links.itch`** — the only thing standing between this page and a working download button
- [ ] Capture demo screenshots and drop them into the gallery
- [ ] Reset the demo build's debug flags before export — see the note below

---

## 9. Story guardrails

The page markets the premise. It does **not** market the reveal.

**Stays off the site entirely:** Maria's pregnancy and abortion, the suppressed memories, the demon, the abduction mechanic, and the nature of the antagonist. None of it appears in copy, alt text, HTML comments, meta description, or filenames.

**The page may imply:** she is not alone; Vera is not straightforwardly benign; the outcome is not guaranteed.

Given the real subject matter, ship a content notice before launch — a discreet footer line ("Contains themes some players may find distressing") and a fuller list on the store page. This is standard for the genre and worth getting right rather than retrofitting.

---

## 10. Open decisions

Blocking items are marked. Everything else can ship as a placeholder.

| # | Question | Status |
|---|---|---|
| 1 | Studio / developer name | ✅ **JGalman Studio** — in `site.config.js` + `og:site_name` |
| 2 | Release platform(s) | ✅ **itch.io**, free, Windows. 🔴 **The URL itself is still unset** — `links.itch` is `null`, so all four CTAs render disabled as "coming soon". One line to fill |
| 3 | Release window | ✅ Not stated. The demo is the offer; `game.releaseWindow` stays `null` and the line hides itself |
| 4 | Which socials actually exist | ⬜ All `null` → "coming soon" pills. Flip on individually as they appear |
| 5 | Email capture provider | ✅ **Cut for v1.** The form, its config key and its CSS are deleted — a playable demo's own store page follows people better than a mailing list nobody has a reason to join yet |
| 6 | Contact email | ⬜ None given; the footer's contact anchor was removed rather than left as a placeholder. Set `studio.email` to bring it back |
| 7 | Dark-only, or both themes? | ✅ **Dark-only** — `tokens.css` has no light block and `html { color-scheme: dark }` declares it. A horror game committing to one world |
| 8 | Typeface pair | ✅ Space Grotesk / Source Serif 4 / JetBrains Mono, self-hosted woff2 |
| 9 | What exam is she studying for? | ✅ **A college scholarship exam**, sat the Saturday after the week. Not a decision after all — the game already answered it (`StudyManager`), and the site said "entrance exam" for weeks while the game said otherwise. Fixed 2026-08-01 |
| 10 | Custom domain, or `github.io` subpath? | ⬜ Subpath for now. Every path in the repo is relative, so the move stays free |

**The live blocker is item 2's URL.** Everything else on this page either has an answer or degrades honestly without one.

---

## 11. The demo build (cross-repo note)

The build this page links to lives in the **`virtual-assistant`** repo, branch **`demo-v1`** (`40e697c`, "demo version 1 complete"), gated by `AppConfig.IS_DEMO = true`: three nights, ending on the Day-3 reveal. Exported from the Godot editor — Windows Desktop is the only preset in `export_presets.cfg`, which is why this page says Windows.

**Two debug values are still set to non-shipping numbers** in `scripts/AppConfig.gd`, both on that repo's own "reset before shipping" list. Neither breaks the build, and both change how a first-time player experiences it:

| Const | Currently | Ships at | Why it matters for a demo specifically |
|---|---|---|---|
| `TUTORIAL_ENABLED` | `false` | `true` | Turns off the entire Day-1 onboarding — the opening help card and every desktop spotlight. The demo is the first thing anyone ever plays; this is exactly the audience the tutorial exists for |
| `MISTAKE_THRESHOLD` | `5` | 10–25 | Mistakes before Maria is fired. At 5, a player still learning the intake cards can be fired inside the first night — and the firing ending is not what a demo should be showing off |

Check both before exporting. The other flags on that list (`START_WEEKDAY`, `DEBUG_START_NIGHTMARE`, `DEBUG_SPAWN`, `CALL_PACE`, `FIRE_IMMEDIATELY`) are already at shipping values.

---

## 12. Local development

```bash
cd ~/projects/virtual-assistant-site

# Option A — VS Code: right-click index.html → "Open with Live Server"

# Option B — no extension needed:
python3 -m http.server 8000
# → http://localhost:8000
```

Do not open `index.html` via `file://` once `site.config.js` is in play — ES module imports are blocked under that protocol. Always use a server.
