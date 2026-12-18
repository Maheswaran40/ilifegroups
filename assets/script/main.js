/* Entry point for this standalone static website. Module scripts initialize once
   in document order using defer, so all markup already exists. */
(() => {
  'use strict';
  document.documentElement.classList.add('ilife-ready');
  // Prevent accidental jumps from decorative placeholder social links in the reference.
  document.querySelectorAll('a[href="#"]').forEach(link=>link.addEventListener('click',event=>event.preventDefault()));
  // Prevent hidden folder cards from being keyboard focused until the folder opens.
  // The branded links and portfolio buttons are handled in their feature modules.
})();
