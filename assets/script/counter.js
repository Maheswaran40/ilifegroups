/* Each counter is independently observed; animate once after visibility. */
(() => {
  'use strict';
  const counters=[...document.querySelectorAll('[data-counter]')];
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  function animate(el){
    if(el.dataset.counted) return;
    el.dataset.counted='true';
    const end=Number(el.dataset.counter), duration=Number(el.dataset.duration)||1500;
    const pad=Number(el.dataset.pad)||1,suffix=el.dataset.suffix||'',prefix=el.dataset.prefix||'';
    const render=n=>el.textContent=prefix+String(n).padStart(pad,'0')+suffix;
    if(reduced.matches){render(end);return}
    let start;
    function tick(now){
      start??=now;
      const t=Math.min((now-start)/duration,1);
      render(Math.floor(t*end));
      if(t<1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  if('IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{if(entry.isIntersecting){observer.unobserve(entry.target);animate(entry.target)}});
    },{threshold:0.25});
    counters.forEach(el=>observer.observe(el));
  } else counters.forEach(animate);
})();
