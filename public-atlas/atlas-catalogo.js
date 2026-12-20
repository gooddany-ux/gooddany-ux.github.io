(() => {
 const cat=document.querySelector('#cc-espacios-vivienda');
 const lit=document.querySelector('#estilos-fachadas');
 if(!cat||!lit)return;
 const q=cat.querySelector('[data-cat-query]'),type=cat.querySelector('[data-cat-kind]');
 const groups=[...cat.querySelectorAll('[data-cat-group]')];
 const families=[...cat.querySelectorAll('[data-cat-family]')];
 let family='todos';
 const clean=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
 const familySelect=id=>{family=id;for(const b of families)b.setAttribute('aria-pressed',String(b.dataset.catFamily===id));};
 const filter=()=>{
  let total=0; const tokens=clean(q.value).split(/\s+/).filter(Boolean);
  for(const group of groups){
   let count=0;
   for(const el of group.querySelectorAll('[data-cat-card]')){
    const aliases={ 'tipo-patio':' patio central patio de luz cubo de luz','tipo-circulacion':' pasillo vestibulo distribuidor','tipo-cuarto-lavado':' lavanderia lavadero','tipo-area-tendido':' secado tendido','tipo-cuarto-maquinas':' equipos maquinaria bombas','tipo-acceso-peatonal':' entrada banqueta','tipo-recamara':' dormitorio habitacion principal secundaria'};
    const search=clean(el.textContent+(aliases[el.id]||''));
    const pass=(family==='todos'||family===group.dataset.catGroup)&&(type.value==='todos'||type.value===el.dataset.kind)&&tokens.every(x=>search.includes(x));
    el.hidden=!pass;if(pass)count++;
   }
   total+=count;group.hidden=!count;
  }
  cat.querySelector('[data-cat-count]').textContent=total+' de 34 fichas';
  cat.querySelector('[data-cat-empty]').hidden=total!==0;
 };
 q.addEventListener('input',filter);type.addEventListener('change',filter);
 for(const b of families)b.addEventListener('click',()=>{familySelect(b.dataset.catFamily);filter();});
 cat.querySelector('[data-cat-reset]').addEventListener('click',()=>{q.value='';type.value='todos';familySelect('todos');filter();q.focus();});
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
 façade('minimal');context('privacidad');filter();
 cat.querySelector('[data-catalog-controls]').hidden=false;lit.querySelector('[data-facade-controls]').hidden=false;
})();
