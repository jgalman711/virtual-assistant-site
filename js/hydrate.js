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

  const signupForm = document.querySelector('.signup');
  if (signupForm) {
    if (SITE.newsletter.endpoint) {
      signupForm.setAttribute('action', SITE.newsletter.endpoint);
    } else {
      signupForm.remove();
    }
  }

  const watchCta = document.querySelector('[data-video-cta]');
  if (watchCta && SITE.video.youtubeUrl) {
    watchCta.href = SITE.video.youtubeUrl;
    watchCta.target = '_blank';
    watchCta.rel = 'noopener';
  }

  const video = document.getElementById('teaser');
  const videoFallback = document.getElementById('video-fallback');
  if (video && videoFallback) {
    video.addEventListener('error', () => {
      video.hidden = true;
      videoFallback.hidden = false;
    });
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', hydrate);
} else {
  hydrate();
}
