# Virtual Assistant — Website Build Plan

One-page **diegetic** site for the game **Virtual Assistant** — the page is a DataDesk terminal, and VERA is the one talking.

- **Status:** Pages is enabled and the URL serves (200). The live build is still the old marketing page — the redesign is committed locally and **deliberately unpushed** pending review. Blocking launch: the itch.io URL (§10.2).
- **Wireframe:** [`docs/wireframe.html`](docs/wireframe.html) — **obsolete.** It describes the marketing page this replaced. Kept only as a record of that direction.
- **Last updated:** 2026-08-01

---

## 1. What we're building

**The site is a piece of the fiction, not an advert for it.** It presents as OmniCorp's DataDesk — the employer software Maria works inside all week — with VERA, the clinic's AI assistant, addressing the visitor directly *as Maria*. It is short, drab, ambiguous and quietly wrong.

Three rules, in priority order:

1. **Stay in character.** VERA speaks; nothing else does. No marketing voice anywhere in the visible page.
2. **Say less than feels comfortable.** Ambiguity is the product. If a line explains something, cut it.
3. **Still be usable.** A visitor must be able to work out that this is a game and get to the demo. That job is carried by the work-order card and one plain line in the status bar — see the note below.

### The one concession, and why it exists

A fully in-character page has a real failure mode: a stranger who arrives from a link has no way to tell this is a game rather than a broken corporate login, and leaves. So exactly two things speak plainly:

- **The status bar's last line** — *"Virtual Assistant — a horror game by JGalman Studio"* plus the content notice. Small, dim, mono, bottom of the page. It is the only non-diegetic sentence on screen.
- **`<head>` metadata** — title, description, OG/Twitter cards. None of it renders on the page, and it is what search results and link previews show. Keeping it factual costs the fiction nothing.

Everything else stays in character. If the fiction and findability ever conflict again, resolve it in metadata rather than by adding marketing copy to the page.

### Non-goals

- No multi-page site, no blog, no CMS.
- No cast/character section — the reveal stays in the game.
- No live camera-feed motif. Maria works from home; there is no surveillance system in this story.
- No framework, no bundler, no `node_modules` in the deploy output.
- No cast/character reveals beyond what §9 permits.

> **Reversed 2026-08-01:** screenshots, a trailer and a wishlist CTA were briefly cut as non-goals during the terminal build, then added back — a game site needs them, and the DataDesk *theme* accommodates them fine where a DataDesk *replica* could not. They are framed in VERA's voice ("Orientation footage", "The workstation") rather than as marketing furniture.

---

## 2. Stack

Plain HTML + CSS + JS. No build step.

**Why:** the page is one document, one stylesheet and three small scripts. A bundler would add a toolchain to maintain and buy us nothing — the deploy artifact is the source. Anyone can open `index.html` and see the site. Node is installed for tooling only (formatters, optional local server), never as a runtime dependency of the page.

| Concern | Tool |
|---|---|
| Editing / live reload | VS Code + Live Server extension (installed) |
| Formatting | Prettier (installed) |
| Version control | git + `gh` CLI 2.96.0 (installed) |
| Hosting | GitHub Pages (see §7) |

---

## 3. Repo structure

```
virtual-assistant-site/
├── index.html              # the entire page
├── css/
│   ├── tokens.css          # ← the DataDesk palette, lifted from UITheme.gd
│   └── style.css           # layout. Consumes tokens, defines no raw colours.
├── js/
│   ├── site.config.js      # ← one value: the itch URL
│   ├── hydrate.js          # applies it to the DOM
│   └── glitch.js           # the corruption layer
├── assets/
│   ├── fonts/              # Atkinson Hyperlegible (the game's own UI face) + JetBrains Mono
│   └── img/                # favicons, og-image, studio logo
├── docs/wireframe.html     # obsolete — the marketing page this replaced
├── .nojekyll
├── .gitignore
├── PLAN.md
└── README.md
```

**Hard rule, still in force:** `style.css` must never contain a hex code. Every colour resolves through a token.

---

## 4. Configuration — the two swap-in points

The whole point: when real values arrive, we edit **two files**, not twenty.

### 4a. Colours and type → `css/tokens.css`

**These are not design choices — they are copied from the game.** `tokens.css` mirrors `UITheme.gd`'s `COLOR_DD_*` block so the page and the in-game app are the same software:

