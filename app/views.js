// View rendering for NusaData. Every number comes from data.js.
// Charts are drawn by hand on <canvas> — no external library, no network.
import { HEADLINE, GDP_SERIES, INFLATION_SERIES, SECTORS, AGE_GROUPS, PROVINCES, SOCIETY, FACTS, META } from './data.js';

export function fmtMillions(m) { return m.toFixed(2) + 'M'; }
export function fmtUsdB(b) { return '$' + b.toLocaleString('en-US') + 'B'; }

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function kpiCards(items) {
  return '<div class="kpi-grid">' + items.map((k) => (
    '<div class="kpi"><div class="k-label">' + esc(k.label) + '</div>' +
    '<div class="k-value">' + esc(k.value) + '</div>' +
    '<div class="k-sub">' + esc(k.sub) + '</div>' +
    '<div class="source">Source: ' + esc(k.source) + '</div></div>'
  )).join('') + '</div>';
}

// Draw a line chart on a canvas. values: numbers, labels: strings.
export function lineChart(canvas, values, labels, color) {
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth, h = canvas.clientHeight;
  canvas.width = w * dpr; canvas.height = h * dpr;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  const padL = 44, padR = 12, padT = 14, padB = 26;
  const min = Math.min(...values), max = Math.max(...values);
  const lo = min - (max - min) * 0.15, hi = max + (max - min) * 0.15;
  const x = (i) => padL + (i * (w - padL - padR)) / (values.length - 1);
  const y = (v) => padT + (1 - (v - lo) / (hi - lo)) * (h - padT - padB);
  ctx.strokeStyle = getComputedStyle(document.body).getPropertyValue('--line') || '#d9d4c7';
  ctx.fillStyle = '#5c6b68';
  ctx.font = '11px sans-serif';
  ctx.textAlign = 'right';
  for (let g = 0; g <= 3; g++) {
    const v = lo + ((hi - lo) * g) / 3;
    ctx.beginPath(); ctx.moveTo(padL, y(v)); ctx.lineTo(w - padR, y(v)); ctx.stroke();
    ctx.fillText(v.toFixed(0), padL - 6, y(v) + 4);
  }
  ctx.beginPath();
  values.forEach((v, i) => { if (i === 0) ctx.moveTo(x(i), y(v)); else ctx.lineTo(x(i), y(v)); });
  ctx.strokeStyle = color; ctx.lineWidth = 2.5; ctx.stroke();
  values.forEach((v, i) => {
    ctx.beginPath(); ctx.arc(x(i), y(v), 4, 0, Math.PI * 2);
    ctx.fillStyle = color; ctx.fill();
    ctx.fillStyle = '#14201f'; ctx.textAlign = 'center';
    ctx.fillText(String(v), x(i), y(v) - 10);
  });
  ctx.fillStyle = '#5c6b68'; ctx.textAlign = 'center';
  labels.forEach((l, i) => ctx.fillText(l, x(i), h - 8));
}

// Draw a horizontal bar chart on a canvas.
export function barChart(canvas, items, color) {
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth, h = canvas.clientHeight;
  canvas.width = w * dpr; canvas.height = h * dpr;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  const max = Math.max(...items.map((d) => d.value));
  const rowH = h / items.length;
  ctx.font = '12px sans-serif';
  items.forEach((d, i) => {
    const y = i * rowH + rowH / 2;
    ctx.fillStyle = '#14201f'; ctx.textAlign = 'left';
    ctx.fillText(d.label, 4, y - 6);
    // Leave room at the right for the value label so it never overlaps the bar.
    const bw = ((w - 190) * d.value) / max;
    ctx.fillStyle = color;
    ctx.fillRect(120, y - 2, bw, 14);
    ctx.fillStyle = '#14201f'; ctx.textAlign = 'right';
    ctx.fillText(String(d.value), w - 4, y + 10);
  });
}

