/* ============================================================================
   The corruption layer.

   Paced like the game's AmbientDirector: everything runs on its own randomised
   clock, several seconds apart, so a visitor can never learn a rhythm. Nothing
   here is ever on a fixed interval.

   Two constraints it deliberately works inside:

   1. No strobing. Every effect is small-amplitude and lasts a few hundred
      milliseconds, and nothing flashes the full viewport. Rapidly flashing
      pages are a genuine seizure risk, and this one is meant to unsettle
      people, not hurt them.
   2. prefers-reduced-motion switches the whole thing off. The page has to
      still say what it says with no motion at all.

   It also idles while the tab is hidden — a page glitching to itself in a
   background tab is just wasted battery.
   ========================================================================= */

(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reduced.matches) return;

  const app = document.getElementById('app');
  if (!app) return;

  const GLYPHS = '▓▒░█▚▞╳/\\|_~^¬×0123456789ABCDEF';
  const rand = (min, max) => min + Math.random() * (max - min);
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const glyph = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)];

  let hidden = false;
  document.addEventListener('visibilitychange', () => { hidden = document.hidden; });

  /** Run `fn` forever on a fresh random gap each time. Skips while hidden, so
   *  a backgrounded tab doesn't queue up a burst for when it returns. */
  function loop(fn, minGap, maxGap) {
    const tick = () => {
      if (!hidden) fn();
      setTimeout(tick, rand(minGap, maxGap));
    };
    setTimeout(tick, rand(minGap, maxGap));
  }

  /* --- text scramble: a few characters corrupt, then settle back ---------- */

  const scrambleTargets = [...document.querySelectorAll('[data-glitch-text]')];
  scrambleTargets.forEach((el) => { el.dataset.glitchOriginal = el.textContent; });

  function scramble(el) {
    const original = el.dataset.glitchOriginal;
    if (!original || el.dataset.glitchBusy) return;
    el.dataset.glitchBusy = '1';

    const chars = [...original];
    // Corrupt a minority of characters — the word stays readable underneath,
    // which is more unsettling than replacing it outright.
    const count = Math.max(1, Math.round(chars.length * rand(0.12, 0.3)));
    const slots = new Set();
    while (slots.size < count) {
      const i = Math.floor(Math.random() * chars.length);
      if (chars[i].trim()) slots.add(i);
      if (slots.size >= chars.length) break;
    }

    let frame = 0;
    const frames = Math.round(rand(4, 8));
    const id = setInterval(() => {
      if (frame >= frames) {
        clearInterval(id);
        el.textContent = original;
        delete el.dataset.glitchBusy;
        return;
      }
      const out = [...original];
      slots.forEach((i) => { out[i] = glyph(); });
      el.textContent = out.join('');
      frame += 1;
    }, 55);
  }

  /* --- stat value flips to a wrong number, then corrects itself ----------- */

  const valueTargets = [...document.querySelectorAll('[data-glitch-values]')];
  valueTargets.forEach((el) => { el.dataset.glitchOriginal = el.textContent; });

  function flipValue(el) {
    if (el.dataset.glitchBusy) return;
    el.dataset.glitchBusy = '1';
    const options = el.dataset.glitchValues.split('|').filter((v) => v !== el.dataset.glitchOriginal);
    if (!options.length) { delete el.dataset.glitchBusy; return; }

    el.textContent = pick(options);
    el.classList.add('dd-scramble');
    setTimeout(() => {
      el.textContent = el.dataset.glitchOriginal;
      el.classList.remove('dd-scramble');
      delete el.dataset.glitchBusy;
    }, rand(220, 700));
  }

  /* --- RGB tear on a single line ----------------------------------------- */

  function tear(el) {
    if (!el || el.dataset.glitchBusy) return;
    el.dataset.glitchBusy = '1';
    el.dataset.glitchCopy = el.textContent;
    el.classList.add('is-tear');
    setTimeout(() => {
      el.classList.remove('is-tear');
      delete el.dataset.glitchCopy;
      delete el.dataset.glitchBusy;
    }, rand(140, 340));
  }

  /* --- whole-surface tells ------------------------------------------------ */

  function jitter() {
    app.classList.add('is-jitter');
    setTimeout(() => app.classList.remove('is-jitter'), 460);
  }

  function dropout() {
    app.classList.add('is-dropout');
    setTimeout(() => app.classList.remove('is-dropout'), 220);
  }

  /* --- clocks ------------------------------------------------------------- */

  const tearTargets = [
    document.querySelector('.dd-greeting h1'),
    ...document.querySelectorAll('.dd-log li > [data-glitch-text]'),
  ].filter(Boolean);

  if (scrambleTargets.length) loop(() => scramble(pick(scrambleTargets)), 5200, 13000);
  if (valueTargets.length)    loop(() => flipValue(pick(valueTargets)),   7000, 17000);
  if (tearTargets.length)     loop(() => tear(pick(tearTargets)),         9000, 21000);
  loop(jitter,  14000, 34000);
  loop(dropout, 26000, 62000);

  // Turning reduced-motion on mid-visit stops everything still pending.
  reduced.addEventListener('change', (e) => { if (e.matches) location.reload(); });
})();
