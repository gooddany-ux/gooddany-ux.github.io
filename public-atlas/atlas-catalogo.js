(() => {
 const cat=document.querySelector('#cc-espacios-vivienda');
 const lit=document.querySelector('#estilos-fachadas');
 if(!cat||!lit)return;
 for(const a of cat.querySelectorAll('[data-catalog-house]'))a.addEventListener('click',()=>{
  const section=document.querySelector('#casa-visual');
  section.querySelector('[data-floor="todos"]')?.click();
  section.querySelector('.space-controls [data-space="'+a.dataset.catalogHouse+'"]')?.click();
 });
 const fs=[...lit.querySelectorAll('button[data-facade]')],cs=[...lit.querySelectorAll('button[data-context]')];
 function façade(id){for(const b of fs)b.setAttribute('aria-pressed',String(id===b.dataset.facade));for(const p of lit.querySelectorAll('[data-facade-panel]'))p.hidden=p.dataset.facadePanel!==id;}
 function context(id){
  for(const b of cs)b.setAttribute('aria-pressed',String(id===b.dataset.context));
  for(const p of lit.querySelectorAll('[data-context-panel]'))p.hidden=p.dataset.contextPanel!==id;
  for(const p of lit.querySelectorAll('[data-facade-mark]'))p.classList.toggle('is-active',p.dataset.facadeMark===id);
 }
 for(const b of fs)b.addEventListener('click',()=>façade(b.dataset.facade));
 for(const b of cs)b.addEventListener('click',()=>context(b.dataset.context));
 for(const a of document.querySelectorAll('[data-open-style]'))a.addEventListener('click',()=>context(a.dataset.openStyle));
 façade('minimal');context('privacidad');
 lit.querySelector('[data-facade-controls]').hidden=false;
})();
