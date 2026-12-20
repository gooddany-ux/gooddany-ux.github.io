(() => {
  'use strict';
  const map = document.querySelector('#cc-mapa-macroetapas');
  const controls = map?.querySelector('.mv-filter');
  if (!controls) return;
  const buttons = [...controls.querySelectorAll('button[data-mv-view]')];
  const cards = [...map.querySelectorAll('.mv-stage[data-mv-stage]')];
  const cells = [...map.querySelectorAll('.mv-cross[data-mv-stage]')];
  const live = controls.querySelector('[role=status]');
  const names = {a:'Diseñar',b:'Coordinar',c:'Construir'};
  function choose(view, announce = true) {
    if (view !== 'all' && !Object.hasOwn(names, view)) return;
    map.dataset.mvCurrent = view;
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.mvView === view)));
    for (const el of [...cards, ...cells]) el.hidden = view !== 'all' && el.dataset.mvStage !== view;
    live.textContent = view === 'all' ? 'Vista completa: 3 etapas y 9 cruces.' : names[view] + ': 1 etapa y sus 3 capas.';
    if (announce) live.dataset.changed = 'true';
  }
  controls.addEventListener('click', event => {
    const b = event.target.closest('button[data-mv-view]');
    if (b && controls.contains(b)) choose(b.dataset.mvView);
  });
  function followHash() {
    const node = [...cards, ...cells].find(el => '#' + el.id === location.hash);
    if (node && node.hidden) choose(node.dataset.mvStage, false);
    if (node) {
      if (node.tagName === 'DETAILS') node.open = true;
      requestAnimationFrame(() => node.scrollIntoView({block:'start'}));
    }
  }
  choose(matchMedia('(max-width: 700px)').matches ? 'a' : 'all', false);
  controls.hidden = false;
  followHash();
  addEventListener('hashchange', followHash);
})();
