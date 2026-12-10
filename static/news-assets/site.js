'use strict';
const filter = document.querySelector('#filters');
if(filter){
  const entries=[...document.querySelectorAll('#feed .entry')];
  const days=[...document.querySelectorAll('#feed .day')];
  const form=document.querySelector('#search-form');
  const query=document.querySelector('#query');
  const toggle=document.querySelector('#open-search');
  const empty=document.querySelector('#no-results');
  let topic='all';
  const draw=()=>{
    const q=query.value.trim().toLowerCase();
    entries.forEach(e=>{e.hidden=(topic!=='all'&&!e.dataset.cats.split(' ').includes(topic)) || (!!q&&!(e.textContent+' '+e.dataset.search).toLowerCase().includes(q));});
    days.forEach(d=>{d.hidden=!d.querySelector('.entry:not([hidden])');});
    empty.hidden=entries.some(e=>!e.hidden);
  };
  const search=open=>{form.hidden=!open;toggle.setAttribute('aria-expanded',String(open));if(open){query.focus()}else{query.value='';draw();toggle.focus()}};
  filter.addEventListener('click',e=>{const b=e.target.closest('[data-cat]');if(!b)return;topic=b.dataset.cat;filter.querySelectorAll('[data-cat]').forEach(n=>n.setAttribute('aria-pressed',String(n===b)));draw()});
  query.addEventListener('input',draw);
  form.addEventListener('submit',e=>e.preventDefault());
  toggle.addEventListener('click',()=>search(form.hidden));
  document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();search(true)}else if(e.key==='Escape'&&!form.hidden){search(false)}});
}

// Remember only an explicit click on a language switch.
document.addEventListener('click', event => {
  const link = event.target.closest('[data-lang-choice]');
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  const choice = link.dataset.langChoice;
  if (choice === 'en' || choice === 'zh') {
    try { localStorage.setItem('xfans-language', choice); } catch {}
  }
});