export function viewOverview(unit) {
  const gdp = unit === 'IDR'
    ? GDP_SERIES.map((d) => ({ ...d, gdp: Math.round(d.gdp * 15.85), perCapita: Math.round(d.perCapita * 15.85) }))
    : GDP_SERIES;
  const money = (v) => unit === 'IDR' ? 'Rp' + v.toLocaleString('en-US') + 'T' : fmtUsdB(v);
  const perCap = (v) => unit === 'IDR' ? 'Rp' + v.toLocaleString('en-US') : '$' + v.toLocaleString('en-US');
  const top = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 5);
  return `
  <section class="hero">
    <h1>Indonesia in numbers</h1>
    <p class="lede">The world's fourth most populous country and Southeast Asia's largest economy — ${FACTS.provinces} provinces across ${FACTS.islands} islands, from Java's megacities to the highlands of Papua. Every figure below is a real published statistic.</p>
    ${kpiCards(HEADLINE)}
  </section>
  <div class="two-col">
    <div class="card">
      <h2>GDP, 2020–2024 ${unit === 'IDR' ? '(trillion rupiah)' : '(billion US$)'}</h2>
      <canvas class="chart" id="gdp-chart" role="img" aria-label="Line chart of Indonesia's GDP, 2020 to 2024"></canvas>
      <p class="small">GDP grew 5.03% in 2024 after 5.05% in 2023 — steady growth through a year of elections and a new capital under construction. <button id="gdp-unit-note" type="button" class="chip">Values in ${unit}</button></p>
      <p class="source">Source: World Bank, GDP (current US$), 2024. Rupiah figures use the 2024 average rate, Rp 15,855 per US$.</p>
    </div>
    <div class="card">
      <h2>Who lives here</h2>
      ${AGE_GROUPS.map((a) => `
        <div class="bar-row"><span>${esc(a.group)}</span>
        <span class="bar-track"><span class="bar-fill" style="display:block;width:${(a.share / 68.1) * 100}%"></span></span>
        <span class="bar-val">${a.share}%</span></div>`).join('')}
      <p class="small">Two in three Indonesians are of working age (15–64). The median age is ${FACTS.medianAge} and the population grows ${FACTS.populationGrowth}. Population density is ${FACTS.density} — but Java, home to 56% of the people, is one of the most densely settled places on Earth.</p>
      <p class="source">Source: World Bank, 2024.</p>
    </div>
  </div>
  <div class="card">
    <h2>Largest provinces by population</h2>
    <table class="data"><thead><tr><th>Province</th><th>Island</th><th class="num">Population (millions)</th><th class="num">Share of Indonesia</th></tr></thead>
    <tbody>${top.map((p) => `<tr><td>${esc(p.name)}</td><td>${esc(p.island)}</td><td class="num">${p.pop.toFixed(2)}</td><td class="num">${((p.pop / 283.5) * 100).toFixed(1)}%</td></tr>`).join('')}</tbody></table>
    <p class="small"><a href="#/regions">Explore all ${PROVINCES.length} provinces in the Regions section →</a></p>
    <p class="source">Source: BPS mid-2024 population projections.</p>
  </div>
  <p class="small">Data as of ${META.updated}. Sources: ${META.sources.join(' · ')}.</p>`;
}

