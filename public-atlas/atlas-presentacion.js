(() => {
 const dlg=document.querySelector('#mesa-atlas'); if(!dlg||typeof dlg.showModal!=='function')return;
 const sheets=[["casa","Vivienda","Qué cambia","Explora los niveles y toca un espacio."],["corte","Corte","Cómo se comprueba","Sigue el mismo patio en planta, corte y axonometría."],["sistema","Sistema","Qué se conecta","Separa las etapas y sigue el intercambio."],["alcance","Evidencia","Qué falta demostrar","Distingue una maqueta de una prueba del prototipo."]];
 const targets={casa:'casa-visual',corte:'atlas-lamina-patio',sistema:'mapa-conexiones',alcance:'alcance'};
 const deck=dlg.querySelector('[data-atelier-content]');
 const close=dlg.querySelector('[data-atelier-close]');
 const counter=dlg.querySelector('[data-atelier-counter]');
 const guidance=dlg.querySelector('[data-atelier-guidance]');
 const status=dlg.querySelector('[data-atelier-status]');
 const back=dlg.querySelector('[data-atelier-back]');
 const next=dlg.querySelector('[data-atelier-next]');
 const tabs=[...dlg.querySelectorAll('[data-sheet]')];
 const started=[...document.querySelectorAll('[data-atelier-open]')];
 let index=0, moved=null, marker=null, opener=null;
 const restore=()=>{if(moved&&marker){marker.replaceWith(moved);moved=null;marker=null}};
 const display=(i,focus=false)=>{
  if(i<0||i>=sheets.length)return;
  const [id,name,phase,action]=sheets[i];
  const section=document.getElementById(targets[id]);if(!section)return;
  if(moved!==section){restore();marker=document.createComment('posición de la lámina');section.before(marker);deck.append(section);moved=section;}
  index=i;counter.textContent=String(i+1).padStart(2,'0')+' / 04';guidance.textContent=action;status.textContent=name+' · '+phase;
  tabs.forEach((b,n)=>n===i?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current'));
  back.disabled=i===0;next.textContent=i===sheets.length-1?'Cerrar presentación':'Siguiente →';
  deck.scrollTop=0;
  if(focus){const headline=section.querySelector('h2');if(headline){headline.setAttribute('tabindex','-1');headline.focus({preventScroll:true});}}
 };
 started.forEach(b=>{b.hidden=false;b.addEventListener('click',()=>{if(dlg.open)return;opener=b;dlg.showModal();display(0,true);});});
 close.addEventListener('click',()=>dlg.close());back.addEventListener('click',()=>display(index-1,true));
 next.addEventListener('click',()=>index===sheets.length-1?dlg.close():display(index+1,true));
 tabs.forEach((b,i)=>b.addEventListener('click',()=>display(i,true)));
 deck.addEventListener('click',e=>{
  const link=e.target.closest('a[href^="#"]');if(!link)return;
  const dest=link.getAttribute('href').slice(1);
  const i=sheets.findIndex(([id])=>targets[id]===dest);
  if(i>=0){e.preventDefault();display(i,true);return;}
  const target=document.getElementById(dest);
  if(target&&!dlg.contains(target)){
   e.preventDefault();
   dlg.addEventListener('close',()=>{
     location.hash=dest;
     const title=target.querySelector('h2')||target;
     title.setAttribute('tabindex','-1');
     title.focus({preventScroll:true});
     target.scrollIntoView({block:'start'});
   },{once:true});
   dlg.close();
  }
 });
 dlg.addEventListener('close',()=>{restore();opener?.focus({preventScroll:true});opener=null;});
})();
