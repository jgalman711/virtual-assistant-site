import { SITE } from './site.config.js';

function resolve(path) {
  return path.split('.').reduce((acc, key) => (acc == null ? acc : acc[key]), SITE);
}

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

  // The markup ships showing the fallback; the video only replaces it once the
  // browser confirms it can actually play something. Missing files, an
  // unsupported codec and a blocked request all leave the placeholder up.
  const video = document.getElementById('teaser');
  const videoFallback = document.getElementById('video-fallback');
  if (video && videoFallback) {
    video.addEventListener('loadedmetadata', () => {
      video.hidden = false;
      videoFallback.hidden = true;
    }, { once: true });
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', hydrate);
} else {
  hydrate();
}
