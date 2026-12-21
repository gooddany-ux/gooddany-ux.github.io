/* El índice se publica completo en HTML. Estos controles facilitan su consulta sin pedir datos al servidor. */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const form = $('im-controls'), find = $('im-find'), stage = $('im-stage'), book = $('im-book');
  const scope = $('im-scope');
  const fields = [find, stage, book, scope], expand = $('im-expand');
  const groups = Array.from(document.querySelectorAll('.im-section'));
  const top = Array.from(document.querySelectorAll('.im-item'));
  const parts = Array.from(document.querySelectorAll('.im-sub'));
  const entries = [...top,...parts];
  const domain = el => el.closest('.im-section').dataset.ambito;
  const controls = [...document.querySelectorAll('.im-scopes a')];
  const home = $('programa'), business = $('im-biz-head');
  const allCount = $('im-count').textContent;
  const setDomain = () => {
    const mode=scope.value, company=mode==='empresa';
    document.documentElement.dataset.consulta=mode || 'todo';
    for (const a of controls) {
      if(a.hash==='#'+mode) a.setAttribute('aria-current','location');
      else a.removeAttribute('aria-current');
    }
    home.hidden=company;
    $('verificacion').hidden=company;
    if($('cuaderno-diseno'))$('cuaderno-diseno').hidden=company;
    business.hidden=!company;
    $('atajos').hidden=company;
    $('ejemplo').hidden=company;
    $('vinculos').hidden=mode==='programa' || !!(find.value || stage.value || book.value);
    find.placeholder=company?'Ej. mercado, inversión o K7':mode==='programa'?'Ej. escalera, costos o E11':'Ej. escalera, costos o K2';
    $('im-stage-label').textContent=company?'Vínculo con el ciclo':'Etapa del ciclo';
    for (const a of document.querySelectorAll('.im-start a[href$="#consulta"],#im-back')) {
      a.href=location.pathname+(mode?'?ambito='+mode:'')+'#consulta';
    }
  };
  const plain = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
  const words = s => plain(s).split(/\s+/).filter(Boolean);
  const hay = new Map();
  const title = el => el.querySelector(':scope > summary strong').textContent;
  // Una coincidencia de un apartado no cuenta como coincidencia de todos sus vecinos.
  for (const el of entries) {
    const own = el.classList.contains('im-sub') ? el.querySelector('.im-body') : el.querySelector('.im-detail');
    const parts = Array.from(own.children).filter(x => !x.matches('.im-children,.im-related,.im-return,.rv-ref'));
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
    setDomain();
    const keys = words(find.value);
    const raw=plain(find.value).replace(/^([a-l]) (\d{1,2})$/,'$1$2');
    const byId = entries.find(el => plain(el.dataset.key) === raw);
    const active = keys.length || stage.value || book.value;
    const matches = el => (!scope.value || domain(el)===scope.value) &&
      (!stage.value || el.dataset.stages.split(' ').includes(stage.value)) &&
      (!book.value || el.dataset.books.split(' ').includes(book.value)) &&
      (byId ? el === byId : keys.every(w=>hay.get(el).includes(w) || w===domain(el)));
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
    const total = entries.filter(el=>!scope.value || domain(el)===scope.value).length;
    const caption = scope.value==='empresa' ? 'Empresa · 1 tema y 8 apartados' :
      scope.value==='programa' ? 'Programa · 52 capítulos y 11 temas con 139 apartados' : allCount;
    $('im-count').textContent = active ? (n+m)+' de '+total+' entradas · '+scope.selectedOptions[0].textContent : caption;
    $('im-all').hidden=!scope.value;
    $('im-results').querySelector('h2').textContent=scope.value ? 'Resultados de '+scope.selectedOptions[0].textContent : 'Resultados del índice';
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
        tag.dataset.ambito=domain(el);
        const code = document.createElement('span');
        code.textContent = el.dataset.key;
        const name=document.createElement('span');
        name.className='im-result-label';name.textContent=title(el);
        if(!scope.value){
          const group=document.createElement('small');
          group.textContent=domain(el)==='empresa'?'Empresa':'Programa';
          name.prepend(group);
        }
        tag.append(code,name);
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
    [find,stage,book].forEach(f=>f.value='');
    update();
    find.focus();
  }
  // El panel usa los mismos enlaces del documento. Los tres repertorios quedan legibles sin JavaScript.
  const controlEdicion = (() => {
    const root=$('verificacion');
    if(!root) return () => {};
    const paneles=Array.from(root.querySelectorAll('.rv-panel'));
    const tabs=Array.from(root.querySelectorAll('[data-go]'));
    const barra=root.querySelector('.rv-find'),buscar=$('rv-q'),etapa=$('rv-st');
    const falta=$('rv-faltantes'),anuncio=root.querySelector('.rv-tally'),vacio=root.querySelector('.rv-none');
    const fichas=paneles.map(p=>Array.from(p.querySelectorAll('details.rv-card')));
    const buscarEn=new Map();
    let current=0, sinFicha=false;
    function textoBusqueda(f) {
      if(!buscarEn.has(f)) buscarEn.set(f,plain([...f.querySelectorAll('dt,dd,span,p,a')].map(n=>n.textContent).join(' ')));
      return buscarEn.get(f);
    }
    function aplicar(){
      falta.hidden=current!==1;
      falta.setAttribute('aria-pressed',String(sinFicha));
      $('rv-tipo').hidden=current===2;
      let visibles=0;
      const tokens=words(buscar.value);
      for(const ficha of fichas[current]){
        const ok=(!sinFicha || current!==1 || ficha.dataset.falta==='1') &&
          (current===2 || !etapa.value || etapa.value===ficha.dataset.familia) &&
          (!tokens.length || tokens.every(part=>textoBusqueda(ficha).includes(part)));
        ficha.hidden=!ok;
        if(ok)visibles++;
      }
      const etiqueta=['pasos','capítulos','contrastes'][current];
      anuncio.textContent=visibles+' de '+fichas[current].length+' '+etiqueta;
      vacio.hidden=visibles!==0;
    }
    function limpiar(){buscar.value='';etapa.value='';sinFicha=false;}
    function mostrar(i,focusCard){
      current=i;
      paneles.forEach((p,j)=>{
        p.hidden=j!==i;
        if(i===j)tabs[j].setAttribute('aria-current','true');
        else tabs[j].removeAttribute('aria-current');
      });
      limpiar();
      if(focusCard) focusCard.open=true;
      aplicar();
    }
    // En pantallas estrechas, el botón flotante no debe tapar el buscador ni los controles.
    if ('IntersectionObserver' in window) {
      const io=new IntersectionObserver(([entry])=>{
        document.documentElement.classList.toggle('im-leyendo-control',entry.isIntersecting);
      });
      io.observe(root);
    }
    // Cambia sólo la retirada en la dirección de la franja. El programa de CC no interviene.
    const figura=root.querySelector('.rv-comedor');
    if(figura){
      const ajuste=figura.querySelector('.rv-ajuste'), rango=$('rv-silla');
      const minPaso=Number(figura.dataset.meta), escenas=[...figura.querySelectorAll('.rv-escena')];
      function calcular(){
        const cm=rango.valueAsNumber;
        ajuste.querySelector('output').textContent=cm+' cm';
        rango.setAttribute('aria-valuetext',cm+' centímetros');
        const pasos=escenas.map((g,i)=>{
          const claro=Number(g.dataset.claro)-cm;
          g.dataset.cumple=claro>=minPaso?'1':'0';
          g.querySelector('.rv-usa').setAttribute('transform','translate('+cm+' 0)');
          g.querySelector('.rv-retira').setAttribute('width',String(cm));
          g.querySelector('.rv-cota').setAttribute('d','M'+(400-claro)+' 311v18m0 -9H400m0 -9v18');
          const dim=g.querySelector('.rv-medida');
          dim.setAttribute('x',String(400-claro-9));
          dim.textContent=claro+' cm';
          g.querySelector('.rv-paso strong').textContent=claro+' cm libres';
          const t=claro>=minPaso?'Cumple la meta':'Faltan '+(minPaso-claro)+' cm';
          g.querySelector('.rv-paso span').textContent=t;
          return ['A','B'][i]+', '+claro+' centímetros libres. '+t+'.';
        });
        figura.querySelector('.rv-aviso').textContent=pasos.join(' ');
      }
      rango.addEventListener('input',calcular);
      ajuste.querySelector('button').addEventListener('click',()=>{rango.value=rango.defaultValue;calcular();rango.focus()});
      ajuste.hidden=false;
      calcular();
    }
    barra.hidden=false;
    mostrar(0,null);
    buscar.addEventListener('input',aplicar);
    etapa.addEventListener('change',aplicar);
    falta.addEventListener('click',()=>{sinFicha=!sinFicha;aplicar()});
    $('rv-reset').addEventListener('click',()=>{limpiar();aplicar();buscar.focus()});
    return (el)=>{
      if(!el||!root.contains(el))return el;
      const panel=el.closest('.rv-panel');
      const ind=panel ? paneles.indexOf(panel):0;
      const card=el.closest('.rv-card');
      mostrar(ind,card);
      if(!card){
        const a=tabs[ind];a.focus({preventScroll:true});
        return root;
      }
      return el;
    };
  })();

  // Cuaderno de diseño. Las fichas y figuras existen sin JavaScript.
  const mostrarCuaderno = (function(){
    const root = $('cuaderno-diseno');
    if (!root) return ()=>{};
    const box = $('cd-q'), rows=[...root.querySelectorAll('.cd-ficha')];
    const data=rows.map(el=>plain(el.textContent+' '+el.id.replaceAll('-',' ')));
    const filtrar = () => {
      const terms=words(box.value);
      let visibles=0;
      rows.forEach((row,i)=>{
        row.hidden=!terms.every(k=>data[i].includes(k));
        if(!row.hidden)visibles++;
      });
      $('cd-total').textContent=visibles+' de '+rows.length;
      $('cd-sin').hidden=!!visibles;
    };
    box.addEventListener('input',filtrar);
    $('cd-clear').addEventListener('click',()=>{box.value='';filtrar();box.focus();});
    root.querySelector('.cd-buscar').hidden=false;
    const col=$('cd-eje'),med=$('cd-medida'),metros=x=>(x/100).toFixed(2)+' m';
    if (typeof HTMLDialogElement !== 'undefined' && HTMLDialogElement.prototype.showModal) {
      const dialog = document.createElement('dialog');
      dialog.className='cd-zoom'; dialog.setAttribute('aria-labelledby','cd-zoom-title');
      dialog.innerHTML='<div><h3 id="cd-zoom-title"></h3><button type="button">Cerrar ×</button></div><section tabindex="0" aria-label="Esquema desplazable"></section><p></p>';
      root.append(dialog);
      const close=dialog.querySelector('button'),zone=dialog.querySelector('section'),hint=dialog.querySelector('p');
      close.addEventListener('click',()=>dialog.close());
      dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
      root.querySelectorAll('figure').forEach(f=>{
        const btn=document.createElement('button');btn.type='button';btn.className='cd-abrir';btn.textContent='Ampliar esquema';
        f.append(btn);btn.addEventListener('click',()=>{
          $('cd-zoom-title').textContent=f.closest('.cd-tema').querySelector('summary strong').textContent;
          zone.replaceChildren(f.querySelector('svg').cloneNode(true));
          dialog.showModal();
          zone.scrollLeft=0;
          hint.textContent=(zone.scrollWidth>zone.clientWidth?'Desliza el esquema a los lados. ':'')+f.querySelector('figcaption').textContent;
          close.focus();
        });
      });
    }
    const trama=$('crujias').querySelector('.cd-dibujo');
    const xy=clave=>trama.querySelector('[data-cota="'+clave+'"]');
    function acotar(){
      const eje=Number(col.value),a=eje-33,b=800-eje-33;
      $('cd-pos').textContent=metros(eje);
      col.setAttribute('aria-valuetext',metros(eje)+' desde la izquierda');
      $('cd-util').children[0].textContent=metros(a)+' útiles';
      $('cd-util').children[1].textContent=metros(b)+' útiles';
      med.querySelector('.cd-bar').style.gridTemplateColumns='2.5% '+(eje-30)+'fr 2.5% '+(770-eje)+'fr 2.5%';
      const ejePx=35+.55*eje, dif=ejePx-238.5;
      xy('a').setAttribute('width',(eje-30)*.55);
      xy('b').setAttribute('x',ejePx+5.5);
      xy('b').setAttribute('width',(770-eje)*.55);
      for(const q of trama.querySelectorAll('[data-cota="centro"]'))q.setAttribute('transform','translate('+dif+' 0)');
      xy('izq').setAttribute('d','M40.5 40L'+ejePx+' 40');
      xy('der').setAttribute('d','M'+ejePx+' 40L469.5 40');
      for(const q of trama.querySelectorAll('text[data-cota]'))q.setAttribute('transform','translate('+(dif/2)+' 0)');
      xy('eje-a').textContent=metros(eje-10);xy('eje-b').textContent=metros(790-eje);
      xy('claro-a').textContent=metros(eje-30);xy('claro-b').textContent=metros(770-eje);
      trama.setAttribute('aria-label','Entre caras, '+metros(eje-30)+' y '+metros(770-eje)+'. Con acabado, '+metros(a)+' y '+metros(b)+'.');
    }
    med.querySelector('button').addEventListener('click',()=>{col.value='370';acotar();col.focus()});
    col.addEventListener('input',acotar);acotar();med.hidden=false;
    const demo=$('cd-motivo');
    function indicador(){
      const n=demo.querySelectorAll('input:checked').length;
      $('cd-score').textContent=n+' de 3 · '+(100*n/3).toFixed(1)+' %';
    }
    demo.addEventListener('change',indicador);indicador();demo.hidden=false;
    return el=>{
      if(el.closest('#limites-elementos') && box.value && (el.hidden || el.id==='limites-elementos')){
        box.value='';filtrar();
      }
    };
  })();

  let lastRestore = 0;
  function restore(){
    const request = ++lastRestore;
    const params = new URLSearchParams(location.search);
    for (const f of fields) {
      f.value=params.get(f.name)||'';
      if(f.selectedIndex===-1)f.selectedIndex=0;
    }
    const el = $(location.hash.slice(1));
    const isCheck=!!el?.closest('#verificacion,#cuaderno-diseno');
    if(el?.closest('#cuaderno-diseno'))mostrarCuaderno(el);
    const scrollTarget=controlEdicion(el);
    const entrance=el===home || el===$('empresa');
    const section=el?.closest('.im-section');
    if (entrance || isCheck || section || ['ejemplo','vinculos','atajos'].includes(el?.id)){
      const selected=entrance ? el.id : section?.dataset.ambito || (el.id==='vinculos'?'empresa':'programa');
      if (fields.some(f=>f.value)) {
        for(const f of fields) f.value='';
        history.replaceState(null,'',location.pathname+location.hash);
      }
      scope.value=selected;
    }
    filter();
    $('verificacion').hidden=scope.value==='empresa';
    if (!el) return;
    if (entrance || el.id==='vinculos') {
      if(scope.value==='empresa')$('cap-k').open=true;
      if (entrance) {
        const choice=controls.find(a=>a.hash===location.hash);
        if(document.activeElement!==document.body)choice.focus({preventScroll:true});
        const show=()=>{
          if(request!==lastRestore || $(location.hash.slice(1))!==el)return;
          window.scrollTo({top:0,behavior:'instant'});
        };
        requestAnimationFrame(show);
        document.fonts?.ready.then(show);
        if(document.readyState!=='complete') window.addEventListener('load',show,{once:true});
        return;
      }
    }
    let parent = el;
    while (parent) {
      if (parent.tagName==='DETAILS') parent.open=true;
      parent=parent.parentElement;
    }
    const align = () => {
      if (request!==lastRestore || $(location.hash.slice(1))!==el) return;
      scrollTarget.scrollIntoView({block:'start',behavior:'instant'});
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
  for (const select of [stage,book,scope]) select.addEventListener('change',update);
  $('im-all').addEventListener('click',()=>{scope.value='';update();find.focus()});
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
  // Al buscar desde una ficha, Atrás conserva la consulta y el ámbito del enlace de origen.
  addEventListener('hashchange',restore);
  addEventListener('popstate',restore);
  restore();
})();
