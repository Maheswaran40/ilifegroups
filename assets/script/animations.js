/* Scroll reveals and the perspective leather-folder interaction. */
(() => {
  'use strict';
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const reveals = [...document.querySelectorAll('.reveal')];
  if (reduce.matches || !('IntersectionObserver' in window)) reveals.forEach(e => e.classList.add('in'));
  else {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('in'); observer.unobserve(entry.target) } });
    }, { threshold: 0.12, rootMargin: '0px 0px -20px' });
    reveals.forEach(e => observer.observe(e));
  }
  const stage = document.querySelector('.ifs-stage');
  if (!stage) return;
  const rig = stage.querySelector('.ifs-rig');
  const cover = stage.querySelector('.ifs-cover');
  const toggle = stage.querySelector('.ifs-toggle');
  const cards = stage.querySelector('.ifs-cards');
  const links = [...cards.querySelectorAll('a')];
  let open = false;
  function setOpen(value) {
    open = value;
    stage.classList.toggle('ifs-open', open);
    cover.setAttribute('aria-expanded', String(open));
    cover.setAttribute('aria-label', open ? 'Close folder' : 'Open folder');
    toggle.setAttribute('aria-expanded', String(open));
    cards.setAttribute('aria-hidden', String(!open));
    links.forEach(a => a.tabIndex = open ? 0 : -1);
    toggle.lastChild.nodeValue = open ? 'CLOSE FOLDER' : 'DISCOVER OUR BRANDS';
  }
  [cover, toggle].forEach(button => button.addEventListener('click', () => setOpen(!open)));
  stage.addEventListener('keydown', event => { if (event.key === 'Escape' && open) { setOpen(false); toggle.focus() } });
  const fine = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  let raf = 0, values = null;
  function draw() {
    raf = 0;
    const v = values || [0, 0, 50, 50];
    rig.style.setProperty('--rx', v[0] + 'deg');
    rig.style.setProperty('--ry', v[1] + 'deg');
    rig.style.setProperty('--lx', v[2] + '%');
    rig.style.setProperty('--ly', v[3] + '%');
  }
  function schedule() { if (!raf) raf = requestAnimationFrame(draw) }
  stage.addEventListener('pointermove', event => {
    if (!fine.matches) return;
    const r = stage.getBoundingClientRect(), x = (event.clientX - r.left) / r.width, y = (event.clientY - r.top) / r.height;
    values = [(0.5 - y) * 5, (x - 0.5) * 5, x * 100, y * 100];
    schedule();
  }, { passive: true });
  stage.addEventListener('pointerleave', () => { values = null; schedule() });
})();
