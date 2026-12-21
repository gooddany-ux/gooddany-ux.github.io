/* El índice se publica completo en HTML. Estos controles facilitan su consulta sin pedir datos al servidor. */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const form = $('im-controls'), find = $('im-find'), stage = $('im-stage'), book = $('im-book');
  const fields = [find, stage, book], expand = $('im-expand');
  const groups = Array.from(document.querySelectorAll('.im-section'));
  const top = Array.from(document.querySelectorAll('.im-item'));
  const parts = Array.from(document.querySelectorAll('.im-sub'));
  const entries = [...top,...parts];
  const plain = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
  const words = s => plain(s).split(/\s+/).filter(Boolean);
  const hay = new Map();
  const title = el => el.querySelector(':scope > summary strong').textContent;
  // Una coincidencia de un apartado no cuenta como coincidencia de todos sus vecinos.
  for (const el of entries) {
    const own = el.classList.contains('im-sub') ? el.querySelector('.im-body') : el.querySelector('.im-detail');
    const parts = Array.from(own.children).filter(x => !x.matches('.im-children,.im-related,.im-return'));
    hay.set(el, plain([el.querySelector('summary').textContent,el.dataset.keys || '',...parts.map(n=>n.textContent)].join(' ')));
  }
  const displayed = () => top.filter(el=>!el.hidden);
  function reflect(){
    const shown = displayed();
    expand.hidden = !shown.length;
    expand.textContent = shown.length && shown.every(el=>el.open) ? 'Cerrar detalles' : 'Abrir detalles';
  }
  const result = $('im-results'), found = $('im-found');
  function filter(){
    const keys = words(find.value);
    const byId = entries.find(el => plain(el.dataset.key) === plain(find.value));
    const active = keys.length || stage.value || book.value;
    const matches = el => (!stage.value || el.dataset.stages.split(' ').includes(stage.value)) &&
      (!book.value || el.dataset.books.split(' ').includes(book.value)) &&
      (byId ? el === byId : keys.every(w=>hay.get(el).includes(w)));
    const matchesParts = parts.filter(el=>matches(el));
    const matchesTop = top.filter(el=>matches(el));
    const parents = new Set(matchesParts.map(el=>el.closest('.im-item')));
    for (const el of top) el.hidden = !parents.has(el) && !matchesTop.includes(el);
    for (const el of parts) {
      const owner=el.closest('.im-item');
      const wholeTopic=matchesTop.includes(owner) && keys.length && (!stage.value&&!book.value) && (byId===owner || keys.every(word=>plain(title(owner)).includes(word)));
      el.hidden=!matchesParts.includes(el) && !wholeTopic;
    }
    document.querySelectorAll('.im-children').forEach(el=>{
      const visible = el.querySelectorAll('.im-sub:not([hidden])');
      const total = el.querySelectorAll('.im-sub').length;
      el.hidden=!visible.length;
      el.closest('.im-item').querySelector('a[href^="#apartados-"]').hidden=!visible.length;
      el.firstElementChild.textContent = (visible.length === total ? total : visible.length+' de '+total)+' apartados de '+el.closest('.im-item').dataset.key;
    });
    for (const group of groups) group.hidden = !group.querySelector('.im-item:not([hidden])');
    const n = matchesTop.length, m = matchesParts.length;
    $('im-count').textContent = active ? n+' de 64 entradas · '+m+' de 147 apartados' :
      '52 capítulos · 12 temas transversales · 147 apartados';
    $('im-empty').hidden = !!(m+n);
    result.hidden = !active || !m && !n;
    found.replaceChildren();
    if (!result.hidden){
      const rank = el => keys.every(w=>plain(title(el)).includes(w)) ? 0 : 1;
      const list = [...matchesTop,...matchesParts].sort((a,b)=>rank(a)-rank(b));
      const fragment = document.createDocumentFragment();
      for (const el of list){
        const tag = document.createElement('a');
        tag.href = location.pathname+'#'+el.id;
        const code = document.createElement('span');
        code.textContent = el.dataset.key;
        tag.append(code,document.createTextNode(title(el)));
        fragment.appendChild(tag);
      }
      found.appendChild(fragment);
    }
    reflect();
  }
  function update(){
    const u = new URL(location.href);
    u.hash = '';
    for (const f of fields){
      if (f.value) u.searchParams.set(f.name,f.value);
      else u.searchParams.delete(f.name);
    }
    history.replaceState(null,'',u);
    filter();
  }
  function clearAll(){
    fields.forEach(f=>f.value='');
    update();
    find.focus();
  }
  let lastRestore = 0;
  function restore(){
    const request = ++lastRestore;
    const params = new URLSearchParams(location.search);
    for (const f of fields) f.value=params.get(f.name)||'';
    const el = $(location.hash.slice(1));
    if (el && (el.closest('.im-section')||el.matches('.im-section')) && fields.some(f=>f.value)){
      fields.forEach(f=>f.value='');
      history.replaceState(null,'',location.pathname+location.hash);
    }
    filter();
    if (!el) return;
    let parent = el;
    while (parent) {
      if (parent.tagName==='DETAILS') parent.open=true;
      parent=parent.parentElement;
    }
    const align = () => {
      if (request!==lastRestore || $(location.hash.slice(1))!==el) return;
      el.scrollIntoView({block:'start',behavior:'instant'});
    };
    requestAnimationFrame(align);
    if (document.fonts) document.fonts.ready.then(align);
    if (document.readyState!=='complete') window.addEventListener('load',align,{once:true});
    if(el.tagName==='DETAILS')el.firstElementChild.focus({preventScroll:true});
  }
  const topLink=$('im-back');
  const toggleBack=()=>{topLink.hidden=window.scrollY<Math.max(790,form.offsetTop+160)};
  addEventListener('scroll',toggleBack,{passive:true});
  toggleBack();
  form.hidden = false;
  form.addEventListener('submit',e=>{e.preventDefault();update()});
  find.addEventListener('input',update);
  for (const select of [stage,book]) select.addEventListener('change',update);
  $('im-reset').addEventListener('click',clearAll);
  expand.addEventListener('click',()=>{
    const list=displayed(), open=!list.every(el=>el.open);
    list.forEach(el=>el.open=open);
    if(!open) parts.forEach(el=>el.open=false);
    reflect();
  });
  top.forEach(el=>el.addEventListener('toggle',reflect));
  document.querySelectorAll('.im-table.is-long').forEach(box=>{
    const tools=box.querySelector('.im-tb-tools'), input=tools.querySelector('input');
    const status=tools.querySelector('[role="status"]'), rows=[...box.querySelectorAll('tbody tr')];
    let data;
    const show = () => {
      const tokens=words(input.value);
      if(!data) data=rows.map(row=>plain([...row.cells].map(c=>c.textContent).join(' ')));
      let count=0;
      rows.forEach((row,i)=>{
        row.hidden=!tokens.every(word=>data[i].includes(word));
        if(!row.hidden)count++;
      });
      status.textContent=count ? count+' de '+rows.length+' filas' : 'Sin coincidencias';
    };
    input.addEventListener('input',show);
    tools.querySelector('button').addEventListener('click',()=>{input.value='';show();input.focus()});
    tools.hidden=false;
  });
  document.addEventListener('click',event=>{
    const a=event.target.closest('a[href]');
    if (!a || event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button!==0) return;
    const url=new URL(a.href,location.href);
    if (url.origin!==location.origin || url.pathname!==location.pathname || !url.hash || !$(url.hash.slice(1))) return;
    event.preventDefault();
    if (url.href!==location.href) history.pushState(null,'',url);
    restore();
  });
  addEventListener('hashchange',restore);
  addEventListener('popstate',restore);
  restore();
})();
