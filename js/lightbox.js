const captions = [
  '01 — the desk, night one',
  '02 — study break, exam prep',
  '03 — incoming call',
  '04 — chair turned, ???',
];

const dialog = document.getElementById('lightbox');
const caption = document.getElementById('lightbox-caption');

document.querySelectorAll('[data-shot]').forEach((button) => {
  button.addEventListener('click', () => {
    caption.textContent = captions[Number(button.dataset.shot)];
    dialog.showModal();
  });
});

dialog.querySelector('.lightbox-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});
