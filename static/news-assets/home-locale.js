'use strict';
(() => {
  const settings = document.currentScript.dataset;
  if (location.pathname !== new URL(settings.home, location.origin).pathname) return;
  let choice;
  try { choice = localStorage.getItem('xfans-language'); } catch {}
  const preferred = (navigator.languages && navigator.languages[0]) || navigator.language || '';
  const chinese = choice === 'zh' || (choice !== 'en' && /^zh(?:-|$)/i.test(preferred));
  if (!chinese) return;
  const target = new URL(settings.zhHome, location.origin);
  target.search = location.search;
  target.hash = location.hash;
  location.replace(target.href);
})();
