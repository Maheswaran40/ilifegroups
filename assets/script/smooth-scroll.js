/* Native smooth scrolling. No runtime library or framework required. */
(() => {
  'use strict';
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  window.ILIFE = window.ILIFE || {};
  window.ILIFE.scrollToSection = function(target) {
    if (!target) return;
    const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - 72);
    window.scrollTo({top, behavior: reduce.matches ? 'instant' : 'smooth'});
  };
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    const href = link.getAttribute('href');
    if (href.length < 2) return;
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const target = document.getElementById(href.slice(1));
      if (!target) return;
      event.preventDefault();
      window.ILIFE.scrollToSection(target);
    });
  });
})();
