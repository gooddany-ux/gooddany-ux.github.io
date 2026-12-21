(() => {
  'use strict';
  const one=(q,base=document)=>base.querySelector(q);
  const all=(q,base=document)=>Array.from(base.querySelectorAll(q));
  const by=id=>document.getElementById(id);
  const lower=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
  const controls={};
  function setup(box) {
    const key=box.dataset.controls;
    const search=one('input',box);
    const nodes=all('[data-item="'+key+'"]');
    const filters=all('[data-field]',box);
    const out=one('output',box);
    const parents=Array.from(new Set(nodes.map(node=>node.closest('.has-items')).filter(Boolean)));
    const aggregates=parents.map(parent=>[parent,all('[data-item="'+key+'"]',parent)]);
    const matches=nodes.map(node=>[node,lower((node.dataset.terms||'')+' '+(key==='element'?one('summary',node):node).textContent+' '+node.id)]);
    const toggle=one('[data-expand]',box);
    let visible=nodes;
    function apply(){
      const words=lower(search.value).split(/\s+/).filter(Boolean);
      visible=[];
      for(const [node,haystack] of matches) {
        const keep=filters.every(select=>!select.value||(select.dataset.field==='oc' ? (node.dataset.oc||'').split(' ').includes(select.value) : node.dataset[select.dataset.field]===select.value))
              && words.every(w=>haystack.includes(w));
        node.hidden=!keep;
        if(keep)visible.push(node);
      }
      for(const [parent,children] of aggregates) {
        const left=children.filter(child=>!child.hidden).length;
        parent.hidden=left===0;
        const label=one('.family-count',parent);if(label)label.textContent=left;
      }
      out.textContent=visible.length+' de '+nodes.length+' '+box.dataset.plural;
      one('.none',box).hidden=visible.length>0;
      if(toggle){toggle.disabled=!visible.length;toggle.textContent=visible.length&&visible.every(t=>t.open)?'Contraer fichas':'Expandir fichas';}
    }
    function reset(){search.value='';filters.forEach(s=>s.selectedIndex=0);apply();}
    search.addEventListener('input',apply);
    filters.forEach(x=>x.addEventListener('change',apply));
    one('[data-reset]',box).addEventListener('click',()=>{reset();search.focus()});
    if(toggle) {
      toggle.addEventListener('click',()=>{
        const expand=!visible.every(t=>t.open);
        for(const node of visible) node.open=expand;
        toggle.textContent=expand?'Contraer fichas':'Expandir fichas';
      });
      nodes.forEach(t=>t.addEventListener('toggle',()=>{toggle.textContent=visible.length&&visible.every(e=>e.open)?'Contraer fichas':'Expandir fichas'}));
    }
    controls[key]={nodes,reset,apply,search};
    box.classList.add('ready');apply();
  }
  all('[data-controls]').forEach(setup);
  const toc=one('.index details'),compact=matchMedia('(max-width: 890px)');
  function fold(){if(toc)toc.open=!compact.matches}
  fold();compact.addEventListener('change',fold);
  const links=all('.index nav a');
  const ids=links.map(a=>by(a.hash.slice(1))).filter(Boolean);
  let here='';
  function spy(){
    let key='';
    for(const n of ids) if(!n.hidden&&n.getBoundingClientRect().top<160) key=n.id;
    if(key===here)return;
    here=key;
    for(const link of links) {
      if(link.hash==='#'+key){
        link.setAttribute('aria-current','location');
        const nav=link.closest('.index');
        if(!compact.matches&&nav){
          const r=link.getBoundingClientRect(),p=nav.getBoundingClientRect();
          if(r.top<p.top||r.bottom>p.bottom)nav.scrollTop+=r.top-p.top-p.height*.35;
        }
      }else link.removeAttribute('aria-current');
    }
  }
  let pending=false;
  addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(()=>{spy();pending=false})}},{passive:true});
  function reveal(hash,nav=true){
    if(!hash||hash==='#')return;
    let id;try{id=decodeURIComponent(hash.slice(1))}catch{return}
    const el=by(id);if(!el)return;
    if(el.hidden||el.closest('[hidden]'))Object.values(controls).forEach(c=>c.reset());
    let owner=el.closest('details');
    while(owner){owner.open=true;owner=owner.parentElement.closest('details')}
    if(nav)requestAnimationFrame(()=>{el.scrollIntoView({block:'start'});spy()});
  }
  document.addEventListener('click',ev=>{
    const link=ev.target.closest('a[href^="#"]');
    if(!link||ev.button!==0||ev.ctrlKey||ev.metaKey||ev.shiftKey||ev.altKey)return;
    if(link.dataset.pick) {
      const g=controls.operacion;g.reset();
      one('select[data-field="nivel"]').value=link.dataset.pick;g.apply();
    }
    if(toc&&compact.matches)toc.open=false;
    reveal(link.hash);
  });
  addEventListener('hashchange',()=>reveal(location.hash));
  addEventListener('pageshow',()=>{Object.values(controls).forEach(c=>c.apply());spy()});
  reveal(location.hash);spy();
  const lot=by('lot');
  if(lot){
    const f=lot.elements;
    const num=n=>n.toLocaleString('es-MX',{maximumFractionDigits:2});
    const fallback='Por confirmar';
    function update(){
      const w=f.frente.valueAsNumber,d=f.fondo.valueAsNumber;
      const ok=f.frente.validity.valid&&f.fondo.validity.valid&&w>0&&d>0;
      const area=w*d;
      for(const k of ['cos','cus','cas']){
        const v=f[k].valueAsNumber;
        by(k+'_out').textContent=!ok||(!f[k].value&&!f[k].validity.badInput)?fallback:
           f[k].validity.valid&&Number.isFinite(v)&&Number.isFinite(area*v)?num(area*v)+' m²':'Revisar dato';
      }
      one('.diagram').hidden=!ok;
      if(!ok){by('lotresult').textContent='Introduce medidas positivas entre 0.01 y 10,000 m.';return}
      const r=d/w, shape=r<1.35?'Cuadrado':r<1.9?'Rectangular':r<2.6?'Alargado':'Muy alargado';
      const size=w<6.6?'angosto':w<10.5?'medio':w<16?'amplio':'muy amplio';
      const notice=d<w?' · El frente supera al fondo. Conviene verificar la clasificación y la orientación.':'';
      by('lotresult').textContent=num(area)+' m² · Fondo / frente '+r.toFixed(2)+' · '+shape+' · Ancho '+size+notice;
      const scale=Math.min(220/w,174/d),x=(265-w*scale)/2, y=206-d*scale;
      const rect=by('plot');for(const [key,n] of Object.entries({x,y,width:w*scale,height:d*scale}))rect.setAttribute(key,n);
      by('lotSurface').textContent=num(area)+' m²';by('lotSurface').setAttribute('y',d*scale>40?y+d*scale/2+4:y-10);
      by('lotSide').textContent=num(w)+' × '+num(d)+' m';
    }
    lot.addEventListener('submit',e=>e.preventDefault());
    lot.addEventListener('input',update);lot.addEventListener('reset',()=>requestAnimationFrame(update));
    by('swap').addEventListener('click',()=>{[f.frente.value,f.fondo.value]=[f.fondo.value,f.frente.value];update()});
    update();
  }
})();
