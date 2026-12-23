// Blog photos: click a cropped thumbnail to see the whole picture.
// Without JavaScript the links simply open the image file.
(() => {
  const links = Array.from(document.querySelectorAll('a[data-lightbox]'));
  const box = document.createElement('dialog');
  if (!links.length || !box.showModal) return;

  box.className = 'lightbox';
  box.setAttribute('aria-label', 'Photo viewer');
  box.innerHTML = `
    <img alt="">
    <button type="button" class="lightbox-prev" aria-label="Previous photo">&larr;</button>
    <button type="button" class="lightbox-next" aria-label="Next photo">&rarr;</button>
    <button type="button" class="lightbox-close" aria-label="Close">&times;</button>`;
  document.body.appendChild(box);

  const img = box.querySelector('img');
  let current = 0;
  const show = i => {
    current = (i + links.length) % links.length;
    img.src = links[current].href;
    img.alt = links[current].querySelector('img').alt;
  };

  links.forEach((link, i) => link.addEventListener('click', e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return; // open in a new tab as usual
    e.preventDefault();
    show(i);
    box.showModal();
  }));
  box.querySelector('.lightbox-prev').addEventListener('click', () => show(current - 1));
  box.querySelector('.lightbox-next').addEventListener('click', () => show(current + 1));
  // Anywhere else (backdrop, picture, close button) dismisses it.
  box.addEventListener('click', e => {
    if (!e.target.closest('.lightbox-prev, .lightbox-next')) box.close();
  });
  box.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });
})();
