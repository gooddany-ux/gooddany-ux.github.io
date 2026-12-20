/* Lectura local de las filas publicadas. Sin telemetría ni consultas al equipo del lector. */
(() => {
  'use strict';
  const normal = s => (s || '').normalize('NFD').replace(/[\u0300-\u036f]/g,'')
    .toLowerCase().replace(/[×]/g,'x').replace(/[^a-z0-9]+/g,' ').trim();
  const lists = new Map();
  for (const section of document.querySelectorAll('[data-at-list]')) {
    const find = q => section.querySelector(q);
    const rows = [...section.querySelectorAll('[data-at-row]')];
    const tabs = [...section.querySelectorAll('[data-at-tab]')];
    const filter = find('select'), input = find('input[type="search"]');
    const count = find('output'), reset = find('.op-clear'), expand = find('.op-toggle');
    let active = '';
    const texts = rows.map(r => normal(r.textContent + ' ' + (r.dataset.words || '')));
    const detail = r => r.matches('details') ? r : r.querySelector('details');
    const visible = () => rows.filter(r => !r.hidden);
    const sync = () => {
      const v = visible();
      expand.hidden = !v.length;
      expand.textContent = v.every(r => detail(r).open) ? 'Cerrar detalles' : 'Desplegar detalles';
    };
    const forgetLink = () => {
      const u = new URL(location.href);
      const dest = document.getElementById(u.hash.slice(1));
      if (dest && section.contains(dest) && dest !== section) {
        u.hash=section.id;
        history.replaceState(null,'',u);
      }
    };
    const apply = (fromUser = true) => {
      if (fromUser) forgetLink();
      const terms = normal(input.value).split(' ').filter(Boolean);
      tabs.forEach(t => t.setAttribute('aria-pressed',String(t.dataset.atTab === active)));
      rows.forEach((r,i) => {
        r.hidden = Boolean((active && r.dataset.status !== active) ||
          (filter.value && r.dataset.area !== filter.value) || terms.some(t => !texts[i].includes(t)));
      });
      const n=visible().length;
      count.textContent = n+' de '+rows.length+' '+section.dataset.atList;
      find('.op-empty').hidden = n>0;
      sync();
    };
    const clear = () => { const u=new URL(location.href);u.searchParams.delete('evidencia');history.replaceState(history.state,'',u);active=''; filter.value='';input.value='';apply(false); };
    input.addEventListener('input',() => apply());
    filter.addEventListener('change',() => apply());
    tabs.forEach(t => t.addEventListener('click',() => {
      active = active===t.dataset.atTab ? '' : t.dataset.atTab;
      apply();
      if(section.id==='funciones'){
        const u=new URL(location.href);if(active)u.searchParams.set('evidencia',active);else u.searchParams.delete('evidencia');
        history.replaceState(history.state,'',u);
      }
    }));
    reset.addEventListener('click',() => {forgetLink();clear();input.focus({preventScroll:true});});
    expand.addEventListener('click',() => {
      const v=visible(), open=!v.every(r=>detail(r).open);
      for (const r of v) detail(r).open=open;
      sync();
    });
    section.addEventListener('toggle',sync,true);
    lists.set(section,{clear,detail});
    const urlFilter=new URL(location.href).searchParams.get('evidencia');
    if(section.id==='funciones' && urlFilter && tabs.some(t=>t.dataset.atTab===urlFilter))active=urlFilter;
    apply(false);
    find('.op-filters').hidden=false;
    find('.op-result').hidden=false;
  }
  const reveal = () => {
    const dest=document.getElementById(location.hash.slice(1));
    if (!dest) return;
    const container=dest.closest('[data-at-list]');
    if (dest.closest('.op-archive')) dest.closest('.op-archive').open=true;
    if (container && dest.hasAttribute('data-at-row')) {
      const list=lists.get(container);
      if (dest.hidden) list.clear();
      list.detail(dest).open=true;
    }
    requestAnimationFrame(() => dest.scrollIntoView({block:'start'}));
  };
  window.addEventListener('hashchange',reveal);
  if (location.hash) reveal();
  document.addEventListener('click', e => {
    for (const menu of document.querySelectorAll('.site-nav details[open]')) {
      if (!menu.contains(e.target)) menu.open=false;
    }
  });
  document.addEventListener('keydown',e => {
    if (e.key!=='Escape') return;
    for (const menu of document.querySelectorAll('.site-nav details[open]')) {
      menu.open=false;
      menu.querySelector('summary').focus();
    }
  });
})();
