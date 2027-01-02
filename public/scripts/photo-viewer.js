// Keep photo links functional without JavaScript or native dialog support.
(() => {
  const viewer = document.querySelector('.photo-viewer');
  if (!viewer || typeof viewer.showModal !== 'function') return;

  const photo = viewer.querySelector('img');
  const caption = viewer.querySelector('figcaption');
  const closeButton = viewer.querySelector('.photo-viewer-close');
  if (!photo || !caption || !closeButton) return;

  let opener;
  let previousOverflow;
  document.querySelectorAll('a[data-photo]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey ||
          event.ctrlKey || event.altKey || event.shiftKey || viewer.open) return;
      const thumbnail = link.querySelector('img');
      if (!thumbnail) return;
      photo.src = link.href;
      photo.alt = thumbnail.alt;
      caption.textContent = link.closest('figure')?.querySelector('figcaption')?.textContent ?? '';
      try {
        viewer.showModal();
      } catch {
        return; // The original image link still works.
      }
      event.preventDefault();
      opener = link;
      previousOverflow = document.documentElement.style.overflow;
      document.documentElement.style.overflow = 'hidden';
    });
  });

  closeButton.addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
  // Native dialogs also close with Escape and keep keyboard focus inside.
  viewer.addEventListener('close', () => {
    document.documentElement.style.overflow = previousOverflow ?? '';
    photo.removeAttribute('src');
    if (opener) opener.focus({ preventScroll: true });
    opener = undefined;
  });
})();
