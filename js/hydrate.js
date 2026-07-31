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
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', hydrate);
} else {
  hydrate();
}
