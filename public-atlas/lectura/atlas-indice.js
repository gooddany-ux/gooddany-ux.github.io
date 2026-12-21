(() => {
  const get=id=>document.getElementById(id);
  const form=get('im-controls'), find=get('im-find'), stage=get('im-stage'), book=get('im-book');
  const groups=[...document.querySelectorAll('.im-section')], items=[...document.querySelectorAll('.im-item')];
  const plain=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
  const words=new Map(items.map(d=>[d,plain(d.textContent+' '+d.dataset.keys)]));
  const shown=()=>items.filter(el=>!el.hidden);
  const all=get('im-expand');
  function reflect() {
    const current=shown(), full=current.length && current.every(el=>el.open);
    all.hidden=!current.length;
    all.textContent=full?'Cerrar detalles':'Abrir detalles';
  }
  function filter() {
    const query=plain(find.value).split(/\s+/);
    items.forEach(el=>{
      el.hidden=Boolean((stage.value&&!el.dataset.stages.split(' ').includes(stage.value)) ||
        (book.value&&!el.dataset.books.split(' ').includes(book.value)) ||
        !query.every(w=>words.get(el).includes(w)));
    });
    groups.forEach(g=>g.hidden=!g.querySelector('.im-item:not([hidden])'));
    const n=shown().length;
    get('im-count').textContent=n===64?'64 entradas · 52 capítulos y 12 consultas transversales':n+' de 64 entradas';
    get('im-empty').hidden=n>0;
    reflect();
  }
  function update() {
    const u=new URL(location.href);
    u.hash='';
    for(const field of [find,stage,book]){
      if(field.value)u.searchParams.set(field.name,field.value);
      else u.searchParams.delete(field.name);
    }
    history.replaceState(null,'',u);
    filter();
  }
  function restore(){
    const params=new URLSearchParams(location.search);
    for(const e of [find,stage,book]) e.value=params.get(e.name)||'';
    filter();
    const el=get(location.hash.slice(1));
    if(!el)return;
    if(el.matches('.im-item,.im-section') && (find.value||stage.value||book.value)){
      find.value=stage.value=book.value='';
      history.replaceState(null,'',location.pathname+location.hash);filter();
    }
    if(el.tagName==='DETAILS')el.open=true;
    const align=()=>{if(get(location.hash.slice(1))===el)el.scrollIntoView({block:'start'})};
    requestAnimationFrame(align);
    if(document.fonts && document.fonts.status!=='loaded')document.fonts.ready.then(align);
  }
  form.hidden=false;
  form.addEventListener('submit',e=>{e.preventDefault();update()});
  find.addEventListener('input',update);
  stage.addEventListener('change',update);book.addEventListener('change',update);
  get('im-reset').addEventListener('click',()=>{find.value=stage.value=book.value='';update();find.focus()});
  all.addEventListener('click',()=>{const list=shown(), open=!list.every(el=>el.open);list.forEach(el=>el.open=open);reflect()});
  items.forEach(el=>el.addEventListener('toggle',reflect));
  document.addEventListener('click',e=>{
    const a=e.target.closest('a[href^="#"]');
    if(a&&location.hash===a.getAttribute('href'))restore();
  });
  addEventListener('hashchange',restore);restore();
})();
