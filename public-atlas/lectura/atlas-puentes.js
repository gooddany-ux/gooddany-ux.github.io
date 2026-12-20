(() => {
  'use strict';
  if(new URL(location.href).searchParams.get('buscar')!=='1')return;
  const input=document.getElementById('ccq-input');
  if(!input||document.getElementById('cc-buscar')?.hidden)return;
  requestAnimationFrame(()=>{
    if(input.getClientRects().length) {
      input.focus({preventScroll:true});
      input.scrollIntoView({block:'center'});
    } else document.querySelector('.at-find-trigger')?.click();
  });
})();
