(() => {
  // A native scroll-snap rail, with mouse/keyboard buttons and month shortcuts.
  // Each illustration (including its alternate views) remains a real image link.
  if (document.documentElement.dataset.journalInitialized) return;
  document.documentElement.dataset.journalInitialized = 'true';
  for (const gallery of document.querySelectorAll('[data-journal-gallery]')) {
    const rail = gallery.querySelector('[data-rail]');
    const slides = [...gallery.querySelectorAll('[data-slide]')];
    const months = [...gallery.querySelectorAll('[data-month]')];
    const previous = gallery.querySelector('[data-prev]');
    const next = gallery.querySelector('[data-next]');
    const position = gallery.querySelector('[data-position]');
    const description = gallery.querySelector('[data-month-description]');
    if (!rail || !slides.length || !previous || !next || !position) continue;
    let active = -1, frame = 0;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    function setActive(index) {
      if (active === index) return;
      active = index;
      const slide = slides[active];
      slides.forEach((card,i) => card.toggleAttribute('data-current',i === active));
      for (const link of months) {
        if (link.dataset.month === slide.dataset.album) {
          link.setAttribute('aria-current','true');
          const list = link.parentElement;
          if (list) {
            const lr = list.getBoundingClientRect(), ar = link.getBoundingClientRect();
            if (ar.left < lr.left || ar.right > lr.right) list.scrollLeft += ar.left - lr.left - (lr.width - ar.width)/2;
          }
        } else link.removeAttribute('aria-current');
      }
      previous.disabled = active === 0;
      next.disabled = active === slides.length - 1;
      position.textContent = (active + 1) + ' / ' + slides.length;
      if (description) description.textContent = slide.dataset.description || '';
    }
    function update() {
      frame = 0;
      const rect = rail.getBoundingClientRect();
      const center = rect.left + rect.width/2;
      let nearest = 0, distance = Infinity;
      slides.forEach((slide,index) => {
        const r = slide.getBoundingClientRect();
        const d = Math.abs(r.left + r.width/2 - center);
        if (d < distance) { distance = d; nearest = index; }
      });
      setActive(nearest);
    }
    function go(index) {
      const target = slides[Math.max(0, Math.min(slides.length - 1,index))];
      const rr = rail.getBoundingClientRect(), r = target.getBoundingClientRect();
      rail.scrollTo({left:rail.scrollLeft + r.left + r.width/2 - rr.left - rr.width/2,
        behavior:motion.matches ? 'auto' : 'smooth'});
    }
    previous.addEventListener('click', () => go(active - 1));
    next.addEventListener('click', () => go(active + 1));
    rail.addEventListener('scroll', () => {
      if (!frame) frame = requestAnimationFrame(update);
    }, {passive:true});
    rail.addEventListener('keydown', event => {
      if (event.target !== rail) return;
      const commands = {ArrowLeft:active - 1,ArrowRight:active + 1,Home:0,End:slides.length - 1};
      if (event.key in commands) { event.preventDefault();go(commands[event.key]); }
    });
    for (const month of months) {
      month.addEventListener('click', event => {
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
        const index = slides.findIndex(slide => slide.dataset.album === month.dataset.month);
        if (index !== -1) { event.preventDefault();go(index); }
      });
    }
    gallery.dataset.enhanced = '';
    gallery.querySelector('[data-controls]').hidden = false;
    update();
    window.addEventListener('resize',update,{passive:true});
  }
})();
