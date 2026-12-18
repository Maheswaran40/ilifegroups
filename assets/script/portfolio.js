/* Portfolio category switches and the original full-screen image viewer. */
(() => {
  'use strict';
  const filters=[...document.querySelectorAll('[data-filter]')];
  const figures=[...document.querySelectorAll('#portfolio figure')];
  const modal=document.getElementById('project-lightbox');
  const modalImg=modal.querySelector('img');
  const close=modal.querySelector('button');
  let previouslyFocused=null;
  function select(filter){
    filters.forEach(button=>{
      const active=button.dataset.filter===filter;
      button.setAttribute('aria-pressed',String(active));
      ['bg-primary','text-white','shadow-lift'].forEach(c=>button.classList.toggle(c,active));
      ['text-ink','hover:text-primary'].forEach(c=>button.classList.toggle(c,!active));
    });
    figures.forEach(figure=>figure.hidden=filter!=='All'&&figure.dataset.category!==filter);
  }
  filters.forEach(button=>button.addEventListener('click',()=>select(button.dataset.filter)));
  function hide(){
    if(modal.hidden)return;
    modal.hidden=true;
    document.body.style.overflow='';
    previouslyFocused?.focus();
  }
  figures.forEach(figure=>{
    const button=figure.querySelector('button'),image=figure.querySelector('img');
    button.addEventListener('click',()=>{
      previouslyFocused=button;modalImg.src=image.src;modalImg.alt=image.alt;modal.hidden=false;
      document.body.style.overflow='hidden';close.focus();
    });
  });
  close.addEventListener('click',hide);
  modal.addEventListener('click',event=>{if(event.target===modal)hide()});
  document.addEventListener('keydown',event=>{
    if(!modal.hidden&&event.key==='Escape')hide();
    if(!modal.hidden&&event.key==='Tab'){event.preventDefault();close.focus()}
  });
})();
