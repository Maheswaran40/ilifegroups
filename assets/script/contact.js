/* Static form validation mirrors the reference. Add a real endpoint when deploying. */
(() => {
  'use strict';
  const form=document.getElementById('contact-form');
  const status=document.getElementById('contact-status');
  const fields={
    name: e=>e.value.trim()?'':'Please enter your name.',
    email: e=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.value.trim())?'':'Please enter a valid email.',
    subject: e=>e.value.trim()?'':'Please enter a subject.',
    message: e=>e.value.trim().length>=10?'':'Message must be at least 10 characters.'
  };
  function validate(field){
    const error=fields[field.id](field);
    let hint=field.parentElement.querySelector('[role="alert"]');
    field.classList.toggle('!border-red-400',!!error);
    field.setAttribute('aria-invalid',String(!!error));
    if(error){
      if(!hint){hint=document.createElement('p');hint.id=field.id+'-error';hint.className='mt-1 text-xs text-red-500';hint.setAttribute('role','alert');field.insertAdjacentElement('afterend',hint)}
      hint.textContent=error;field.setAttribute('aria-describedby',hint.id);
    } else {hint?.remove();field.removeAttribute('aria-describedby')}
    return !error;
  }
  let attempted=false;
  Object.keys(fields).forEach(key=>form.elements[key].addEventListener('input',e=>{if(attempted)validate(e.target)}));
  form.addEventListener('submit',async event=>{
    event.preventDefault();attempted=true;status.hidden=true;
    const valid=Object.keys(fields).map(key=>validate(form.elements[key])).every(Boolean);
    if(!valid)return;
    const endpoint=form.dataset.endpoint;
    if(!endpoint){
      status.className='mt-4 text-sm text-body/80';
      status.textContent='Your message is ready. Message delivery is not configured on this static website.';
      status.hidden=false;return;
    }
    const submit=form.querySelector('[type="submit"]');
    submit.disabled=true;
    try{
      const response=await fetch(endpoint,{method:'POST',body:new FormData(form)});
      if(!response.ok)throw new Error('Unable to send');
      status.className='mt-4 text-sm text-green-600';status.textContent='Your message has been sent successfully.';form.reset();attempted=false;
    }catch(error){
      status.className='mt-4 text-sm text-red-500';status.textContent='Unable to send your message. Please try again.';
    }finally{submit.disabled=false;status.hidden=false}
  });
})();
