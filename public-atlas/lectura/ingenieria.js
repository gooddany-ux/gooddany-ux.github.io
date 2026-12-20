(function(){
 'use strict';
 const $=id=>document.getElementById(id), all=(q,r=document)=>[...r.querySelectorAll(q)];
 const {data,edges,scenarios,sizes}=JSON.parse($('eng-data').textContent);
 const byId=Object.fromEntries(data.map(v=>[v.id,v]));
 const positions=data.map(n=>[n.x,n.y]);
 const NS='http://www.w3.org/2000/svg';
 const tabs=all('[data-e-tab]'),panes=all('.eng-screen');
 const map=$('scope-map');
 map.hidden=false;
 map.innerHTML=`<div class="eng-toolbar">
  <label>Pieza del sistema<select id="map-component"></select></label>
  <label>¿Qué cambia?<select id="scenario-select"><option value="">Ver relaciones</option></select></label>
  <div class="eng-zoom"><button type="button" id="zoom-out" aria-label="Alejar">−</button><button type="button" id="zoom-in" aria-label="Acercar">+</button><button type="button" id="fit-map">Ajustar</button><button type="button" id="reset-map">Restablecer</button></div></div>
 <div id="board" tabindex="0" role="group" aria-label="Diagrama de componentes. También puedes elegir una pieza con el selector.">
 <div id="eng-canvas"><div id="world">
 <svg id="wires" viewBox="0 0 1050 555" aria-hidden="true"><defs><marker id="arrow" viewBox="0 0 10 10" refX="8.7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#58776f"/></marker></defs><g id="wire-paths"></g></svg><div id="nodes"></div></div></div></div>
 <div class="eng-legend"><span class="chosen">Selección</span><span class="linked">Relación directa</span><span class="marked">A revisar por cambio</span><output id="zoom-label"></output></div>
 <p class="eng-hint">Arrastra una pieza para ordenar el esquema. La posición gráfica no modifica el proyecto.</p>
 <div id="scene-help" role="status" hidden></div>`;
 let active='modelo',factor=1,drag,fitMode=true,currentScreen='';
 const filter=$('map-component'),choice=$('scenario-select'),board=$('board');
 data.forEach(d=>{
  filter.add(new Option(d.name,d.id));
  const el=document.createElement('button');el.type='button';el.className='node';el.id='node-'+d.id;
  const num=document.createElement('span');num.textContent=String(d.num).padStart(2,'0');el.append(num,d.name);
  el.addEventListener('click',evt=>{if(drag?.moved&&evt.detail>0){drag=null;return}changeNode(d.id)});
  el.addEventListener('pointerdown',e=>{
   if(!e.isPrimary||e.button!==0)return;
   if(e.pointerType==='touch')return;
   drag={id:d.id,x:e.clientX,y:e.clientY,ox:d.x,oy:d.y,moved:false};
   el.setPointerCapture(e.pointerId);
  });
  el.addEventListener('pointermove',e=>{
   if(!drag||drag.id!==d.id||!el.hasPointerCapture(e.pointerId))return;
   const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(!drag.moved&&Math.hypot(dx,dy)<4)return;
   drag.moved=true;
   d.x=Math.round(Math.max(2,Math.min(1048-el.offsetWidth,drag.ox+dx/factor)));
   d.y=Math.round(Math.max(2,Math.min(553-el.offsetHeight,drag.oy+dy/factor)));
   if(!drag.frame)drag.frame=requestAnimationFrame(()=>{if(drag)drag.frame=null;draw()});
  });
  el.addEventListener('pointercancel',()=>drag=null);el.addEventListener('pointerup',()=>{if(drag?.moved)requestAnimationFrame(()=>drag=null)});
  $('nodes').append(el);
 });
 for(const [id,info] of Object.entries(scenarios))choice.add(new Option(info.name,id));
 function highlight(){
   const other=new Set(edges.flatMap(([a,b])=>a===active?[b]:b===active?[a]:[])),theme=scenarios[choice.value];
   for(const item of data){
    const btn=$('node-'+item.id);
    btn.setAttribute('aria-pressed',String(item.id===active));
    btn.classList.toggle('related',other.has(item.id));btn.classList.toggle('impact',!!theme?.ids.includes(item.id));
   }
   for(const path of $('wire-paths').children){
    path.classList.toggle('active',[path.dataset.a,path.dataset.b].includes(active));
    path.classList.toggle('impact',!!theme?.ids.includes(path.dataset.a)&&theme.ids.includes(path.dataset.b));
   }
 }
 function routeWire(A,B){
 const rect=d=>({id:d.id,x:d.x,y:d.y,w:$('node-'+d.id).offsetWidth,h:$('node-'+d.id).offsetHeight});
 const rects=data.map(rect),a=rect(A),b=rect(B),dx=b.x+b.w/2-a.x-a.w/2,dy=b.y+b.h/2-a.y-a.h/2;
 const horizontal=Math.abs(dx)>Math.abs(dy);
 const port=(r,sign)=>horizontal?{edge:[r.x+(sign>0?r.w:0),r.y+r.h/2],out:[r.x+(sign>0?r.w+18:-18),r.y+r.h/2]}:{edge:[r.x+r.w/2,r.y+(sign>0?r.h:0)],out:[r.x+r.w/2,r.y+(sign>0?r.h+18:-18)]};
 const sign=(horizontal?dx:dy)>=0?1:-1,from=port(a,sign),to=port(b,-sign);
 const xs=[...new Set([0,1050,from.out[0],to.out[0],...rects.flatMap(r=>[r.x-18,r.x+r.w+18])])].sort((a,b)=>a-b);
 const ys=[...new Set([0,590,from.out[1],to.out[1],...rects.flatMap(r=>[r.y-18,r.y+r.h+18])])].sort((a,b)=>a-b);
 const blocked=(x1,y1,x2,y2)=>rects.some(r=>Math.min(x1,x2)<r.x+r.w+7&&Math.max(x1,x2)>r.x-7&&Math.min(y1,y2)<r.y+r.h+7&&Math.max(y1,y2)>r.y-7);
 const key=(x,y)=>x+','+y,start=key(xs.indexOf(from.out[0]),ys.indexOf(from.out[1])),goal=key(xs.indexOf(to.out[0]),ys.indexOf(to.out[1]));
 const queue=[start],prev=new Map([[start,null]]);let found=false;
 for(let i=0;i<queue.length;i++){const k=queue[i];if(k===goal){found=true;break;}const [x,y]=k.split(',').map(Number);for(const [nx,ny]of [[x+1,y],[x-1,y],[x,y+1],[x,y-1]]){if(nx<0||ny<0||nx>=xs.length||ny>=ys.length)continue;const n=key(nx,ny);if(prev.has(n)||blocked(xs[x],ys[y],xs[nx],ys[ny]))continue;prev.set(n,k);queue.push(n);}}
 let points=[];if(found){for(let k=goal;k!==null;k=prev.get(k)){const [x,y]=k.split(',').map(Number);points.unshift([xs[x],ys[y]]);}}else points=[from.out,to.out];
 return [from.edge,...points,to.edge];
}
function draw(){for(const d of data){const el=$('node-'+d.id);el.style.left=d.x+'px';el.style.top=d.y+'px';}const group=$('wire-paths');group.replaceChildren();for(const[a,b]of edges){const p=document.createElementNS(NS,'path'),points=routeWire(byId[a],byId[b]);p.setAttribute('d',points.map(([x,y],i)=>(i?'L':'M')+x+','+y).join(' '));p.setAttribute('class','wire');p.dataset.a=a;p.dataset.b=b;p.setAttribute('marker-end','url(#arrow)');group.append(p);}highlight();}
 function chooseScene(){
  const pack=scenarios[choice.value],note=$('scene-help');
  highlight();note.hidden=!pack;if(!pack)return;
  const names=pack.ids.map(i=>byId[i].name).join(' · ');
  const lead=document.createElement('b');lead.textContent=pack.name+' · '+pack.ids.length+' piezas';
  const text=document.createElement('p');text.textContent=pack.text+' '+pack.limit;
  const list=document.createElement('p');list.textContent=names;note.replaceChildren(lead,text,list);
 }
 const clamp=n=>Math.min(2.1,Math.max(.24,n));
 function zoom(n,fit=false){
   if(!board.clientWidth)return;
   factor=clamp(n);fitMode=fit;
   $('world').style.transform='scale('+factor+')';
   $('eng-canvas').style.width=1050*factor+'px';$('eng-canvas').style.height=555*factor+'px';
   $('zoom-label').textContent=Math.round(100*factor)+' %';
   const node=byId[active];
   board.scrollTo((node.x+86)*factor-board.clientWidth/2,(node.y+40)*factor-board.clientHeight/2);
 }
 function adjust(preview=false){zoom(Math.min(1.1,Math.max(preview ? .78 : .24,Math.min((board.clientWidth-2)/1050,(parseFloat(getComputedStyle(board).maxHeight)-2)/555))),true)}
 function selectNode(id){
  active=id;filter.value=id;highlight();
  for(const el of all('.eng-part'))el.hidden=el.id!=='pieza-'+active;
  const node=byId[active];
  if(node&&(board.scrollWidth>board.clientWidth+1||board.scrollHeight>board.clientHeight+1))board.scrollTo((node.x+86)*factor-board.clientWidth/2,(node.y+40)*factor-board.clientHeight/2);
 }
 function changeNode(id){selectNode(id);history.replaceState(history.state,'','#pieza-'+id)}
 $('zoom-in').onclick=()=>zoom(factor*1.23);$('zoom-out').onclick=()=>zoom(factor/1.23);
 $('fit-map').onclick=()=>adjust();
 $('reset-map').onclick=()=>{data.forEach((d,i)=>[d.x,d.y]=positions[i]);drag=null;choice.value='';chooseScene();changeNode('modelo');draw();adjust(true)};
 filter.addEventListener('change',()=>changeNode(filter.value));
 choice.addEventListener('change',chooseScene);
 window.addEventListener('resize',()=>{if(fitMode&&!$('mapa').hidden)adjust(true)});
 const fold=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 for(const ui of all('.eng-filter')){
  ui.hidden=false;
  const rows=all('.eng-item',ui.parentElement),search=ui.querySelector('input'),out=ui.querySelector('output'),toggle=ui.querySelector('button');
  const texts=rows.map(r=>fold(r.textContent));
  const visible=()=>rows.filter(r=>!r.hidden),caption=()=>{
    const shown=visible();toggle.disabled=!shown.length;toggle.textContent=shown.length&&shown.every(r=>r.open)?'Cerrar detalles':'Desplegar todo';
  };
  function apply(){
    const terms=fold(search.value).split(/\s+/).filter(Boolean);
    rows.forEach((r,i)=>r.hidden=!terms.every(t=>texts[i].includes(t)));
    out.textContent=visible().length+' de '+rows.length;caption();
  }
  search.oninput=apply;
  toggle.onclick=()=>{const shown=visible(),open=!shown.every(r=>r.open);for(const row of shown)row.open=open;caption()};
  for(const row of rows)row.addEventListener('toggle',caption);apply();
 }
 const size=$('eng-size');
 size.innerHTML='<div class="eng-toolbar"><label>Incluir<select id="peso-tipo"><option value="">Módulos y datos</option><option>Módulos</option><option>Datos</option></select></label><label>Comparar<select id="peso-metrica"><option value="bytes">Tamaño en MB</option><option value="disponibles">Archivos disponibles</option></select></label></div><div class="eng-chart" aria-live="polite"></div>';
 function renderSize(){
  const kind=$('peso-tipo').value,m=$('peso-metrica').value;
  const rows=sizes.filter(r=>!kind||r.tipo===kind);
  const count=rows.reduce((n,r)=>n+r[m],0);
  const units=v=>m==='bytes'?(v/1e6).toLocaleString('es-MX',{maximumFractionDigits:2})+' MB':v.toLocaleString('es-MX')+' archivos';
  const box=size.querySelector('.eng-chart');box.replaceChildren();
  const cap=document.createElement('h3');cap.textContent=units(count);box.append(cap);
  for(const area of new Set(rows.map(r=>r.area))){
    const value=rows.filter(r=>r.area===area).reduce((n,r)=>n+r[m],0),percent=count?100*value/count:0;
    const line=document.createElement('div');line.className='eng-volume';
    const name=document.createElement('b');name.textContent=area;
    const mark=document.createElement('span'),fill=document.createElement('i');fill.style.width=percent+'%';mark.append(fill);
    const metric=document.createElement('span');metric.textContent=units(value)+' · '+percent.toFixed(2)+' %';
    line.append(name,mark,metric);box.append(line);
  }
 }
 $('peso-tipo').onchange=renderSize;$('peso-metrica').onchange=renderSize;renderSize();
 function route(first=false){
  const target=$(location.hash.slice(1)),pane=target?.closest('.eng-screen')||$('mapa');
  const previous=currentScreen;
  currentScreen=pane.id;
  for(const el of panes)el.hidden=el!==pane;
  for(const a of tabs)if(a.hash==='#'+currentScreen)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
  if(currentScreen==='mapa'){
    if(previous!==currentScreen){draw();adjust(true)}
    const node=target?.id.startsWith('pieza-')?target.id.slice(6):active;
    selectNode(node);
    if(target?.matches('.eng-part')&&(!first||location.hash!=='#mapa')){
      map.scrollIntoView({block:'start'});
    }
  }
  if(pane.querySelector('.eng-seq')){
    const chapters=all('.eng-chapter',pane),step=target?.matches('.eng-chapter')?target:chapters[0];
    for(const x of chapters)x.hidden=x!==step;
    for(const a of all('[data-item-go]',pane))if(a.hash==='#'+step.id)a.setAttribute('aria-current','step');else a.removeAttribute('aria-current');
  }
  if(target?.matches('details.eng-item')){
   if(target.hidden){const q=pane.querySelector('.eng-filter input');q.value='';q.dispatchEvent(new Event('input'))}
   target.open=true;requestAnimationFrame(()=>target.scrollIntoView());
  }else if(target?.matches('.eng-chapter'))requestAnimationFrame(()=>target.scrollIntoView({block:'nearest'}));
  else if(target?.matches('.eng-part'))requestAnimationFrame(()=>map.scrollIntoView({block:'start'}));
  else if(first||previous!==currentScreen)requestAnimationFrame(()=>scrollTo(0,0));
  document.title=tabs.find(a=>a.hash==='#'+currentScreen).textContent.slice(2).trim()+' · Explorador de ingeniería · CC Arquitectura';
 }
 window.addEventListener('hashchange',()=>route());
 route(true);document.fonts.ready.then(()=>{if(!$('mapa').hidden)draw()});
})();
