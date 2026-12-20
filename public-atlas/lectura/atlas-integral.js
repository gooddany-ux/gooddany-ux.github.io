/* La consulta y los ajustes se conservan en el historial de esta pestaña. */
(() => {
 'use strict';
 const $=(s,r=document)=>r.querySelector(s);
 const all=(s,r=document)=>Array.from(r.querySelectorAll(s));
 const by=id=>document.getElementById(id);
 const fold=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/(\d)\s*[x×]\s*(\d)/g,'$1x$2').replace(/[^a-z0-9]+/g,' ').trim();
 const pressed=(b,ok)=>b.setAttribute('aria-pressed',String(ok));
 const here=()=>location.hash.slice(1);
 const saved=()=>history.state?.atlasLocal||{};
 const write=(key,data)=>{
  const atlasLocal={...saved(),[key]:data};
  history.replaceState({...history.state,atlasLocal},'');
 };
 const pick=(root,attr,val)=>{
  const b=all('button[data-'+attr+']',root).find(e=>e.getAttribute('data-'+attr)===val);
  if(b)b.click();
 };
 const books={};
 const byReading=new Map(JSON.parse(by('at-directory').textContent).filter(t=>/^L\d{2} ·/.test(t.title)).map(t=>[t.title.slice(0,3),t.text]));
 for(const root of all('[data-list="lecturas"], [data-list="deuda"]')){
  const key=root.dataset.list, ui=$('[data-controls="'+key+'"]'), tray=$('[data-toggle-list="'+key+'"]');
  const input=$('input',ui),status=$('output',ui),clear=$('[data-list-clear]',ui), buttons=all('[data-pick]',tray);
  const bins=all('[data-list-section]',root).map(el=>({
    el,group:el.dataset.listSection,count:$('[data-list-count]',el),
    rows:all('[data-list-result]',el).map(n=>[n,fold(n.textContent+' '+(n.dataset.search||'')+' '+(byReading.get(n.dataset.readKey)||''))])
  }));
  const total=bins.reduce((n,b)=>n+b.rows.length,0);
  const word=key==='lecturas'?'lecturas':'hallazgos';
  let filter='';
  const stash=()=>write(key,{filter,query:input.value.slice(0,250),open:all('details[open][id]',root).map(n=>n.id)});
  function update(save=true){
   let found=0;
   const tokens=fold(input.value).split(' ').filter(Boolean);
   for(const b of buttons)pressed(b,b.dataset.pick===filter);
   for(const bin of bins){
    let matches=0;
    for(const [el,index] of bin.rows){
      const ok=(!filter||filter===bin.group)&&tokens.every(q=>index.includes(q));
      el.hidden=!ok;
      if(ok)matches++;
    }
    found+=matches;
    bin.el.hidden=matches===0;
    bin.count.textContent=matches+(key==='lecturas'?(matches===1?' lectura':' lecturas'):'');
    if(matches && (tokens.length || filter) && bin.el.tagName==='DETAILS')bin.el.open=true;
   }
   status.textContent=found+' de '+total+' '+word;
   clear.disabled=!filter&&!input.value;
   $('[data-list-empty]',root).hidden=found!==0;
   if(save)stash();
  }
  const reset=(save=true)=>{filter='';input.value='';update(save)};
  function restore(){
   const record=saved()[key];if(!record)return;
   filter=record.filter;input.value=record.query;update(false);
   for(const d of all('details[id]',root))d.open=record.open.includes(d.id);
  }
  books[key]={restore,locate(el){
     if(!el||!root.contains(el))return;
     if(el.closest('[hidden]'))reset(false);
     const row=el.closest('details');if(row)row.open=true;
  }};
  ui.hidden=tray.hidden=false;
  input.addEventListener('input',()=>update());
  for(const b of buttons)b.addEventListener('click',()=>{filter=b.dataset.pick;update()});
  clear.addEventListener('click',()=>{reset();input.focus()});
  root.addEventListener('click',ev=>{
    if(ev.target.closest('summary'))queueMicrotask(stash);
    const dest=ev.target.closest('[data-read-key]');
    if(!dest||ev.metaKey||ev.ctrlKey||ev.shiftKey)return;
    stash();
    try{sessionStorage.setItem('at-parent',key);sessionStorage.setItem('at-address',new URL(dest.href).pathname)}catch{}
  });
  update(false);restore();
 }
 function showTarget(id){
  const t=by(id);if(!t)return;
  books.lecturas?.locate(t);books.deuda?.locate(t);
  if(t.dataset.drawing)pick(by('atlas-lamina-patio'),'view',t.dataset.drawing);
  if(t.dataset.panel){
    const home=by('casa-visual');
    if(t.hidden)pick(home,'floor','todos');
    pick(home,'space',t.dataset.panel);
  }
  const facade=t.closest('[data-facade-panel]');if(facade)pick(by('estilos-fachadas'),'facade',facade.dataset.facadePanel);
  const zone=t.closest('[data-map-note]');if(zone)pick(by('mapa-conexiones'),'map-pick',zone.dataset.mapNote);
 }
 document.addEventListener('atlas-before-view',e=>showTarget(e.detail.id));
 window.addEventListener('popstate',()=>Object.values(books).forEach(t=>t.restore()));
 const dataAttrs={
   'casa-visual':['house-mode','floor','space','house-angle','house-gap'],
   'mapa-conexiones':['map-pick','orbit','explode'],
   'estilos-fachadas':['facade','context'],
   'atlas-lamina-patio':['view'],
   'estudio-escalera':['projection','phase','position']
 };
 async function copyAddress(note,link){
   note.hidden=false;
   try{
    await navigator.clipboard.writeText(link);
    note.textContent='Enlace copiado';
   }catch{
    const field=document.createElement('input');
    field.type='url';field.value=link;field.readOnly=true;
    field.setAttribute('aria-label','Selecciona y copia el enlace');
    note.replaceChildren(field);field.select();
   }
 }
 const topLink=id=>new URL('/#'+id,location.origin);
 function viewLink(root){
  const u=topLink(root.id);
  u.searchParams.set('vista',root.id);
  for(const k of dataAttrs[root.id]){
    const btn=$('button[data-'+k+'][aria-pressed="true"]',root);
    const field=$('input[type="range"][data-'+k+']',root);
    const val=k==='position'?$('[data-study]',root)?.dataset.position:(field?.value??btn?.getAttribute('data-'+k));
    if(val!=null)u.searchParams.set(k,val);
  }
  return u.href;
 }
 function applyConfig(){
   const params=new URL(location.href).searchParams,id=here();
   if(params.get('vista')!==id||!Object.hasOwn(dataAttrs,id))return;
   const area=by(id);
   for(const name of dataAttrs[id]){
     const v=params.get(name);if(v===null)continue;
     if(name==='position'){
       if(v==='B')$('[data-change]',area)?.click();
       continue;
     }
     const field=$('input[type="range"][data-'+name+']',area);
     if(field){
       if(/^-?\d{1,3}$/.test(v)){
         field.value=v;field.dispatchEvent(new Event('input',{bubbles:true}));
       }
     }else{
       const button=all('button[data-'+name+']',area).find(t=>t.getAttribute('data-'+name)===v&&!t.hidden);
       if(button)button.click();
     }
   }
 }
 for(const id of Object.keys(dataAttrs)){
   const el=by(id),parent=el?.closest('[data-atlas-view]');
   if(!parent||!el)continue;
   const bar=document.createElement('div');
   bar.className='state-share';
   bar.innerHTML='<button type="button" class="cc-text"><svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"><path d="M9 15l6-6M7 11l-2 2a4.3 4.3 0 0 0 6 6l2-2m-2-10 2-2a4.3 4.3 0 0 1 6 6l-2 2"/></svg>Copiar enlace a esta vista</button><output role="status"></output>';
   $('button',bar).addEventListener('click',()=>copyAddress($('output',bar),viewLink(el)));
   parent.append(bar);
 }
 for(const b of all('[data-copy-addr]'))b.addEventListener('click',()=>copyAddress($('.copy-note',b.parentElement.parentElement),new URL(b.dataset.copyAddr,location.origin).href));
(function stair(){
 const el=$('[data-study]');if(!el)return;
 const frame=$('#ep-drawing',el);
 let moved=false,projection='planta',phase='a';
 const ink='#193645',pale='#89a298',clay='#a34527',ever='#106452';
 const box=(x,y,w,h,bg,stroke='none',weight=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${bg}" stroke="${stroke}" stroke-width="${weight}"/>`;
 const line=(x,y,a,b,color=ink,width=1,dash='')=>`<path d="M${x},${y}L${a},${b}" fill="none" stroke="${color}" stroke-width="${width}" stroke-dasharray="${dash}"/>`;
 const label=(x,y,t,size=13.5,color=ink,anchor='middle',weight=600)=>`<text x="${x}" y="${y}" font-size="${size}" style="fill:${color}" text-anchor="${anchor}" font-weight="${weight}">${t}</text>`;
 const draw=(w,h,body,description)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${description}">${body}</svg>`;
 const slash=(x,y)=>line(x-3,y+3,x+3,y-3);
 const dimension=(x,y,x1,n)=>line(x,y,x1,y,pale)+slash(x,y)+slash(x1,y)+label((x+x1)/2,y-6,n,12.8);
 const repeats=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 const variables={wallStart:2.6,wallEnd:4.1,position:[1.20,2.85],width:1.05,risers:16,tread:.28,rise:2.8,landing:1.05};
 const fmt=n=>n.toFixed(2);
 function paint(){
  const {wallStart,wallEnd,position,width,risers,tread,rise,landing}=variables;
  const axis=position[+moved]+width/2,run=(risers-1)*tread;
  const left=axis-width/2,right=axis+width/2;
  const clear=Math.max(0,Math.min(right,wallEnd)-Math.max(left,wallStart));
  const free=clear>=width-0.0001, accent=free?ever:clay, pos=moved?'B':'A';
  const message=free?'El tramo se alinea con el paso':'El eje de salida da al muro';
  el.dataset.position=pos;
  function plan(upper){
   const u=52,y=94,r=30, x=r+left*u, w=width*u, a=x+w/2, d=y+landing*u,end=d+run*u, A=r+wallStart*u,B=r+wallEnd*u,W=250;
   let svg=label(r,31,upper?'Planta alta':'Planta baja',17,ink,'start',630)+label(280,31,upper?'+2.80':'±0.00',14,ink,'end');
   svg+=box(r,y,W,321,'#fcfaf5')+repeats(10,k=>line(r,y+k*35,r+W,y+k*35,'#eae6db',.9))+repeats(7,k=>line(r+20+35*k,y,r+20+35*k,y+319,'#eae6db',.9));
   svg+=box(r-5,y-22,7,322,ink)+box(r+W-2,y-22,7,322,ink);
   if(upper){
    svg+=dimension(A,66,B,fmt(wallEnd-wallStart)+' m')+box(r,y-6,A-r,8,ink)+box(B,y-6,W+r-B,8,ink);
    svg+=box(x,y+2,w,d-y-2,free?'#cde6da':'#f9dcce',accent)+box(x,d,w,run*u,'#f5f0e5',ink,2);
    svg+=line(x,y+2,x,y-22,accent,1,'3 3')+line(x+w,y+2,x+w,y-22,accent,1,'3 3');
    if(!free)svg+=line(x,y-2,x+w,y-2,clay,6);
   }else{
    svg+=dimension(x,66,x+w,fmt(width)+' m')+box(r,y-6,W,8,ink);
    svg+=box(x,d,w,run*u,'#e6efeb');
    svg+=box(x,end,w,43,'#d2e5dc');
   }
   svg+=repeats(risers,k=>line(x,d+k*tread*u,x+w,d+k*tread*u,(!upper&&k<=7)?pale:ink,1.25,(!upper&&k<=7)?'4 3':''));
   svg+=line(x,d,x,end,ink,2)+line(x+w,d,x+w,end,ink,2);
   svg+=line(a,end+15,a,upper?(free?75:106):d+14,accent,2.4);
   const endArrow=upper?(free?75:106):d+14;
   svg+=`<path d="M${a-6},${endArrow+9}l6,-9 6,9" stroke="${accent}" stroke-width="2.6" fill="none"/>`;
   const side=moved?-1:1,edge=moved?x:x+w,tx=edge+side*15,anchor=moved?'end':'start';
   svg+=label(tx,229,upper?'Hueco':'Sube',14,ink,anchor)+label(tx,248,upper?'en losa':fmt(run)+' m',13,ink,anchor,420);
   if(upper){
    svg+=label(tx,119,free?'Salida':'Tabique',13,accent,anchor);
    if(!free)svg+=line(a-7,y-10,a+7,y+4,clay,2.6)+line(a-7,y+4,a+7,y-10,clay,2.6);
   }else{
    svg+=line(x-5,d+u*2.05,x+w+5,d+u*1.75,ink,2);
    svg+=label(tx,396,'Arranque',13,ever,anchor);
   }
   svg+=label(30,442,'E-01 · '+pos,13,ink,'start')+label(280,442,upper?(free?'Paso alineado':'Giro necesario'):'Ancho del tramo',13,accent,'end');
   return draw(310,460,svg,(upper?'Planta alta. '+message:'Planta baja. Escalera de 1.05 m de ancho')+' · Posición '+pos);
  }
  function section(){
   const u=68,initial=125,base=292,top=base-u*rise,start=initial+run*u,stop=start+landing*u;
   let svg=label(34,30,'Corte por el eje de la escalera',18,ink,'start')+label(577,30,'E-01 · '+pos,15,accent,'end');
   svg+=line(28,top,586,top,pale,1,'5 5')+box(33,top,initial-33,12,ink)+box(start,top,570-start,12,ink)+box(33,base,537,12,ink);
   svg+=line(initial,top,initial,base,pale,1,'4 5')+line(start,top,start,base,pale,1,'4 5')+dimension(initial,80,start,'Hueco · '+fmt(run)+' m');
   let path='M'+initial+' '+base;
   for(let i=0;i<risers;i++)path+='v-'+rise*u/risers+(i<risers-1?'h'+tread*u:'');
   svg+=`<path d="${path} l0 14 L${initial+26} ${base}Z" fill="#ecdbbc" stroke="${ink}" stroke-width="2.3"/>`;
   svg+=line(initial,base-69,start,top-62,ever,2.5)+repeats(6,k=>line(initial+run*u*k/5,base-69-(rise*u-7)*k/5,initial+run*u*k/5,base-12-rise*u*k/5,ever,1.5));
   if(!free)svg+=box(stop,top-62,9,62,clay);
   const tx=free?stop+60:stop-8;
   svg+=line(start+4,top-16,tx,top-16,accent,2.8)+`<path d="M${tx-7} ${top-22}l7 6 -7 6" stroke="${accent}" stroke-width="2.4" fill="none"/>`;
   svg+=label(577,132,free?'Paso abierto':'Muro en el eje',14,accent,'end');
   svg+=label(36,90,'+2.80',14,ink,'start')+label(36,282,'±0.00',14,ink,'start');
   svg+=label(563,246,'16 peraltes',15,ink,'end')+label(563,267,'de 17.5 cm',15,ink,'end',430)+dimension(initial,337,start,'15 huellas de 28 cm');
   return draw(610,355,svg,'Corte ilustrativo. Los niveles están separados 2.80 m. '+message);
  }
  frame.innerHTML=(projection==='corte'?'':'<div class="ep-pair">'+plan(false)+plan(true)+'</div>')+(projection==='planta'?'':'<div class="ep-cut">'+section()+'</div>');
  $('[data-pos]',el).textContent='Posición '+pos;
  $('[data-consequence]',el).textContent=message;
  $('[data-describe]',el).textContent=free?'Al desplazar 1.65 m el tramo y el hueco, los 1.05 m de ancho coinciden con la abertura. Falta revisar qué espacio se pierde al lado.':'El tramo cabe abajo. Arriba, el descanso obliga a girar antes de cruzar la abertura. La coincidencia frontal es de '+fmt(clear)+' m.';
  $('[data-change]',el).innerHTML=(free?'Volver a la posición A':'Probar la posición B')+' <span aria-hidden="true">→</span>';
  $('#ep-reading',el).textContent=({
   a:free?'Diseño · Revisa que el nuevo arranque deje libre el acceso en planta baja.':'Diseño · Compara el paso directo con el espacio que necesitaría una persona para girar.',
   b:free?'Coordinación · El hueco se desplaza en la planta alta. Antes de aceptar la posición hay que comprobar apoyos, trabes y altura libre.':'Coordinación · En el corte, el muro aparece al final del descanso. Revisa el eje y el borde de la losa.',
   c:'Obra · La revisión '+pos+' cambia el trazo. Comprueba el hueco, los 16 peraltes y la protección del borde con el mismo identificador de tramo.'
  })[phase];
  $('[data-ep-map]',el).dataset.spaceMap=phase;
  for(const b of all('[data-phase]',el))pressed(b,b.dataset.phase===phase);
  for(const b of all('[data-projection]',el))pressed(b,b.dataset.projection===projection);
 }
 for(const s of all('.ep-options button, .ep-steps button,[data-change],[data-study-reset]',el))s.addEventListener('click',()=>{
   if(s.dataset.projection)projection=s.dataset.projection;
   if(s.dataset.phase)phase=s.dataset.phase;
   if(s.hasAttribute('data-change'))moved=!moved;
   if(s.hasAttribute('data-study-reset')){moved=false;phase='a';projection='planta'}
   paint();
 });
 for(const group of all('[hidden]',el))group.hidden=false;
 $('[data-describe]',el).setAttribute('role','status');$('#ep-reading',el).setAttribute('role','status');
 paint();
})();
 showTarget(here());applyConfig();
 if(here() && (by(here())?.matches('[data-panel],[data-drawing]') || (history.state?.atHash===here()&&Number.isFinite(history.state.atY)))){
  const target=by(here()),anchor=history.state?.atHash===here()?history.state.atY:null;
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
    if(Number.isFinite(anchor))scrollTo(0,anchor);
    else if(target)target.scrollIntoView({block:'nearest'});
  }));
 }
})();