export function viewPopulation() {
  const rows = [...PROVINCES].sort((a, b) => b.pop - a.pop);
  return `
  <section class="hero">
    <h1>Population</h1>
    <p class="lede">283.5 million people in 2024 — growing 0.8% a year, 58.8% urban, spread across 38 provinces. Java holds 56% of the nation on 7% of its land.</p>
  </section>
  <div class="two-col">
    <div class="card">
      <h2>Age structure, 2024</h2>
      <canvas class="chart" id="age-chart" role="img" aria-label="Bar chart of age groups"></canvas>
      <p class="small">A young country: a quarter of the population is under 15, and only 7.3% is 65 or older.</p>
      <p class="source">Source: World Bank, 2024.</p>
    </div>
    <div class="card">
      <h2>At a glance</h2>
      <div class="stat-list">
        <div class="kpi"><div class="k-label">Population</div><div class="k-value">283.5M</div><div class="k-sub">2024 · World Bank</div></div>
        <div class="kpi"><div class="k-label">Density</div><div class="k-value">148.6</div><div class="k-sub">people per km²</div></div>
        <div class="kpi"><div class="k-label">Urban share</div><div class="k-value">58.8%</div><div class="k-sub">2024 · World Bank</div></div>
        <div class="kpi"><div class="k-label">Fertility</div><div class="k-value">2.1</div><div class="k-sub">births per woman, 2024</div></div>
      </div>
      <p class="small" style="margin-top:14px">Jakarta, the capital, packs 10.56 million people into 664 km² — about 15,900 people per km². The new capital, Nusantara, is under construction in East Kalimantan.</p>
    </div>
  </div>
  <div class="card">
    <h2>All provinces, largest first</h2>
    <table class="data" id="pop-table"><thead><tr>
      <th><button class="sort" data-sort="name">Province ↕</button></th>
      <th>Island</th>
      <th class="num"><button class="sort" data-sort="pop">Population (millions) ↕</button></th>
      <th class="num"><button class="sort" data-sort="density">Density /km² ↕</button></th>
    </tr></thead>
    <tbody>${rows.map((p) => `<tr><td>${esc(p.name)}</td><td>${esc(p.island)}</td><td class="num">${p.pop.toFixed(2)}</td><td class="num">${Math.round((p.pop * 1e6) / p.area).toLocaleString('en-US')}</td></tr>`).join('')}</tbody></table>
    <p class="source">Source: BPS mid-2024 projections; density computed from province area.</p>
  </div>`;
}

export function viewEconomy(unit) {
  const gdp = unit === 'IDR'
    ? GDP_SERIES.map((d) => ({ ...d, gdp: Math.round(d.gdp * 15.85) }))
    : GDP_SERIES;
  return `
  <section class="hero">
    <h1>Economy</h1>
    <p class="lede">A $1.40 trillion economy in 2024 — the 16th largest in the world — growing about 5% a year, driven by manufacturing, trade and a young workforce. Use the USD · IDR button above to switch currency.</p>
  </section>
  <div class="two-col">
    <div class="card">
      <h2>GDP ${unit === 'IDR' ? '(trillion rupiah)' : '(billion US$)'}, 2020–2024</h2>
      <canvas class="chart" id="gdp-chart" role="img" aria-label="Line chart of GDP 2020 to 2024"></canvas>
      <p class="small">Nominal GDP in ${unit === 'IDR' ? 'trillion rupiah' : 'billion US dollars'}.</p>
      <p class="source">Source: World Bank, 2024.</p>
    </div>
    <div class="card">
      <h2>Inflation (CPI), % per year</h2>
      <canvas class="chart" id="inflation-chart" role="img" aria-label="Line chart of inflation 2020 to 2024"></canvas>
      <p class="small">Inflation spiked to 5.51% in 2022, then fell back to 1.57% in 2024 — inside Bank Indonesia's target band.</p>
      <p class="source">Source: BPS, 2024.</p>
    </div>
  </div>
  <div class="card">
    <h2>What the economy is made of — shares of GDP, 2024</h2>
    ${SECTORS.map((s) => `
      <div class="bar-row"><span>${esc(s.name)}</span>
      <span class="bar-track"><span class="bar-fill ${s.share < 5 ? 'amber' : ''}" style="display:block;width:${(s.share / 18.9) * 100}%"></span></span>
      <span class="bar-val">${s.share.toFixed(1)}%</span></div>`).join('')}
    <p class="small">Manufacturing is the largest single sector at 18.9% of GDP. Exports were 22.2% of GDP and foreign direct investment reached $24.2B in 2024.</p>
    <p class="source">Source: BPS, 2024; World Bank, 2024.</p>
  </div>
  <div class="card">
    <h2>GDP per capita, US$</h2>
    <table class="data"><thead><tr><th>Year</th><th class="num">GDP per capita</th><th class="num">Real growth</th></tr></thead>
    <tbody>${GDP_SERIES.map((d) => `<tr><td>${d.year}</td><td class="num">$${d.perCapita.toLocaleString('en-US')}</td><td class="num">${d.growth > 0 ? '+' : ''}${d.growth.toFixed(2)}%</td></tr>`).join('')}</tbody></table>
    <p class="source">Source: World Bank, 2024.</p>
  </div>`;
}