| Token | Value | UITheme source |
|---|---|---|
| `--dd-titlebar` | `#0a0d14` | `COLOR_DD_TITLEBAR` |
| `--dd-sidebar` | `#0c1220` | `COLOR_DD_SIDEBAR` |
| `--dd-card` | `#111828` | `COLOR_DD_CARD` |
| `--dd-row` / `--dd-row-hover` | `#0f1826` / `#16213a` | `COLOR_DD_ROW*` |
| `--dd-primary` | `#4e7c97` | `COLOR_DD_PRIMARY` — the one brand hue |
| `--dd-accent` | `#a1c5db` | `dd_accent(1.0)`, computed |
| `--dd-tile` | `#354f5e` | `dd_tile(0.0)`, computed |
| `--dd-lock-bg` / `--dd-lock-fg` | `#191e2d` / `#3d4a5c` | `COLOR_DD_LOCK_*` |
| `--dd-cta-bg` | `#f1f5f9` | `COLOR_DD_RESUME_BG` — the one bright element in the whole app |
| `--glitch` / `--horror` | `#39ff14` / `#6b0000` | intrusions only |

`dd_accent` and `dd_tile` are GDScript functions; their outputs were computed once and inlined. **If `COLOR_DD_PRIMARY` ever changes in the game, all three derived values here need recomputing together.**

UITheme's own instruction applies to this page too: *keep it drab* — the glitch green and the crimson only land as intrusions if everything around them is boring.

**Type:** Atkinson Hyperlegible (`FONT_UI`) is copied from `virtual-assistant/fonts/` — the actual face DataDesk renders in, self-hosted as TTF since there is no woff2 conversion tooling in the dev environment. JetBrains Mono stands in for the game's DejaVu Sans Mono (343 KB, too heavy for web; JetBrains was already in the repo as a 31 KB woff2 and reads close enough).


### 4b. The one live value → `js/site.config.js`

The config used to hold studio name, tagline, video paths and five store links. The redesign deleted every section that read them. What remains:

```js
export const SITE = { links: { itch: null } };
```

`null` renders the work order as **LOCKED** — which is a coherent thing for DataDesk to show, so the page is honest with or without the URL. The card ships with `is-pending` in the HTML and `hydrate.js` *removes* it once a URL exists, so the no-JS state is the locked one rather than a bright button that goes nowhere.

---

## 5. Page structure

One page, one column, no nav. In reading order:

| Section | Content | Notes |
|---|---|---|
| Masthead | Wordmark + `OmniCorp · Overnight Staffing` | Two mono lines and a hairline. Sets the employer's voice before anything else |
| Hero | VERA's byline, *"The position is remote. The hours are nights."*, the pitch, then the turn | The turn line — *"You will not be alone in it."* — gets its own beat |
| Orientation footage | The trailer | Ships showing a placeholder; the video replaces it only on `loadedmetadata` (§6) |
| The work | The premise, as a job description | |
| What is expected of you | Four employment terms | Three reasonable, then *"If you hear something in the room, it is nothing. Continue."* |
| The workstation | Four screenshots + lightbox | Each degrades to `NO IMAGE ON FILE` until its file exists (§6a) |
| Evaluation period | Demo CTA + Steam wishlist | The demo is the primary action; wishlist is secondary and styled as such |
| Footer | Studio logo, the one plain sentence | |

**Buttons say what they do; VERA narrates around them.** "Wishlist on Steam" is legible as itself — the surrounding copy carries the character. Burying a store action inside the fiction would cost conversions for no gain.

**The theme is DataDesk, not a replica of it.** Borrowed: the `COLOR_DD_*` palette, uppercase mono labels, hairline section rules, the steel-blue accent, and the single bright CTA colour used exactly once. Deliberately *not* borrowed: window chrome, sidebar, fake nav, user block, status bar — those make it a fake application rather than a site the same company would have built.

---

## 6. Media — trailer and screenshots

Neither exists yet. Both are wired so that **dropping the file in is the entire change** — no markup edit, no config, no placeholder to tear out.

### 6a. How absence is handled

| Asset | Expected path | Until it exists |
|---|---|---|
| Trailer | `assets/video/teaser.webm` + `.mp4`, poster `assets/img/poster.webp` | The block shows `ORIENTATION FOOTAGE · NOT YET AVAILABLE` on a hatched panel |
| Screenshots | `assets/img/shots/shot-01.webp` … `shot-04.webp`, 16:9 | Each tile shows `NO IMAGE ON FILE`, holding its frame so the grid never collapses |

The trailer ships **hidden** and is revealed on `loadedmetadata` — not hidden on `error`. That distinction matters: with files merely missing, browsers often never fire `error` at all, which is how the old build ended up rendering an empty black box.

Screenshots use the mirror of that: `js/gallery.js` listens for `error`, and also checks `img.complete && img.naturalWidth === 0` for a file that already failed *before* the script ran, when the event has been and gone.

If a YouTube trailer exists, set `links.youtube` and the placeholder becomes a link out to it. **Deliberately a link, never an embedded iframe** — an embed loads third-party code and sets cookies for every visitor whether or not they ever press play.

### 6b. Encoding, when footage exists

