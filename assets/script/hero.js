/* The deployed hero is a portrait with a perspective mouse-tilt, not a canvas. */
(() => {
  'use strict';
  const area=document.getElementById('hero-tilt');
  const portrait=document.getElementById('hero-portrait');
  if (!area || !portrait) return;
  const fine=window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  let raf=0, rotation=[0,0];
  function draw(){raf=0;portrait.style.transform='rotateX('+rotation[0]+'deg) rotateY('+rotation[1]+'deg)'}
  function schedule(){if(!raf)raf=requestAnimationFrame(draw)}
  area.addEventListener('pointermove',event=>{
    if(!fine.matches) return;
    const r=area.getBoundingClientRect();
    rotation=[(0.5-(event.clientY-r.top)/r.height)*16, ((event.clientX-r.left)/r.width-0.5)*16];
    schedule();
  },{passive:true});
  area.addEventListener('pointerleave',()=>{rotation=[0,0];schedule()});
})();
