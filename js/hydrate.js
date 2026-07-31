import { SITE } from './site.config.js';

function resolve(path) {
  return path.split('.').reduce((acc, key) => (acc == null ? acc : acc[key]), SITE);
}

// The HTML carries real, readable content on its own; this only fills in links.
// With JS off or broken the page still says everything it says — the work order
// just stays looking locked, which is exactly what it looks like when the URL
// isn't set anyway.
function hydrate() {
  document.querySelectorAll('[data-site]').forEach((el) => {
    const value = resolve(el.dataset.site);

    if (el.tagName === 'A') {
      if (value) {
        el.href = value;
        el.classList.remove('is-pending');
        el.removeAttribute('aria-disabled');
      } else {
        el.classList.add('is-pending');
        el.setAttribute('aria-disabled', 'true');
      }
    } else if (value != null) {
      el.textContent = value;
    }
  });

  // The trailer ships showing its fallback; the video only replaces it once the
  // browser confirms it can actually play something. Missing files, an
  // unsupported codec and a blocked request all leave the placeholder up —
  // which, if links.youtube is set, is a live link to the trailer instead.
  const video = document.getElementById('trailer');
  const fallback = document.getElementById('trailer-fallback');
  if (video && fallback) {
    video.addEventListener('loadedmetadata', () => {
      video.hidden = false;
      fallback.hidden = true;
    }, { once: true });
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', hydrate);
} else {
  hydrate();
}
