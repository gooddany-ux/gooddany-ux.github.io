/* Atlas visual. Las direcciones conservan el identificador documental de cada apartado. */
(() => {
  'use strict';
  const one=(s,root=document)=>root.querySelector(s);
  const all=(s,root=document)=>Array.from(root.querySelectorAll(s));
  const by=id=>document.getElementById(id);
  const root=document.body;
  const groups=JSON.parse(by('at-pages').textContent);
  const pages=groups.flatMap(group=>group.pages.map(([id,label])=>({id,label,group})));
  const views=all('[data-atlas-view]');
  const viewFor=id=>views.find(v=>v.dataset.atlasView===id);
  const content=one('main.wrap'), cover=by('atlas-inicio'), map=by('mapa-auditoria');
  const rail=one('.at-rail'), pager=one('.at-reader-next'), tabs=one('.at-tabs');
  const chooser=one('select',rail), top=one('.at-top'), toc=by('at-index-panel');
  const btnMenu=one('.at-drawer-trigger'), art=by('at-art-panel');
  const finder=by('at-finder'), input=by('ccq-input'), search=by('cc-buscar'), homeSlot=by('at-home-search');
  const results=by('ccq-results'), summary=by('ccq-state'), box=by('at-suggest'), clear=by('ccq-clear');
  const title=document.title;
  if (!pages.every(p=>by(p.id)&&viewFor(p.id)) || !cover || !map || !search) return;

  function labelLink(link,item){
    link.setAttribute('href','#'+(item?.id || 'atlas-inicio'));
    one('b',link).textContent=item?.label || 'Portada';
  }
  function current(el,yes,what='page'){
    if (yes) el.setAttribute('aria-current',what);
    else el.removeAttribute('aria-current');
  }
  function drawNav(page){
    const group=page?.group;
    const key=group?.id || 'inicio';
    for(const a of all('[data-at-chapter]'))current(a,a.dataset.atChapter===key);
    for(const a of all('a[href^="#"]',toc))current(a,a.hash==='#'+(page?.id || 'atlas-inicio'));
    rail.hidden=pager.hidden=!group;
    if (!group) return;
    if (rail.dataset.now!==key) {
      one('.at-where').textContent=group.title;
      rail.dataset.now=key;
      tabs.replaceChildren();
      chooser.replaceChildren();
      for(const [id,text] of group.pages){
        const link=document.createElement('a');
        link.href='#'+id;
        link.textContent=text;
        tabs.append(link);
        chooser.add(new Option(text,id));
      }
    }
    for(const a of all('a',tabs))current(a,a.hash==='#'+page.id);
    chooser.value=page.id;
    const marked=one('[aria-current]',tabs);if(marked&&tabs.scrollWidth>tabs.clientWidth)tabs.scrollLeft=marked.offsetLeft-tabs.offsetLeft-12;
    const pos=pages.indexOf(page);
    labelLink(one('.at-prev',pager),pages[pos-1]);
    labelLink(one('.at-next',pager),pages[pos+1]);
  }
  const locationID=()=>{
    try{return decodeURIComponent(location.hash.slice(1))}catch{return ''}
  };
  function pageFor(target) {
    if (!target || target===cover || cover.contains(target) || search.contains(target))return;
    const view=target.closest('[data-atlas-view]');
    if(view)return pages.find(p=>p.id===view.dataset.atlasView);
    if(target===map || target.id==='flujo')return pages.find(p=>p.id==='mapa-auditoria');
  }
  function ensureVisible(target) {
    if(!target)return;
    const c=target.closest('[data-cce-card], [data-cce-family]');
    if(target.closest('[data-g30]')?.hidden || target.closest('[data-g30-lane]')?.hidden){by('g30-select').value='';by('g30-select').dispatchEvent(new Event('change'));}
    if(target.closest('.cc-doc')?.hidden){by('cc-filter').value='';by('cc-filter').dispatchEvent(new Event('input'));}
    let node=target;
    while(node && node!==content){
      if(node.tagName==='DETAILS')node.open=true;
      node=node.parentElement;
    }
    const details=target.matches('[data-cce-card],[data-g30]')&&one('details',target);
    if(details)details.open=true;
    if(c){
      const entry=target.closest('[data-cce-card]');
      if(c.hidden || c.closest('[data-cce-family]')?.hidden)resetSpaces();
      if(entry){const a=entry.closest('details.at-family');if(a)a.open=true;const b=one('details',entry);if(b)b.open=true;}
      filterState();
    }
    if(target.closest('.cc-doc')){const card=target.closest('.cc-doc').querySelector('details');if(card)card.open=true;}
    if(target.matches('details.debt-item'))target.open=true;
    if(target.hasAttribute('data-list-section')&&target.tagName==='DETAILS')target.open=true;

    const mode=target.closest('[data-start-panel][hidden]');
    if(mode)one('[data-start-mode="'+mode.dataset.startPanel+'"]')?.click();
    const sample=target.closest('[data-lab-case][hidden]');
    if(sample){
      one('[data-lab-select-case="'+sample.dataset.labCase+'"]')?.click();
      one('[data-lab-select-step="'+sample.dataset.labStep+'"]')?.click();
    }
  }
  function pointAt(target){
    if(!target || !target.getClientRects().length)return;
    if(!target.matches('a, button, input, select, summary, [tabindex]'))target.tabIndex=-1;
    target.focus({preventScroll:true});
  }
  let previous, sequence=0, returnY=null, returnSpaceFocus=null, recentSpaceField=null;
  if ('scrollRestoration' in history)history.scrollRestoration='manual';
  function rememberScroll(){
    const token=locationID();
    const focus=document.activeElement;
    const focusID=root.dataset.atVisible==='cc-espacios-vivienda'?(focus && /^cce-(q|g|k)$/.test(focus.id)?focus.id:recentSpaceField):null;
    if(previous===token)history.replaceState({...history.state,atY:window.scrollY,atHash:token,atSpaceFocus:focusID,
      atSpaceValues:root.dataset.atVisible==='cc-espacios-vivienda'?spaces.map(el=>el.value):null},'');
  }
  function route(first=false){
    const id=locationID(), target=by(id);
    if(id==='atlas-lectura'||id==='contenido'){
      const visible=views.find(v=>!v.classList.contains('at-off'));
      pointAt(cover.hidden&&visible?visible:cover);
      scrollTo(0,0);
      return;
    }
    document.dispatchEvent(new CustomEvent('atlas-before-view',{detail:{id}}));
    const page=pageFor(target);
    const which=page?.id || 'atlas-inicio', view=viewFor(which);
    const change=root.dataset.atVisible!==which;
    const restore=returnY, focusRestore=returnSpaceFocus;
    returnY=returnSpaceFocus=null;
    if(change){
      root.dataset.atVisible=which;
      cover.hidden=!!page;
      map.classList.toggle('at-off', !view||!map.contains(view));
      for(const pane of views)pane.classList.toggle('at-off',pane!==view);
      drawNav(page);
      document.title=page?page.label+' · '+title:title;
    }
    const saved=history.state;
    if(which==='cc-espacios-vivienda' && saved?.atHash===id && saved.atSpaceValues?.length===spaces.length){
      if(spaces.some((el,i)=>el.value!==saved.atSpaceValues[i])){
        spaces.forEach((el,i)=>{el.value=saved.atSpaceValues[i]});
        spaces[0].dispatchEvent(new Event('input'));
      }
    }
    ensureVisible(target);
    previous=id;document.dispatchEvent(new CustomEvent('atlas-after-view',{detail:{id,which}}));
    const turn=++sequence;
    const isTop=!target || id===which || ['flujo','cc-mapa-titulo','cc-buscar'].includes(id);
    function position(){
      if(turn!==sequence)return;
      if(restore!==null)scrollTo(0,restore);
      else if(isTop)scrollTo(0,0);
      else if(target.getClientRects().length){
        const marker=target.matches('[data-at-plate-panel]')?target.closest('.at-sheet-body'):target;
        const y=marker.getBoundingClientRect().top+scrollY-top.offsetHeight-(rail.hidden?0:rail.offsetHeight)-16;
        scrollTo(0,Math.max(0,y));
      }
      if(focusRestore && restore!==null)pointAt(by(focusRestore));
      else if (id==='cc-buscar')input.focus({preventScroll:true});
      else if(!first&&restore===null)pointAt(isTop?(view||cover):target);
    }
    position();
    requestAnimationFrame(()=>requestAnimationFrame(position));
  }
  function go(id){
    if(locationID()===id)route();
    else{rememberScroll();location.hash=id;}
  }
  function lock(){
    root.classList.toggle('at-locked',!!one('dialog[open]'));
  }
  function closeResults(){
    box.hidden=results.hidden=true;
    input.setAttribute('aria-expanded','false');
    input.removeAttribute('aria-activedescendant');
  }
  function closeDialog(d){
    if(!d?.open)return;
    d.close();
    if(d===finder){
      closeResults();
      homeSlot.append(search);
    }
    if(d===toc)btnMenu.setAttribute('aria-expanded','false');
    lock();
  }
  function openDialog(d){
    const last=one('dialog[open]');
    if(last && last!==d)closeDialog(last);
    if(d===finder)by('at-find-slot').append(search);
    if(d===toc)btnMenu.setAttribute('aria-expanded','true');
    d.showModal();lock();
    if(d===finder){
      input.focus();
      input.select();
      renderResults();
    }
  }
  for (const d of [toc,art,finder]){
    one('[data-at-exit]',d).addEventListener('click',()=>closeDialog(d));
    d.addEventListener('click',e=>{
      const b=d.getBoundingClientRect();
      if(e.target===d && (e.clientX<b.x || e.clientX>b.right || e.clientY<b.y || e.clientY>b.bottom))closeDialog(d);
    });
    d.addEventListener('cancel',e=>{e.preventDefault();closeDialog(d)});
  }
  btnMenu.addEventListener('click',()=>openDialog(toc));
  one('.at-find-trigger').addEventListener('click',()=>openDialog(finder));
  one('.at-enlarge').addEventListener('click',()=>openDialog(art));
  one('.at-up').addEventListener('click',()=>{scrollTo(0,0);pointAt(viewFor(root.dataset.atVisible)||cover)});
  chooser.addEventListener('change',()=>go(chooser.value));
  document.addEventListener('click',e=>{
    const a=e.target.closest('a[href]');
    if(!a || e.metaKey||e.ctrlKey||e.altKey||e.shiftKey||e.button!==0)return;
    if(a.classList.contains('at-skip')){
      e.preventDefault();pointAt(viewFor(root.dataset.atVisible)||cover);scrollTo(0,0);return;
    }
    rememberScroll();
    const d=a.closest('dialog[open]');if(d===by('mesa-atlas'))return;
    if(d && d!==by('mesa-atlas')) closeDialog(d);
    if(search.contains(a))closeResults();
    if(a.origin!==location.origin || a.pathname!==location.pathname || !a.hash)return;
    // A link to the open chapter must also work from the bottom of that chapter.
    if(location.hash===a.hash){e.preventDefault();route();}
  },true);
  window.addEventListener('popstate',e=>{
    const state=e.state;
    if(state && state.atHash===locationID() && Number.isFinite(state.atY)){returnY=state.atY;returnSpaceFocus=state.atSpaceFocus;}
  });
  window.addEventListener('hashchange',()=>{if(by('mesa-atlas')?.open)by('mesa-atlas').close();else closeDialog(one('dialog[open]'));closeResults();route()});
  window.addEventListener('pagehide',rememberScroll);
  const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/(\d)\s*[x×]\s*(\d)/g,'$1x$2').replace(/[^a-z0-9]+/g,' ').trim();
  const stem=t=>t.length>4?t.replace(/iones$/,'ion').replace(/s$/,''):t;
  const directory=JSON.parse(by('at-directory').textContent).map(x=>({
    ...x,
    terms:normalize(x.kind+' '+x.title+' '+x.text),
    name:normalize(x.title)
  }));
  const aliases=new Map(Object.entries({habitacion:'recamara',dormitorio:'recamara',living:'sala',garaje:'cochera',garage:'cochera',aseo:'bano'}));
  let active=-1;
  function highlight(i){
    const list=all('[role=option]',results);
    if(!list.length)return;
    active=(i+list.length)%list.length;
    list.forEach((a,n)=>a.setAttribute('aria-selected',String(n===active)));
    input.setAttribute('aria-activedescendant',list[active].id);
    list[active].scrollIntoView({block:'nearest'});
  }
  function renderResults(){
    const raw=normalize(input.value);
    const exact=raw.replace(/^([a-l]) (\d{1,2})$/, '$1$2');
    const support=directory.some(item=>item.key===exact && item.id.startsWith('/indice.html#apoyo-'));
    const q=raw.replace(/^([clfht]) ?(\d{1,2})$/,(_,k,v)=>k+v.padStart(2,'0'));
    clear.hidden=!input.value;
    results.replaceChildren();
    closeResults();active=-1;
    if(!q){summary.textContent='';return}
    const keys=q.split(' ').map(stem);
    const canonical=keys.map(k=>aliases.get(k)||k).join(' ');
    const scores=[];
    for(const item of directory){
      const fromIndex=support && item.key===exact && item.id.startsWith('/indice.html#apoyo-');
      if(!fromIndex && !keys.every(k=>item.terms.includes(k)||(aliases.has(k) && item.terms.includes(aliases.get(k)))))continue;
      const entrance=(q==='empresa' && item.id==='/indice.html#empresa') ||
        (q==='programa' && item.id==='/indice.html#programa');
      const score=(entrance?850:0)+(fromIndex?600:0)+(item.key===q?300:0)+(item.name===q?180:item.name===canonical?140:item.name.startsWith(q)?90:item.name.includes(q)?55:0)
        +keys.reduce((n,k)=>n+(item.name.includes(aliases.get(k)||k)?10:0),0)+(item.id==='plan-unico-diseno'&&q==='8x18'?36:0);
      scores.push({item,score});
    }
    scores.sort((a,b)=>b.score-a.score||a.item.title.localeCompare(b.item.title,'es'));
    summary.textContent=scores.length?scores.length+(scores.length===1?' coincidencia':' coincidencias'):'Sin resultados. Prueba con «sala», «corte» o «T03».';
    for(const [n,{item}] of scores.entries()){
      const li=document.createElement('li'),link=document.createElement('a'),kind=document.createElement('small'),txt=document.createElement('span');
      li.setAttribute('role','presentation');link.href=item.id[0]==='/'?item.id:'#'+item.id;
      link.id='at-result-'+n;
      link.setAttribute('role','option');link.setAttribute('aria-selected','false');
      txt.textContent=item.title;kind.textContent=item.kind;
      link.append(txt,kind);li.append(link);results.append(li);
    }
    box.hidden=false;results.hidden=!scores.length;
    input.setAttribute('aria-expanded',String(!!scores.length));
    results.scrollTop=0;
  }
  search.hidden=false;
  input.addEventListener('input',renderResults);
  input.addEventListener('focus',()=>{if(input.value)renderResults()});
  input.addEventListener('click',()=>{if(input.value && box.hidden)renderResults()});
  input.addEventListener('keydown',e=>{
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){
      if(box.hidden)renderResults();
      e.preventDefault();highlight(e.key==='ArrowDown'?active+1:active<0?-1:active-1);
    }
    if(e.key==='Enter'&&!box.hidden){
      const a=all('a',results)[Math.max(0,active)];
      if(a){e.preventDefault();a.click()}
    }
    if(e.key==='Escape'){
      e.preventDefault();
      if(finder.open)closeDialog(finder);
      else{closeResults();input.blur()}
    }
  });
  clear.addEventListener('click',()=>{input.value='';renderResults();input.focus()});
  for(const b of all('[data-ccq]'))b.addEventListener('click',()=>{
    input.value=b.dataset.ccq;input.focus();renderResults();
  });
  document.addEventListener('pointerdown',e=>{if(!search.contains(e.target))closeResults()});
  document.addEventListener('focusin',e=>{if(!search.contains(e.target))closeResults()});
  document.addEventListener('keydown',e=>{
    if (e.defaultPrevented || one('dialog[open]') || e.target.closest('input,textarea,select,[contenteditable]')) return;
    if((e.key==='/'&&!e.altKey&&!e.metaKey&&!e.ctrlKey)||((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k')){
      e.preventDefault();openDialog(finder);
    }
  });
  const spaces=['cce-q','cce-g','cce-k'].map(by);
  const reset=by('at-space-reset');
  for(const el of spaces)el.addEventListener('focus',()=>{recentSpaceField=el.id;rememberScroll()});
  for(const el of spaces){
    el.addEventListener('input',rememberScroll);
    el.addEventListener('change',rememberScroll);
  }
  window.addEventListener('scrollend',()=>{
    if(root.dataset.atVisible==='cc-espacios-vivienda' && spaces.includes(document.activeElement))rememberScroll();
  });
  function filterState(){reset.hidden=!spaces.some(el=>el.value)}
  function resetSpaces(){spaces.forEach(el=>el.value='');spaces[0].dispatchEvent(new Event('input'));filterState()}
  for (const el of spaces)for(const ev of ['input','change'])el.addEventListener(ev,filterState);
  reset.addEventListener('click',()=>{resetSpaces();spaces[0].focus()});
  // Reuse the residential and work-group filters. Their cards and anchors stay in place.
  function groupEntries(laneSelector,cardSelector,fields,noun){
    const lanes=all(laneSelector);
    if(!lanes.length)return;
    const toggle=document.createElement('button');
    toggle.type='button';toggle.className='at-toggle-groups';
    const bar=document.createElement('div');
    bar.className='at-toggle-bar';bar.append(toggle);lanes[0].before(bar);
    const entries=lanes.map((lane,i)=>{
      const panel=document.createElement('details'),head=document.createElement('summary');
      const old=one('.cce-head,.g30-head',lane),grid=one('.cce-grid,.g30-grid',lane);
      const number=document.createElement('span');
      number.className='at-row-number';number.textContent=String(i+1).padStart(2,'0');
      const count=one('span',old)||document.createElement('span');
      count.className='at-row-count';
      const cards=all(cardSelector,lane);
      head.append(old.querySelector('svg')||number,one('h4',old),count);
      panel.className='at-family';panel.open=i===0;
      panel.append(head,grid);old.replaceWith(panel);
      panel.addEventListener('toggle',caption);
      return {lane,panel,cards,count};
    });
    function caption(){
      const visible=entries.filter(e=>!e.lane.hidden);
      toggle.hidden=!visible.length;
      toggle.textContent=visible.every(e=>e.panel.open)?'Plegar grupos':'Desplegar grupos';
    }
    function refresh(){
      const filtering=fields.some(el=>el.value);
      entries.forEach(({panel,cards,count},i)=>{
        const n=cards.filter(c=>!c.hidden).length;
        count.textContent=n+' '+noun+(n===1?'':'s');
        panel.open=filtering?n>0:i===0;
      });
      caption();
    }
    toggle.addEventListener('click',()=>{
      const expand=entries.some(e=>!e.lane.hidden&&!e.panel.open);
      for(const e of entries)if(!e.lane.hidden)e.panel.open=expand;
      caption();
    });
    for(const el of fields)el.addEventListener(el.tagName==='SELECT'?'change':'input',refresh);
    refresh();
  }
  groupEntries('[data-cce-family]','[data-cce-card]',spaces,'ficha');
  groupEntries('[data-g30-lane]','[data-g30]',[by('g30-select')],'grupo');
  // Derive this shortcut from the seven existing headings so order and names stay in sync.
  const jump=document.createElement('select');
  jump.setAttribute('aria-label','Ir a un hito del Plan Único de Diseño');
  jump.className='at-plan-jump';
  const placeholder=new Option('Ir a un hito…','');placeholder.disabled=true;
  jump.add(placeholder);
  for(const link of all('#plan-unico-diseno .pud-item h3 a')){
    const item=link.closest('[data-hito]');
    jump.add(new Option(item.dataset.hito+' · '+link.textContent,item.id));
  }
  jump.selectedIndex=0;
  jump.addEventListener('change',()=>{go(jump.value);jump.selectedIndex=0});
  one('#plan-unico-diseno .pud-tools').prepend(jump);
  for(const pane of views){
    const h=one('h2,h3',pane);
    if(h){h.setAttribute('aria-level','1');pane.setAttribute('role','region');pane.setAttribute('aria-label',pages.find(p=>p.id===pane.dataset.atlasView).label)}
  }
  // Original section readers take care of their own filters and selections.
  root.classList.add('at-ready');
  if(history.state?.atHash===locationID() && history.state.atSpaceValues){
    returnY=history.state.atY??0;
    returnSpaceFocus=history.state.atSpaceFocus;
  }
  route(true);
})();
