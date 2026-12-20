(() => {
 const root = document.querySelector('[data-flow-model]');
 if (!root) return;
 const stage = root.querySelector('[data-model]');
 const svg = stage.querySelector('svg');
 const spin = root.querySelector('[data-orbit]');
 const split = root.querySelector('[data-explode]');
 const picks = [...root.querySelectorAll('[data-map-pick]')];
 const notes = [...root.querySelectorAll('[data-map-note]')];
 let selected = 'flujo';
 const box = [[-100,-61],[100,-61],[100,61],[-100,61]];
 const colors = {flujo:'#f6d6a7',bim:'#86d8e6',asistencia:'#efaa84',evidencia:'#c2da9e'};
 const levels = [
   ['c','C','Construir','#a58266','#704e39'],
   ['b','B','Coordinar','#608391','#3b5a70'],
   ['a','A','Diseñar','#dec59d','#927355']
 ];
 const node = (tag, attrs, label) => {
  const el = document.createElementNS('http://www.w3.org/2000/svg',tag);
  for (const [k,v] of Object.entries(attrs)) el.setAttribute(k,v);
  if (label) el.textContent=label;
  svg.append(el);
  return el;
 };
 function draw(){
  svg.replaceChildren();
  const angle=(35+Number(spin.value))*Math.PI/180, cos=Math.cos(angle), sin=Math.sin(angle);
  const sep=Number(split.value);
  const point=(x,y,z)=>[280+1.64*(x*cos-y*sin),180+.67*(x*sin+y*cos)-z];
  const points=(arr)=>arr.map(p=>p.map(v=>v.toFixed(1)).join(',')).join(' ');
  const poly=(arr,attrs)=>node('polygon',{points:points(arr),...attrs});
  const path=(arr,attrs)=>node('polyline',{points:points(arr),fill:'none',...attrs});
  const dot=(p,r,fill)=>node('circle',{cx:p[0],cy:p[1],r,fill});
  for(let i=-3;i<=3;i++){
    path([point(i*35,-101,-100),point(i*35,101,-100)],{stroke:'#617585','stroke-opacity':'.26'});
    path([point(-114,i*30,-100),point(114,i*30,-100)],{stroke:'#617585','stroke-opacity':'.26'});
  }
  for(const [x,y] of box) path([point(x,y,-sep-10),point(x,y,sep)],{stroke:'#f6dfba','stroke-opacity':'.32','stroke-dasharray':'3 5'});
  const labels=[];
  levels.forEach(([id,letter,label,top,side],i)=>{
    const z=(i-1)*sep;
    const surface=box.map(([x,y])=>point(x,y,z));
    const bottom=box.map(([x,y])=>point(x,y,z-9));
    const edges=[[0,1],[1,2],[2,3],[3,0]].sort(([a,b],[c,d])=>surface[a][1]+surface[b][1]-surface[c][1]-surface[d][1]);
    for(const [a,b] of edges.slice(-2)) poly([surface[a],surface[b],bottom[b],bottom[a]],{fill:side,stroke:'#102634','stroke-width':1.3});
    const strong=selected===id;
    poly(surface,{fill:top,'fill-opacity':(['a','b','c'].includes(selected)&&!strong)?'.53':'1',stroke:strong?'#fff6e2':'#1d3548','stroke-width':strong?3:1.4});
    for(const x of [-69,0,69]) path([point(x,-43,z),point(x,43,z)],{stroke:'#21384a','stroke-opacity':'.34','stroke-width':1});
    for(const y of [-43,0,43]) path([point(-82,y,z),point(82,y,z)],{stroke:'#21384a','stroke-opacity':'.34','stroke-width':1});
    const p=point(-66,-8,z+3);
    labels.push([p,letter,label]);
  });
  const xy={flujo:[45,17],bim:[-35,32],asistencia:[42,-41],evidencia:[-47,-31]}[selected];
  if(xy){
    const pp=[sep,0,-sep].map(z=>point(...xy,z+3)), color=colors[selected];
    for(let i=0;i<2;i++){
     const [x,y]=pp[i], end=pp[i+1][1];
     path([[x,y+8],[x+19,y+18],[x+19,end-15],[x,end-5]],{stroke:color,'stroke-width':2.4,'stroke-linejoin':'round'});
     path([[x+3,end-12],[x,end-5],[x+9,end-4]],{stroke:color,'stroke-width':2.4,'stroke-linejoin':'round'});
    }
    for(const p of pp){dot(p,7,'#1c3141'); dot(p,4,color);}
  }
  labels.forEach(([p,letter,label])=>{
   node('text',{x:p[0],y:p[1],fill:'#fff9ef',stroke:'#1c3040','stroke-width':3,'paint-order':'stroke','font-family':'system-ui,sans-serif','font-size':15,'font-weight':750},letter+'  '+label);
  });
 }
 const select=(id)=>{
  selected=id;
  for(const el of picks) el.setAttribute('aria-pressed',String(el.dataset.mapPick===selected));
  for(const el of notes) el.hidden=el.dataset.mapNote!==selected;
  draw();
 };
 for(const el of picks) el.addEventListener('click',()=>select(el.dataset.mapPick));
 for(const el of [spin,split]) el.addEventListener('input',draw);
 root.querySelector('[data-reset]').addEventListener('click',()=>{spin.value=0;split.value=63;select('flujo')});
 for(const link of document.querySelectorAll('[data-space-map]')) link.addEventListener('click',()=>select(link.dataset.spaceMap));
 select('flujo');
 stage.hidden=false;
 root.querySelector('[data-map-controls]').hidden=false;
})();
