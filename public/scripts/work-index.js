(() => {
  const index = document.querySelector('[data-work-index]');
  if (!index) return;
  const compact = window.matchMedia('(max-width: 900px)');
  function adapt() { index.open = !compact.matches; }
  adapt();
  compact.addEventListener?.('change', adapt);
  index.addEventListener('click', event => {
    const anchor = event.target.closest?.('a[href^="#"]');
    if (anchor && compact.matches) index.open = false;
  });
  const jumps = [...index.querySelectorAll('a[href^="#"]')];
  if (!jumps.length) return;
  const targets = jumps.map(link => document.getElementById(link.hash.slice(1)));
  let frame = 0;
  function highlight() {
    frame = 0;
    let current = 0;
    targets.forEach((target, i) => {
      if (target && target.getBoundingClientRect().top <= 120) current = i;
    });
    jumps.forEach((link,i) => {
      if (current === i) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
  }
  highlight();
  window.addEventListener('scroll', () => {
    if (!frame) frame = requestAnimationFrame(highlight);
  }, {passive:true});
})();
