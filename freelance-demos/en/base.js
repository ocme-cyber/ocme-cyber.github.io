'use strict';
document.querySelectorAll('.mobile-toggle').forEach(button=>{
 const links=button.closest('nav').querySelector('.links');
 button.addEventListener('click',()=>{let open=links.classList.toggle('open');button.setAttribute('aria-expanded',String(open));});
 links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{links.classList.remove('open');button.setAttribute('aria-expanded','false')}));
});
document.querySelectorAll('[data-filter-group]').forEach(group=>{
 group.querySelectorAll('[data-filter]').forEach(btn=>btn.addEventListener('click',()=>{
  const value=btn.dataset.filter;
  group.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
  document.querySelectorAll('[data-group="'+group.dataset.filterGroup+'"]').forEach(card=>{card.hidden=value!=='all'&&card.dataset.category!==value});
 }));
});
document.querySelectorAll('[data-select]').forEach(btn=>btn.addEventListener('click',()=>{
 const target=document.getElementById(btn.dataset.select);if(target){target.value=btn.dataset.value;target.dispatchEvent(new Event('change'));target.focus();}
}));
document.querySelectorAll('form[data-demo]').forEach(form=>form.addEventListener('submit',event=>{
 event.preventDefault();
 const out=form.querySelector('.form-result');
 const label=form.querySelector('[name="name"]');
 out.textContent=(label&&label.value.trim()?label.value.trim()+', thank':'Thank')+' you! Your demo request is complete. No data was transmitted.';
 form.reset();
 form.querySelectorAll('select').forEach(s=>s.dispatchEvent(new Event('change')));
}));
