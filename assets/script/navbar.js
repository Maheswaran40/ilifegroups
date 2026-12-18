/* Sticky navigation, section highlighting and mobile menu. */
(() => {
  'use strict';
  const header = document.getElementById('site-header');
  const menu = document.getElementById('site-nav');
  const toggle = header.querySelector('button[aria-label="Toggle menu"]');
  const navLinks = [...menu.querySelectorAll('a[href]')];
  const isAboutPage = document.body.dataset.page === 'about';
  const aboutLink = navLinks.find(link => link.getAttribute('href') === 'about.html');
  const back = document.getElementById('back-top');
  const sections = navLinks.map(a => a.getAttribute('href').startsWith('#') ? document.getElementById(a.hash.slice(1)) : null);
  const desktop = window.matchMedia('(min-width: 1024px)');
  let isOpen = false, scheduled = false;
  const menuSVG = toggle.innerHTML;
  const closeSVG = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>';
  function update() {
    scheduled = false;
    const scrolled = window.scrollY > 24;
    const solid = scrolled || isOpen;
    header.classList.toggle('bg-white', solid);
    header.classList.toggle('border-black/10', solid);
    header.classList.toggle('shadow-[0_4px_15px_rgba(0,0,0,0.08)]', solid);
    header.classList.toggle('bg-transparent', !solid);
    header.classList.toggle('border-transparent', !solid);
    let active = 0;
    sections.forEach((section,i) => {
      if (section && section.getBoundingClientRect().top <= 145) active = i;
    });
    if (!isAboutPage && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) active = sections.length - 1;
    if (isAboutPage) active = navLinks.indexOf(aboutLink);
    navLinks.forEach((link,i) => {
      link.classList.toggle('text-primary', i===active);
      link.classList.toggle('text-ink', i!==active);
      if(i===active) link.setAttribute('aria-current',isAboutPage?'page':'location');
      else link.removeAttribute('aria-current');
    });
    const showBack=window.scrollY>300;
    back.classList.toggle('opacity-100',showBack);
    back.classList.toggle('translate-y-0',showBack);
    back.classList.toggle('opacity-0',!showBack);
    back.classList.toggle('translate-y-full',!showBack);
    back.classList.toggle('pointer-events-none',!showBack);
    back.tabIndex=showBack?0:-1;
  }
  function setMenu(open) {
    isOpen=open;
    menu.classList.toggle('hidden',!open);
    header.classList.toggle('menu-open',open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.innerHTML=open?closeSVG:menuSVG;
    update();
  }
  function queueUpdate(){if(!scheduled){scheduled=true;requestAnimationFrame(update)}}
  toggle.addEventListener('click',()=>setMenu(!isOpen));
  navLinks.forEach(link=>link.addEventListener('click',()=>setMenu(false)));
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&isOpen){setMenu(false);toggle.focus()}});
  desktop.addEventListener('change',()=>setMenu(false));
  back.addEventListener('click',()=>window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}));
  window.addEventListener('scroll',queueUpdate,{passive:true});
  window.addEventListener('resize',queueUpdate,{passive:true});
  update();
})();
