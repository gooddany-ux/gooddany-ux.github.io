(() => {
  'use strict';
  const $ = (selector,root=document)=>root.querySelector(selector);
  const $$ = (selector,root=document)=>Array.from(root.querySelectorAll(selector));
  const fold=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  function openTarget(){
    const e=document.getElementById(location.hash.slice(1));
    if(!e)return;
    if(e.matches('details.plan-card')){e.open=true;requestAnimationFrame(()=>e.scrollIntoView());}
  }
  openTarget();
  window.addEventListener('hashchange',openTarget);
  const ret=$('[data-return]');
  function cameFromShelf(){try{return sessionStorage.getItem('at-parent')==='lecturas'&&sessionStorage.getItem('at-address')===location.pathname}catch{return false}}
  if(ret&&document.referrer){
    const u=new URL(document.referrer);
    if(u.origin===location.origin&&['/','/lectura/coleccion-r26.html'].includes(u.pathname)&&cameFromShelf()&&history.length>1){
      ret.addEventListener('click',e=>{
        if(!e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey && !location.hash && !location.search){e.preventDefault(); history.back();}
      });
    }
  }
  for(const sc of $$('.rd-body .reader-scroll')){
    const rows=$$('tbody tr',sc);
    if(rows.length<10)continue;
    const control=document.createElement('div'), input=document.createElement('input'),out=document.createElement('output');
    control.className='rd-tools';input.type='search';input.placeholder='Buscar en la tabla…';input.setAttribute('aria-label','Buscar en la tabla de '+rows.length+' registros');
    out.setAttribute('aria-live','polite');
    const texts=rows.map(tr=>fold($$('td,th',tr).map(td=>td.innerText).join(' ')));
    const filter=()=>{
      const q=fold(input.value.trim()).split(/\s+/);let x=0;
      rows.forEach((tr,i)=>{tr.hidden=!q.every(t=>texts[i].includes(t));if(!tr.hidden)x++});
      out.textContent=x+' de '+rows.length+' registros';sc.scrollTop=0;
    };
    control.append(input,out);sc.before(control);input.addEventListener('input',filter);filter();
  }
  for(const card of $$('.plan-card')){
    const rows=$$('tbody tr',card),output=$('output',card);
    const update=()=>{
      let backed=0,na=0,missing=0;
      for(const row of rows){
        const state=$('select',row).value,ref=$('input',row).value.trim();
        if(state==='r'&&ref)backed++;
        else if(state==='na'&&ref)na++;
        else if(state!=='p'&&!ref)missing++;
      }
      const applies=rows.length-na,percent=applies?backed/applies*100:null;
      output.textContent=(percent===null?'Sin requisitos aplicables declarados':percent.toFixed(1)+' % de requisitos con respaldo declarado')+' · '+backed+' respaldados, '+(rows.length-backed-na)+' pendientes, '+na+' no aplica'+(missing?' · '+missing+' estados sin referencia cuentan como pendientes':'');
      $('.review-bar span',card).style.width=(percent||0)+'%';
    };
    for(const row of rows){
      const name=$('th,td',row).textContent.trim();
      $('select',row).setAttribute('aria-label','Estado de '+name);
      $('input',row).setAttribute('aria-label','Referencia para '+name);
    }
    card.addEventListener('input',update);card.addEventListener('change',update);update();
  }
})();
(() => {
 const block=document.getElementById('comparar-plumas');
 if(!block)return;
 const rows=Array.from(block.parentElement.querySelectorAll('table tbody tr'),row=>Array.from(row.cells,cell=>cell.textContent.trim()));
 if(rows.length!==52 || !rows.every(r=>r.length===6&&Number(r[2])>0))return;
 const result=block.querySelector('output');
 const cells=Array.from(block.querySelectorAll('.ink-cell'));
 const fields=cells.map(el=>el.querySelector('select'));
 function compare(){
  const weight=cells.map((el,i)=>{
   const [name,,mm,style,,layer]=rows[fields[i].selectedIndex];
   el.querySelector('.ink-strip span').style.height=(Number(mm)*14)+'px';
   el.querySelector('p').textContent=mm+' mm · '+style+' · '+layer;
   return Number(mm);
  });
  const delta=Math.abs(weight[0]-weight[1]);
  result.textContent=delta<.0001?'Ambos elementos tienen el mismo espesor.':'El elemento '+(weight[0]>weight[1]?'A':'B')+' es '+Number(delta.toFixed(2))+' mm más grueso.';
  result.hidden=false;
 }
 fields.forEach((el,i)=>{
  rows.forEach((row,n)=>el.add(new Option(row[0],String(n))));
  el.selectedIndex=i===0?0:3;
  el.hidden=false;
  cells[i].querySelector('strong').hidden=true;
  el.addEventListener('change',compare);
 });
 compare();
})();
