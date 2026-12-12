/* Dépose le document « Les savoirs associés aux modules de compétence » d'origine dans ce cadre, tel quel. */
(() => {
  'use strict';
  let parent = null;
  try { parent = window.parent !== window ? window.parent : null; } catch (e) { parent = null; }
  const html = parent && parent.__SAVOIRS_HTML;
  if (!html) { (parent || window).location.replace('bts.html#savoirs'); return; }
  window.addEventListener('load', () => setTimeout(() => {
    document.open();
    document.write(html);
    document.close();
    try { parent.__SAVOIRS_READY(window); } catch (e) { /* page parente fermée */ }
  }, 0));
})();