```bash
ffmpeg -i master.mov -vf "scale=1920:-2" -c:v libx264 -profile:v high -crf 23 \
  -preset slow -pix_fmt yuv420p -movflags +faststart -c:a aac -b:a 128k teaser.mp4

ffmpeg -i master.mov -vf "scale=1920:-2" -c:v libvpx-vp9 -crf 33 -b:v 0 \
  -row-mt 1 -c:a libopus -b:a 96k teaser.webm
```

`-movflags +faststart` is not optional — without it the browser downloads the whole file before the first frame.

**Where the video lives:** self-host only if the final files stay under ~20 MB total (GitHub caps single files at 100 MB and Pages sites at ~1 GB, and every re-encode adds a permanent copy to git history). Otherwise put it on YouTube and set `links.youtube`.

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
- [x] ~~Capture demo screenshots~~ — moot, the gallery is gone (Phase 7)
- [ ] Reset the demo build's debug flags before export — see §11

### Phase 7 — Diegetic rebuild (2026-08-01)

The marketing page was replaced outright: the site is now DataDesk, spoken by VERA. See §1.

- [x] Rebuild `tokens.css` on the game's real `COLOR_DD_*` palette (§4a)
- [x] Rebuild the page as one DataDesk screen — titlebar, sidebar, greeting, stat row, work order, notices, status bar (§5)
- [x] Rewrite all visible copy in VERA's voice; two notices are verbatim from the game's script
- [x] Add the corruption layer (§8a) — scramble, value flip, RGB tear, jitter, dropout
- [x] Add the screen simulation — scanlines, grain, vignette, mirroring `monitor_panel.gdshader`
- [x] Delete what the redesign made dead: hero video, premise, gameplay cards, gallery + lightbox, follow pills, scroll-reveal, and every config key nothing read
- [x] Ship the work order **locked by default** so the no-JS state is honest (§4b)
- [ ] **Unreviewed in a real browser.** No browser exists in the dev environment that built this — the layout, the fonts and every glitch effect are unverified against an actual render

### 8a. The corruption layer — constraints, not decoration

`js/glitch.js` is paced like the game's `AmbientDirector`: every effect runs on its own randomised clock, several seconds apart, so a visitor can never learn a rhythm. Nothing is on a fixed interval.

It works inside two hard constraints, and **both must survive any future edit**:

1. **No strobing.** Every effect is small-amplitude and lasts a few hundred milliseconds; nothing flashes the full viewport. Rapidly flashing pages are a real seizure risk. The page is meant to unsettle people, not hurt them.
2. **`prefers-reduced-motion` disables the whole layer.** The script returns before doing anything, and the CSS neutralises every glitch class. The page must still say everything it says with zero motion.

It also idles while the tab is hidden — a page glitching to itself in a background tab is wasted battery and nothing else.

| Effect | What it does | Gap |
|---|---|---|
| Scramble | Corrupts a minority of characters in a line, then settles back. The word stays readable underneath, which is worse than replacing it | 5–13 s |
| Value flip | A stat shows a different number, then corrects itself. Only "Prior operators" is wired to it | 7–17 s |
| RGB tear | Green/red split on one line | 9–21 s |
| Jitter | The game's own `dd_jitter` tell — a brief decaying shake of the whole surface | 14–34 s |
| Dropout | Very brief desaturation dip | 26–62 s |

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
| 3 | Release window | ✅ Not stated. VERA says *"Five nights are scheduled. Three have been released for evaluation."* and nothing more |
| 4 | Which socials actually exist | ✅ **Moot.** The follow row is gone; the page has one link |
| 5 | Email capture provider | ✅ **Cut.** Form, config key and CSS all deleted |
| 6 | Contact email | ✅ **Moot.** No footer to put it in. A contact address belongs on the itch page |
| 7 | Dark-only, or both themes? | ✅ **Dark-only** — `tokens.css` has no light block and `html { color-scheme: dark }` declares it. A horror game committing to one world |
| 8 | Typeface pair | ✅ **Changed by Phase 7** to Atkinson Hyperlegible + JetBrains Mono — the game's own faces (§4a). Space Grotesk and Source Serif 4 are deleted |
| 9 | What exam is she studying for? | ✅ **A college scholarship exam**, sat the Saturday after the week. Not a decision after all — the game already answered it (`StudyManager`), and the site said "entrance exam" for weeks while the game said otherwise. Fixed 2026-08-01 |
| 10 | Custom domain, or `github.io` subpath? | ⬜ Subpath for now. Every path in the repo is relative, so the move stays free |

**The live blocker is item 2's URL.** Everything else either has an answer or degrades honestly without one.

**New open question from Phase 7:** `assets/img/og-image.png` is the old marketing card and no longer matches the site it previews. A link to this page currently unfurls in the wrong visual language. Replacing it with something in DataDesk's palette — or with a frame of the terminal itself — is worth doing before the page is shared anywhere.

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
