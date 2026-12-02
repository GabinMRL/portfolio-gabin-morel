function strokeTrail(context, points, lengths, progress) {
  let remaining = progress * lengths.reduce((total, length) => total + length, 0);
  let [x, y] = points[0];
  context.beginPath();
  context.moveTo(x, y);

  for (let index = 0; index < lengths.length; index += 1) {
    const [nextX, nextY] = points[index + 1];
    const length = lengths[index];

    if (remaining < length) {
      const portion = remaining / length;
      x += (nextX - x) * portion;
      y += (nextY - y) * portion;
      context.lineTo(x, y);
      break;
    }

    remaining -= length;
    x = nextX;
    y = nextY;
    context.lineTo(x, y);
  }

  return [x, y];
}

function distanceToTrail(points, x, y) {
  let closest = Infinity;

  for (let index = 1; index < points.length; index += 1) {
    const [startX, startY] = points[index - 1];
    const [endX, endY] = points[index];
    const dx = endX - startX;
    const dy = endY - startY;
    const projection = ((x - startX) * dx + (y - startY) * dy) / (dx * dx + dy * dy || 1);
    const portion = Math.max(0, Math.min(1, projection));
    const distance = Math.hypot(x - startX - portion * dx, y - startY - portion * dy);
    closest = Math.min(closest, distance);
  }

  return closest;
}

function initializeStation(station) {
  const panel = station.querySelector('.map-panel');
  const map = station.querySelector('.station-map');
  const canvas = map.querySelector('canvas');
  const context = canvas.getContext('2d');
  const heading = station.querySelector('#projects-title');
  const guide = station.querySelector('.station-guide');
  const selection = station.querySelector('.map-selection');
  const status = station.querySelector('#station-status');
  const cards = station.querySelectorAll('[data-station-card]');
  const sectors = station.querySelectorAll('.station-sector');
  const buttons = station.querySelectorAll('[data-station-view]');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const routes = Array.from(station.querySelectorAll('[data-station-route]'), button => ({
    button,
    key: button.dataset.stationRoute,
    label: button.textContent.trim(),
    color: button.dataset.sector === 'work' ? '#a43126' : '#234fba',
    points: button.dataset.track.split(' ').map(point => point.split(',').map(Number))
  }));

  const url = new URL(window.location.href);
  let active = routes.find(route => route.key === url.searchParams.get('projet')) ?? routes[0];
  let view = 'map';
  let width = 0;
  let height = 0;
  let frame = 0;
  let layout = [];

  function draw(progress) {
    if (!context || width === 0 || height === 0) return;

    context.clearRect(0, 0, width, height);
    context.lineCap = 'round';
    context.lineJoin = 'round';
    for (const route of layout) {
      if (route.route === active) continue;
      strokeTrail(context, route.points, route.lengths, 1);
      context.globalAlpha = .64;
      context.lineWidth = 5;
      context.strokeStyle = '#fff';
      context.stroke();
      context.lineWidth = 2;
      context.strokeStyle = route.route.color;
      context.stroke();
    }

    context.globalAlpha = 1;
    const route = layout.find(item => item.route === active);
    const [x, y] = strokeTrail(context, route.points, route.lengths, progress);
    context.lineWidth = 8;
    context.strokeStyle = '#fff';
    context.stroke();
    context.lineWidth = 4;
    context.strokeStyle = active.color;
    context.stroke();

    if (progress < 1) {
      context.beginPath();
      context.arc(x, y, 4, 0, Math.PI * 2);
      context.fillStyle = '#fff';
      context.fill();
    }
  }

  function resize() {
    window.cancelAnimationFrame(frame);
    if (!context || panel.hidden) return;

    const size = map.getBoundingClientRect();
    width = size.width;
    height = size.height;
    const density = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * density);
    canvas.height = Math.round(height * density);
    context.setTransform(density, 0, 0, density, 0, 0);
    layout = routes.map(route => {
      const points = route.points.map(([x, y]) => [x * width / 100, y * height / 100]);
      const lengths = points.slice(1).map(([x, y], i) => {
        const [fromX, fromY] = points[i];
        return Math.hypot(x - fromX, y - fromY);
      });
      return { route, points, lengths };
    });
    draw(1);
  }

  function updateCases() {
    selection.textContent = 'Voir ' + active.label;
    for (const card of cards) {
      card.hidden = view === 'map' && card.dataset.stationCard !== active.key;
    }
    for (const sector of sectors) {
      sector.hidden = !sector.querySelector('.station-project:not([hidden])');
    }
    for (const route of routes) {
      route.button.setAttribute('aria-pressed', String(route === active));
    }
  }

  function setView(nextView) {
    view = nextView;
    station.dataset.view = view;
    panel.hidden = view !== 'map';
    guide.hidden = panel.hidden;
    heading.textContent = panel.hidden ? 'Tous les projets' : 'Plan des pistes';
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.dataset.stationView === view));
    }
    updateCases();
    resize();
  }

  function trace() {
    window.cancelAnimationFrame(frame);
    if (!context || motion.matches) {
      draw(1);
      return;
    }
    const start = performance.now();
    function animate(now) {
      const progress = Math.min((now - start) / 650, 1);
      draw(progress);
      if (progress < 1) frame = window.requestAnimationFrame(animate);
    }
    frame = window.requestAnimationFrame(animate);
  }

  function selectRoute(route) {
    active = route;
    updateCases();
    trace();
    status.textContent = route.label + ' sélectionné.';

    if (url.protocol === 'http:' || url.protocol === 'https:') {
      url.hash = window.location.hash;
      url.searchParams.set('projet', route.key);
      window.history.replaceState(window.history.state, '', url);
    }
  }

  function trailAt(event) {
    if (event.target.closest('.map-project')) return null;

    const { left, top } = map.getBoundingClientRect();
    const x = event.clientX - left;
    const y = event.clientY - top;
    const [nearest, next] = layout
      .map(({ route, points }) => ({ route, distance: distanceToTrail(points, x, y) }))
      .sort((a, b) => a.distance - b.distance);
    const radius = event.pointerType === 'touch' ? 18 : 10;

    if (!nearest || nearest.distance > radius || (next && next.distance - nearest.distance < 3)) {
      return null;
    }

    return nearest.route;
  }

  for (const route of routes) {
    route.button.addEventListener('click', () => selectRoute(route));
  }

  map.addEventListener('click', event => {
    const route = trailAt(event);
    if (route) selectRoute(route);
  });
  map.addEventListener('pointermove', event => {
    if (event.pointerType === 'mouse') {
      map.classList.toggle('is-over-trail', trailAt(event) !== null);
    }
  });
  map.addEventListener('pointerleave', () => map.classList.remove('is-over-trail'));

  for (const button of buttons) {
    button.addEventListener('click', () => setView(button.dataset.stationView));
  }

  station.querySelector('.station-views').hidden = false;
  window.addEventListener('resize', resize);
  setView(view);
}

const station = document.querySelector('[data-station]');
if (station) initializeStation(station);
