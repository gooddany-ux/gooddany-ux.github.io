(() => {
  'use strict';
  const by=id=>document.getElementById(id);
  const all=(css,base=document)=>Array.from(base.querySelectorAll(css));
  for (const panel of all('.switches[data-pick]')){
    const options=all('button[data-opt]',panel), views=all('[data-panel]',panel);
    if (!options.length||views.length!==options.length) continue;
    function select(index){
      options.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
      views.forEach((p,i)=>p.hidden=i!==index);
    }
    options.forEach((b,i)=>b.addEventListener('click',()=>select(i)));
    panel.classList.add('ready');select(0);
  }
  const locale=(x,n=2)=>x.toLocaleString('es-MX',{minimumFractionDigits:n,maximumFractionDigits:n});
  const number=(id,d=2)=>{
    const el=by('lab-'+id);
    const v=el.valueAsNumber;
    by('out-'+id).textContent=locale(v,d)+' '+el.dataset.unit;
    return v;
  };
  const set=(id,s)=>{by(id).textContent=s;};
  function windowCase(){
    const w=number('ancho'),h=number('alto'),s=number('base');
    const v=by('window-lab'),edge=by('glazing-lab');
    const invalid=Math.round((s+h)*100)>280;
    by('lab-muro').classList.toggle('invalid',invalid);
    const high=Math.min(2.8,h+s),x=200-w*40,y=259-high*80;
    for(const [k,value]of Object.entries({x,y,width:w*80,height:(high-s)*80}))v.setAttribute(k,value);
    edge.setAttribute('d','M200 '+y+'V'+(259-s*80));
    set('ans-hueco',locale(w*h)+' m²');
    set('ans-bruto',locale(4*2.8)+' m²');
    set('ans-neto',invalid?'Revisar':locale(4*2.8-w*h)+' m²');
    const reason=invalid?'El vano sobrepasa el paño en '+locale(h+s-2.8)+' m. La vista se recorta. Reduce el antepecho o la altura antes de descontar.':
       (s>1.2?'El vano queda por encima del corte.':Math.round((s+h)*100)<120?'El vano queda por debajo del corte.':
        (s===1.2||Math.round((s+h)*100)===120)?'El corte coincide con el borde del vano. Revisa la convención del plano.':'El plano de corte atraviesa la ventana.')+
       ' El antepecho cambia la posición del vano. Su superficie depende del ancho y de la altura.';
    set('wall-answer',reason);
  }
  function slabCase(){
    const hole=number('hueco'),t=number('espesor');
    const area=4*3-hole;
    by('hole-lab').setAttribute('width',hole*70);
    by('hole-lab').setAttribute('x',200-hole*35);
    by('hole-lab').style.display=hole?'':'none';
    set('ans-area',locale(area)+' m²');
    set('ans-concreto',locale(area*t,3)+' m³');
    set('ans-fondo',locale(area)+' m²');
    set('slab-answer', '12.00 m² − '+locale(hole)+' m² = '+locale(area)+' m². Multiplica el área neta por '+locale(t)+' m para obtener el volumen. El fondo de cimbra conserva la misma superficie.');
  }
  for(const [id,action] of [['lab-muro',windowCase],['lab-losa',slabCase]]){
    const demo=by(id);if(!demo)continue;
    demo.addEventListener('input',action);
    demo.querySelector('button[data-initial]').addEventListener('click',()=>{
      all('input',demo).forEach(el=>{el.value=el.defaultValue;});action();
    });
    action();
  }
  const page=all('.mast nav a[aria-current]')[0];
  if(page&&page.parentElement&&page.parentElement.scrollWidth>page.parentElement.clientWidth){
    const left=page.getBoundingClientRect().left-page.parentElement.getBoundingClientRect().left;
    if(left+page.offsetWidth>page.parentElement.clientWidth)page.parentElement.scrollLeft=Math.max(0,left-28);
  }
})();
