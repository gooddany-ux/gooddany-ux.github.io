/* Preserve readable figures when scripting is not available. */
(() => {
  const plate=document.querySelector('.at-sheet');
  if(!plate)return;
  const controls=Array.from(plate.querySelectorAll('[data-at-plate]'));
  const panels=Array.from(plate.querySelectorAll('[data-at-plate-panel]'));
  const views=new Set(controls.map(c=>c.dataset.atPlate));
  function select(id) {
    if(!views.has(id))id='planta';
    for(const c of controls){
      if(c.dataset.atPlate===id)c.setAttribute('aria-current','true');
      else c.removeAttribute('aria-current');
    }
    for(const p of panels)p.hidden=p.dataset.atPlatePanel!==id;
  }
  function readHash(){
    const match=/^#atlas-patio-(planta|corte|axo)$/.exec(location.hash);
    if(match)select(match[1]);
    else if(!location.hash||location.hash==='#atlas-lamina-patio')select('planta');
  }
  plate.addEventListener('click',e=>{
    const c=e.target.closest('[data-at-plate]');
    if(c&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey)select(c.dataset.atPlate);
  });
  window.addEventListener('hashchange',readHash);
  select('planta');
  readHash();
})();