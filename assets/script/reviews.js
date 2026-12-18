/* Native responsive review carousel. */
(() => {
  'use strict';
  const section=document.getElementById('reviews');
  const track=document.getElementById('review-track');
  const dots=document.getElementById('review-dots');
  const slides=[...track.children];
  const previous=section.querySelector('button[aria-label="Previous"]');
  const next=section.querySelector('button[aria-label="Next"]');
  let index=0,visible=0,timer=null,visibleOnScreen=false;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  function slideCount(){return innerWidth>=1024?3:innerWidth>=640?2:1}
  function max(){return slides.length-visible}
  function update(){
    track.style.transform='translateX(-'+index*100/visible+'%)';
    [...dots.children].forEach((dot,i)=>{
      dot.classList.toggle('w-6',i===index);dot.classList.toggle('bg-primary',i===index);
      dot.classList.toggle('w-2.5',i!==index);dot.classList.toggle('bg-gray-300',i!==index);
      dot.setAttribute('aria-current',i===index?'true':'false');
    });
  }
  function move(n){index=(n+max()+1)%(max()+1);update()}
  function resize(){
    const count=slideCount();if(count===visible)return;
    visible=count;index=Math.min(max(),index);
    slides.forEach(slide=>slide.style.width=100/visible+'%');
    dots.replaceChildren();
    for(let i=0;i<=max();i++){
      const dot=document.createElement('button');dot.type='button';dot.className='h-2.5 rounded-full transition-all';
      dot.setAttribute('aria-label','Go to slide '+(i+1));dot.addEventListener('click',()=>{move(i);restart()});dots.append(dot);
    }
    update();
  }
  function stop(){clearInterval(timer);timer=null}
  function restart(){stop();if(visibleOnScreen&&!document.hidden&&!reduced.matches)timer=setInterval(()=>move(index+1),4500)}
  previous.addEventListener('click',()=>{move(index-1);restart()});
  next.addEventListener('click',()=>{move(index+1);restart()});
  section.addEventListener('mouseenter',stop);section.addEventListener('mouseleave',restart);
  section.addEventListener('focusin',stop);section.addEventListener('focusout',restart);
  document.addEventListener('visibilitychange',restart);
  window.addEventListener('resize',resize,{passive:true});
  let startX;
  track.addEventListener('touchstart',e=>startX=e.changedTouches[0].clientX,{passive:true});
  track.addEventListener('touchend',e=>{if(startX===undefined)return;const dx=e.changedTouches[0].clientX-startX;if(Math.abs(dx)>50){move(index+(dx<0?1:-1));restart()}startX=undefined},{passive:true});
  resize();
  if('IntersectionObserver' in window) new IntersectionObserver(([e])=>{visibleOnScreen=e.isIntersecting;restart()},{threshold:0.1}).observe(section);
  else {visibleOnScreen=true;restart()}
})();
