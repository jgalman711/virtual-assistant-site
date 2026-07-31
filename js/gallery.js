/* ============================================================================
   Screenshots: graceful absence, then a lightbox.

   No real captures exist yet. Rather than ship broken image icons or hardcode a
   placeholder that has to be torn out later, each <figure> collapses to its own
   captioned placeholder when its file 404s. Dropping real files into
   assets/img/shots/ is then the entire change — no markup edit, no config.

   The lightbox is a native <dialog>: focus trapping and Esc-to-close come free,
   with no library and no focus-management code to get wrong.
   ========================================================================= */

(() => {
  const figures = [...document.querySelectorAll('.shot')];
  const dialog  = document.getElementById('lightbox');
  const dImg    = document.getElementById('lightbox-img');
  const dCap    = document.getElementById('lightbox-cap');
  const closeBtn = dialog?.querySelector('.lightbox-close');

  figures.forEach((fig) => {
    const img = fig.querySelector('img');
    const cap = fig.querySelector('figcaption');
    if (!img) return;

    const markMissing = () => {
      fig.classList.add('is-missing');
      img.remove();                       // stops the broken-image glyph
    };

    // complete && naturalWidth === 0 catches a file that already failed before
    // this script ran — the error event has been and gone by then.
    if (img.complete && img.naturalWidth === 0) markMissing();
    else img.addEventListener('error', markMissing, { once: true });

    if (!dialog) return;
    fig.addEventListener('click', () => {
      if (fig.classList.contains('is-missing')) return;   // nothing to enlarge
      dImg.src = img.currentSrc || img.src;
      dImg.alt = img.alt;
      dCap.textContent = cap ? cap.textContent : '';
      dialog.showModal();
    });
    // The figure is only interactive once it has something to show.
    fig.tabIndex = 0;
    fig.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fig.click(); }
    });
  });

  if (!dialog) return;
  closeBtn?.addEventListener('click', () => dialog.close());
  // Click the backdrop (i.e. the dialog element itself, outside its content).
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => { dImg.src = ''; });
})();
