(() => {
 const frame=document.querySelector('[data-orbit-house]');
 const house=document.querySelector('[data-house]');
 if(!frame||!house)return;
 const svg=frame.querySelector('svg'), angle=frame.querySelector('[data-house-angle]');
 const gap=frame.querySelector('[data-house-gap]');
 const ns='http://www.w3.org/2000/svg';
 const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
 const tiles=[
   ['acceso','PB',-46,-75,29,26,'#cfaa78'],
   ['sala','PB',-43,-28,55,56,'#71948a'],
   ['comedor','PB',21,-32,48,42,'#c89370'],
   ['cocina','PB',50,21,44,44,'#94a3ad'],
   ['patio','PB',1,27,32,39,'#859d68'],
   ['escalera','PB',-25,27,16,44,'#d4b480'],
   ['recamara','PA',-42,-27,60,52,'#71948a'],
   ['escalera','PA',-25,27,16,44,'#d4b480'],
   ['azotea','AZ',44,14,51,45,'#859d68']
 ];
 const names={acceso:'Acceso',sala:'Sala',comedor:'Comedor',cocina:'Cocina',patio:'Patio',escalera:'Escalera',recamara:'Recámara',azotea:'Azotea'};
 const furniture={
  sala:[[-27,-10,26,23,8.3,'#b0a78e'],[-40,-23,38,12,15,'#dfd4b7'],[-40,-23,5,25,16,'#dad0b3'],[-40,-23,38,4,20,'#eae0c7'],[-24,-6,17,12,12,'#a87954']],
  comedor:[[34,-18,22,16,15,'#d6b37f'],[29,-16,5,9,11,'#565f51'],[57,-15,5,9,11,'#565f51'],[38,-24,7,5,11,'#565f51'],[46,0,7,5,11,'#565f51']],
  cocina:[[80,24,10,37,16,'#c8a783'],[55,52,35,9,16,'#c8a783'],[65,36,13,8,15,'#f7ead4'],[81,34,7,10,16.3,'#6c8585'],[87,55,4,6,19,'#778983']],
  recamara:[[-25,-20,28,25,14,'#d2b99a'],[-26,-20,30,4,19,'#a6795b'],[-22,-15,10,7,16,'#f9ebd2'],[-9,-15,10,7,16,'#f9ebd2'],[-34,-18,7,10,14,'#b4855f'],[5,-18,7,10,14,'#b4855f'],[-20,-4,20,8,14.5,'#a2aba4']],
  patio:[[4,54,10,9,12,'#a67a5e'],[5,55,8,7,16,'#62764f'],[22,53,8,10,12,'#a67a5e'],[23,55,6,6,17,'#7b8b58']],
  azotea:[[48,17,8,12,13,'#a16648'],[49,19,6,8,18,'#6e8557'],[78,18,10,10,13,'#a16648'],[80,19,6,8,18,'#8d9a61'],[59,35,20,8,12,'#b2855e']]
 };
  const levels=['PB','PA','AZ'];
 let active='escalera', floor='todos';
 const main=document.querySelector('#casa-visual');
 function item(tag,ats,label) {
   const n=document.createElementNS(ns,tag);
   for(const [k,v] of Object.entries(ats)) n.setAttribute(k,v);
   if(label) n.textContent=label;
   svg.append(n);
   return n;
 }
 function draw(){
  const a=Number(angle.value)*Math.PI/180, c=Math.cos(a), s=Math.sin(a), sep=Number(gap.value);
  const point=(x,y,z)=>[260+1.56*(x*c-y*s),191+.70*(x*s+y*c)-z];
  const coords=arr=>arr.map(p=>p.map(v=>v.toFixed(2)).join(',')).join(' ');
  const quad=(x,y,w,d,z)=>[[x,y],[x+w,y],[x+w,y+d],[x,y+d]].map(([x,y])=>point(x,y,z));
  const polygon=(arr,attrs)=>item('polygon',{points:coords(arr),...attrs});
  svg.replaceChildren();
  for(let i=-4;i<=4;i++){
   item('polyline',{points:coords([point(i*23,-105,-42),point(i*23,105,-42)]),fill:'none',stroke:'#8a795b','stroke-opacity':'.2'});
   item('polyline',{points:coords([point(-108,i*23,-42),point(108,i*23,-42)]),fill:'none',stroke:'#8a795b','stroke-opacity':'.2'});
  }
  const outline=[[-82,-63],[100,-63],[100,73],[-82,73]];
  if(floor==='todos')for(const [x,y] of outline){
   item('polyline',{points:coords([point(x,y,0),point(x,y,sep*2)]),fill:'none',stroke:'#536963','stroke-opacity':'.5','stroke-dasharray':'4 6'});
  }
  for(const [i,lv] of levels.entries()){
   if(floor!=='todos'&&floor!==lv)continue;
   const z=floor==='todos'?sep*i:58;
   function block(x,y,w,d,h,color,edge='#213e3f',opacity='1',id){
    const top=quad(x,y,w,d,z+h), bottom=quad(x,y,w,d,z);
    const edges=[[0,1],[1,2],[2,3],[3,0]].sort(([a,b],[c,d])=>top[a][1]+top[b][1]-top[c][1]-top[d][1]);
    for(const [a,b] of edges.slice(-2)){
      const side=polygon([top[a],top[b],bottom[b],bottom[a]],{fill:color,'fill-opacity':opacity,stroke:edge,'stroke-width':'.7'});
      side.style.filter='brightness(.79)';
      if(id)side.dataset.meshSpace=id;
    }
    const upper=polygon(top,{fill:color,'fill-opacity':opacity,stroke:edge,'stroke-width':id===active?'2.6':'1'});
    if(id) upper.dataset.meshSpace=id;
   }
   for(const [x,y,w,d] of lv==='PA'||lv==='AZ'?[[-82,-63,182,65],[-82,2,67,71],[20,2,80,71],[-15,53,35,20]]:[[-82,-63,182,136]])block(x,y,w,d,5,lv==='AZ'?'#ead8b7':'#e2c9a8');
   for(const [l,x,y,w,d] of [['PB',-81,-62,4,130],['PB',99,-62,4,130],['PB',-79,68,177,4],['PA',-81,-62,4,130],['PA',99,-62,4,130],['AZ',-81,-62,182,4],['AZ',99,-62,4,130]]){
    if(l===lv)block(x,y,w,d,l==='AZ'?11:18,'#f6ead5');
   }
   for(const [id,l,x,y,w,d,color] of tiles){
    if(l!==lv)continue;
    if(id==='escalera'){for(let k=0;k<6;k++)block(x,y+k*7,w,7,6+k*2,id===active?'#fbc985':color,'#514335','1',id)}
    else block(x,y,w,d,id==='patio'?5:8,id===active?'#f9c57d':color,'#394d4d',floor==='todos'&&lv==='AZ'&&id!==active?'.8':'1',id);
    for(const [fx,fy,fw,fd,fh,fc] of furniture[id]||[])block(fx,fy,fw,fd,fh,fc,'#61533e','1',id);
    const p=point(x+w/2,y+d/2,z+(id==='escalera'?20:furniture[id]?21:13));
    const text=item('text',{x:p[0],y:p[1],fill:'#132f34',stroke:'#f2e4cf','stroke-width':2.8,'paint-order':'stroke','font-size':id===active?15:12,'font-weight':750,'font-family':'system-ui,sans-serif','text-anchor':'middle'},names[id]);
    text.dataset.meshSpace=id;
   }
   const p=point(-75,-60,z+18);
   item('text',{x:p[0],y:p[1],fill:'#183647',stroke:'#faf0df','stroke-width':3,'paint-order':'stroke','font-size':15,'font-weight':750,'font-family':'system-ui,sans-serif'},lv);
  }
 }
 const modes=[...document.querySelectorAll('[data-house-mode]')];
 const still=house.querySelector('.house-image');
 function mode(id){
    frame.hidden=id!=='modelo'; still.hidden=id==='modelo';
    for(const b of modes)b.setAttribute('aria-pressed',String(b.dataset.houseMode===id));
    if(id==='modelo')draw();
 }
 for(const b of modes){b.hidden=false;b.addEventListener('click',()=>mode(b.dataset.houseMode));}
 for(const el of [angle,gap])el.addEventListener('input',draw);
 for(const b of frame.querySelectorAll('[data-turn]'))b.addEventListener('click',()=>{
   angle.value=clamp(Number(angle.value)+Number(b.dataset.turn),Number(angle.min),Number(angle.max));draw();
 });
 frame.querySelector('[data-house-reset]').addEventListener('click',()=>{angle.value=35;gap.value=59;draw()});
 let pointer=null;
 svg.addEventListener('pointerdown',e=>{if(e.button!==0||!e.isPrimary)return;pointer={id:e.pointerId,x:e.clientX,y:e.clientY,angle:Number(angle.value),moved:false,room:e.target.dataset.meshSpace};svg.setPointerCapture(e.pointerId);});
 svg.addEventListener('pointermove',e=>{if(!pointer||pointer.id!==e.pointerId)return;const dx=e.clientX-pointer.x;if(!pointer.moved&&(Math.abs(dx)<5||Math.abs(dx)<Math.abs(e.clientY-pointer.y)))return;pointer.moved=true;angle.value=clamp(pointer.angle+dx*.52,Number(angle.min),Number(angle.max));draw();});
 svg.addEventListener('pointerup',e=>{if(pointer?.id===e.pointerId){if(!pointer.moved&&pointer.room)house.querySelector('.space-controls [data-space="'+pointer.room+'"]')?.click();pointer=null;}});
 svg.addEventListener('pointercancel',()=>{pointer=null});
 main.addEventListener('atlas:space',e=>{active=e.detail.active;floor=e.detail.floor;if(!frame.hidden)draw()});
 const current=main.querySelector('.space-controls [aria-pressed=true]'); if(current)active=current.dataset.space;
 for(const link of document.querySelectorAll('[data-tour-house]'))link.addEventListener('click',()=>{main.querySelector('[data-floor="todos"]')?.click();house.querySelector('.space-controls [data-space="escalera"]')?.click();mode('modelo');});
 mode('lamina');
})();
