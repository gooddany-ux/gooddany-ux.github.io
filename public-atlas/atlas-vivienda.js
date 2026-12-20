(() => {
  const casa = document.querySelector('#casa-visual');
  const lamina = document.querySelector('#atlas-lamina-patio');
  if (!casa || !lamina) return;
  const all = (root, selector) => Array.from(root.querySelectorAll(selector));
  const rooms = all(casa, '[data-panel]');
  const picks = all(casa, 'button[data-space]');
  const floors = all(casa, 'button[data-floor]');
  let active = 'escalera';
  let viewingFloor = 'todos';
  const atLevel = (el, floor) => floor === 'todos' || el.dataset.level.split('–').includes(floor);
  const selectRoom = (id) => {
    active = id;
    for (const el of picks) el.setAttribute('aria-pressed', String(el.dataset.space === id));
    for (const el of rooms) el.hidden = el.dataset.panel !== id;
    casa.dispatchEvent(new CustomEvent('atlas:space',{detail:{active,floor:viewingFloor}}));
  };
  const selectFloor = (floor) => {
    viewingFloor=floor;
    for (const el of floors) el.setAttribute('aria-pressed', String(el.dataset.floor === floor));
    for (const el of picks) el.hidden = !atLevel(el, floor);
    const found = rooms.find(el => el.dataset.panel === active && atLevel(el, floor)) || rooms.find(el => atLevel(el, floor));
    if (found) selectRoom(found.dataset.panel);
  };
  for (const el of picks) el.addEventListener('click', () => selectRoom(el.dataset.space));
  for (const el of floors) el.addEventListener('click', () => selectFloor(el.dataset.floor));
  const views = all(lamina, 'button[data-view]');
  const figures = all(lamina, '[data-drawing]');
  const selectView = (id) => {
    for (const el of views) el.setAttribute('aria-pressed', String(el.dataset.view === id));
    for (const el of figures) el.hidden = el.dataset.drawing !== id;
  };
  for (const el of views) el.addEventListener('click', () => selectView(el.dataset.view));
  selectFloor('todos');
  selectView('planta');
  for (const el of all(document, '[data-enhance]')) el.hidden = false;
})();
