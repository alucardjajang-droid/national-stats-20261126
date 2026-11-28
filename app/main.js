// NusaData router and interactions. Hash routes: #/ #/population #/economy #/regions #/society.
import { viewOverview, viewPopulation, viewEconomy, viewRegions, viewSociety, drawCharts } from './views.js';
import { PROVINCES } from './data.js';

const view = document.getElementById('view');
let unit = 'USD';

function route() {
  const hash = window.location.hash || '#/';
  const name = hash.replace(/^#\/?/, '').split('/')[0] || 'overview';
  const routes = {
    overview: viewOverview,
    population: viewPopulation,
    economy: viewEconomy,
    regions: viewRegions,
    society: viewSociety,
  };
  const render = routes[name] || routes.overview;
  view.innerHTML = render(unit);
  document.querySelectorAll('[data-nav]').forEach((a) => {
    a.classList.toggle('active', a.dataset.nav === name || (name === 'overview' && a.dataset.nav === 'overview'));
  });
  drawCharts(name, unit);
  if (name === 'regions') initRegions();
  if (name === 'population') initPopTable();
  const unitBtn = document.getElementById('gdp-unit-note');
  if (unitBtn) unitBtn.addEventListener('click', toggleUnit);
  window.scrollTo(0, 0);
}

function toggleUnit() {
  unit = unit === 'USD' ? 'IDR' : 'USD';
  document.getElementById('unit-toggle').textContent = unit === 'USD' ? 'USD · IDR' : 'IDR · USD';
  route();
}

// --- Regions: search, island filter, province detail ---
function initRegions() {
  const grid = document.getElementById('prov-grid');
  const search = document.getElementById('prov-search');
  const chips = document.getElementById('island-chips');
  const detail = document.getElementById('prov-detail');
  const empty = document.getElementById('prov-empty');
  let island = 'All';
  let selected = null;

  function renderList() {
    const q = search.value.trim().toLowerCase();
    const list = PROVINCES.filter((p) =>
      (island === 'All' || p.island === island) &&
      (!q || p.name.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q)));
    grid.innerHTML = list.map((p) => `
      <button class="prov${selected === p.name ? ' selected' : ''}" type="button" data-name="${p.name}">
        <span class="p-name">${p.name}</span><br>
        <span class="p-island">${p.island} · capital ${p.capital}</span>
        <span class="p-pop">${p.pop.toFixed(2)}M <small>people</small></span>
      </button>`).join('');
    empty.hidden = list.length > 0;
    grid.querySelectorAll('.prov').forEach((b) => b.addEventListener('click', () => selectProvince(b.dataset.name)));
  }

  function selectProvince(name) {
    const p = PROVINCES.find((x) => x.name === name);
    if (!p) return;
    selected = name;
    const total = 283.5;
    const density = Math.round((p.pop * 1e6) / p.area);
    detail.hidden = false;
    detail.innerHTML = `
      <h3>${p.name} — ${p.island}</h3>
      <dl>
        <div><dt>Population</dt><dd>${p.pop.toFixed(2)} million</dd></div>
        <div><dt>Share of Indonesia</dt><dd>${((p.pop / total) * 100).toFixed(1)}%</dd></div>
        <div><dt>Density</dt><dd>${density.toLocaleString('en-US')} /km²</dd></div>
        <div><dt>Capital</dt><dd>${p.capital}</dd></div>
      </dl>
      <p class="small">Area ${p.area.toLocaleString('en-US')} km². ${p.name} is one of Indonesia's 38 provinces; figures are BPS mid-2024 projections.</p>`;
    renderList();
    detail.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  search.addEventListener('input', renderList);
  chips.addEventListener('click', (e) => {
    const chip = e.target.closest('.chip');
    if (!chip) return;
    island = chip.dataset.island;
    chips.querySelectorAll('.chip').forEach((c) => c.classList.toggle('active', c === chip));
    renderList();
  });
  renderList();
}

// --- Population table: click a column header to sort ---
function initPopTable() {
  const table = document.getElementById('pop-table');
  if (!table) return;
  const tbody = table.querySelector('tbody');
  let asc = false;
  table.querySelectorAll('button.sort').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.sort;
      const rows = [...tbody.querySelectorAll('tr')];
      rows.sort((a, b) => {
        const cells = (r) => [...r.querySelectorAll('td')];
        if (key === 'name') return asc ? cells(a)[0].textContent.localeCompare(cells(b)[0].textContent) : cells(b)[0].textContent.localeCompare(cells(a)[0].textContent);
        const idx = key === 'pop' ? 2 : 3;
        const va = parseFloat(cells(a)[idx].textContent.replace(/,/g, ''));
        const vb = parseFloat(cells(b)[idx].textContent.replace(/,/g, ''));
        return asc ? va - vb : vb - va;
      });
      asc = !asc;
      rows.forEach((r) => tbody.appendChild(r));
    });
  });
}

// --- Theme toggle (light / dark), remembered in this browser ---
const savedTheme = localStorage.getItem('nusadata-theme');
if (savedTheme) document.documentElement.dataset.theme = savedTheme;
document.getElementById('theme-toggle').addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? '' : 'dark';
  if (next) document.documentElement.dataset.theme = next;
  else delete document.documentElement.dataset.theme;
  localStorage.setItem('nusadata-theme', next);
});
document.getElementById('unit-toggle').addEventListener('click', toggleUnit);

window.addEventListener('hashchange', route);
route();