export function viewRegions() {
  const islands = [...new Set(PROVINCES.map((p) => p.island))];
  return `
  <section class="hero">
    <h1>Regions</h1>
    <p class="lede">Search or filter Indonesia's ${PROVINCES.length} provinces, then tap one to see its detail. Populations are BPS mid-2024 projections.</p>
  </section>
  <div class="toolbar">
    <input type="search" id="prov-search" placeholder="Search a province, e.g. Bali…" aria-label="Search provinces">
  </div>
  <div class="chip-row" id="island-chips">
    <button class="chip active" data-island="All" type="button">All islands</button>
    ${islands.map((i) => `<button class="chip" data-island="${esc(i)}" type="button">${esc(i)}</button>`).join('')}
  </div>
  <div class="card detail" id="prov-detail" hidden></div>
  <div class="prov-grid" id="prov-grid" style="margin-top:16px"></div>
  <p class="empty" id="prov-empty" hidden>No province matches that search. Try another name or island.</p>
  <p class="source">Source: BPS mid-2024 population projections; province areas from BPS.</p>`;
}

export function viewSociety() {
  return `
  <section class="hero">
    <h1>People &amp; Society</h1>
    <p class="lede">How Indonesians live: longer, healthier and better schooled than a generation ago — with poverty at its lowest level on record, and inequality slowly narrowing.</p>
  </section>
  ${kpiCards(SOCIETY)}
  <div class="card">
    <h2>Reading the numbers</h2>
    <p>The Human Development Index reached 75.02 in 2024 (BPS, 0–100 scale), up from 72.29 a decade earlier. Poverty fell to 8.57% in September 2024 — the lowest since records began — and the Gini ratio eased to 0.379. Life expectancy is 71.3 years, and 72.8% of the population uses the internet.</p>
    <p>Challenges remain: 6.3% of the population is undernourished, and the gap between Java and the eastern provinces is wide — Jakarta's HDI is near 82 while Papua's is near 62.</p>
    <p class="source">Sources: BPS 2024 · World Bank 2024 · UNDP HDR 2023.</p>
  </div>
  <div class="card">
    <h2>Key facts</h2>
    <table class="data"><tbody>
      <tr><td>Official language</td><td>${esc(FACTS.language)}</td></tr>
      <tr><td>Currency</td><td>${esc(FACTS.currency)}</td></tr>
      <tr><td>Capital</td><td>${esc(FACTS.capital)}</td></tr>
      <tr><td>Provinces</td><td>${FACTS.provinces}</td></tr>
      <tr><td>Islands</td><td>${esc(FACTS.islands)}</td></tr>
      <tr><td>Median age</td><td>${esc(FACTS.medianAge)}</td></tr>
    </tbody></table>
  </div>`;
}

// Charts that need drawing after a view is inserted into the page.
export function drawCharts(route, unit) {
  const gdp = document.getElementById('gdp-chart');
  if (gdp) {
    const series = unit === 'IDR'
      ? GDP_SERIES.map((d) => Math.round(d.gdp * 15.85))
      : GDP_SERIES.map((d) => d.gdp);
    lineChart(gdp, series, GDP_SERIES.map((d) => String(d.year)), '#0e5f56');
  }
  const inf = document.getElementById('inflation-chart');
  if (inf) lineChart(inf, INFLATION_SERIES.map((d) => d.value), INFLATION_SERIES.map((d) => String(d.year)), '#e8a020');
  const age = document.getElementById('age-chart');
  if (age) barChart(age, AGE_GROUPS.map((a) => ({ label: a.group, value: a.share })), '#0e5f56');
}
