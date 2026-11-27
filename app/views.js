// HTML for every page of the Aurelia statistics site. Each function takes
// the data it needs and returns a string; main.js puts it on screen and
// wires the controls. All values are escaped before they reach the page.

import { YEARS, SERIES, LATEST, AGE_GROUPS_2025, REGIONS, EMPLOYMENT_SECTORS, GDP_SECTORS, CPI_BASKET, TRADE_PARTNERS, EDUCATION, HEALTH, RELEASES, DATASETS, latestValue, changeSince } from './data.js';
import { lineChart, barChart, groupedBars, donut, shareBars } from './charts.js';
import { sortableTable } from './tables.js';

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const fmt1 = (v) => Number(v).toFixed(1);
const fmtInt = (v) => Number(v).toLocaleString('en-US');

function sourceNote(text) {
  return `<p class="source">Source: ${escape(text)} · Aurelia National Statistics Office</p>`;
}

function kpi(label, value, unit, delta, href) {
  const arrow = delta >= 0 ? '▲' : '▼';
  return `<a class="kpi" href="${href}">
    <span class="kpi-label">${escape(label)}</span>
    <span class="kpi-value">${escape(value)}</span>
    <span class="kpi-unit">${escape(unit)}</span>
    <span class="kpi-delta">${arrow} ${fmt1(Math.abs(delta))} since 2024</span>
  </a>`;
}

function themeCard(href, title, blurb, figure) {
  return `<a class="theme-card" href="${href}">
    <span class="theme-title">${escape(title)}</span>
    <span class="theme-blurb">${escape(blurb)}</span>
    <span class="theme-figure">${escape(figure)}</span>
  </a>`;
}

function yearOptions(selected) {
  return YEARS.map((y) => `<option value="${y}"${y === selected ? ' selected' : ''}>${y}</option>`).join('');
}

function decadeTable() {
  const rows = [
    ['population', 'Population (million people)', (v) => fmt1(v)],
    ['gdp', 'GDP (A$ billion)', (v) => fmt1(v)],
    ['unemployment', 'Unemployment rate (%)', (v) => fmt1(v)],
    ['inflation', 'Inflation (% per year)', (v) => fmt1(v)],
    ['exports', 'Exports of goods (A$ billion)', (v) => fmt1(v)],
    ['lifeExpectancy', 'Life expectancy (years)', (v) => fmt1(v)],
  ];
  const body = rows
    .map(([key, label, fmt]) => {
      const v = SERIES[key].values;
      const then = v[0];
      const now = v[v.length - 1];
      const delta = now - then;
      const sign = delta >= 0 ? '+' : '−';
      return `<tr><td>${escape(label)}</td><td class="numeric">${fmt(then)}</td><td class="numeric">${fmt(now)}</td><td class="numeric">${sign}${fmt(Math.abs(delta))}</td></tr>`;
    })
    .join('');
  return `<div class="table-scroll"><table class="data-table">
    <thead><tr><th scope="col">Indicator</th><th scope="col">2015</th><th scope="col">2025</th><th scope="col">Change</th></tr></thead>
    <tbody>${body}</tbody>
  </table></div>`;
}

export function home() {
  const pop = latestValue('population');
  const gdp = latestValue('gdp');
  const unemp = latestValue('unemployment');
  const infl = latestValue('inflation');
  const exp = latestValue('exports');
  const life = latestValue('lifeExpectancy');
  const releases = RELEASES.map(
    (r) => `<li><span class="release-date">${escape(r.date)}</span><span class="release-theme">${escape(r.theme)}</span><a href="#/data">${escape(r.title)}</a></li>`,
  ).join('');
  return `<section class="hero">
    <p class="eyebrow">Republic of Aurelia · Official statistics</p>
    <h1>Aurelia in numbers</h1>
    <p class="lede">The National Statistics Office publishes the figures the country runs on: how many of us there are, what we earn and make, what things cost, and how we live. Every figure below comes from our own surveys and registers, with its source and year beside it.</p>
  </section>
  <section aria-label="Key indicators, 2025">
    <h2>Key indicators · ${LATEST}</h2>
    <div class="kpi-grid">
      ${kpi('Population', fmt1(pop) + ' million', 'people', changeSince('population', 1), '#/population')}
      ${kpi('Gross domestic product', 'A$' + fmt1(gdp) + ' bn', 'current prices', changeSince('gdp', 1), '#/economy')}
      ${kpi('Unemployment rate', fmt1(unemp) + '%', 'of the labour force', changeSince('unemployment', 1), '#/employment')}
      ${kpi('Consumer price inflation', fmt1(infl) + '%', 'per year', changeSince('inflation', 1), '#/prices')}
      ${kpi('Exports of goods', 'A$' + fmt1(exp) + ' bn', 'goods only', changeSince('exports', 1), '#/trade')}
      ${kpi('Life expectancy', fmt1(life) + ' years', 'at birth', changeSince('lifeExpectancy', 1), '#/health')}
    </div>
    ${sourceNote('Population Register, national accounts, Labour Force Survey, Consumer Price Index, customs declarations and vital statistics, 2025.')}
  </section>
  <section class="panel">
    <h2>A decade of change · 2015 → 2025</h2>
    <p>Ten years ago Aurelia had 7.82 million people and produced A$68.4 billion of goods and services. This is where the country stood then, and where it stands now.</p>
    ${decadeTable()}
    ${sourceNote('Population Register, national accounts, Labour Force Survey, Consumer Price Index, customs declarations and vital statistics, 2015 and 2025.')}
  </section>
  <section class="two-col">
    <article class="panel">
      <h2>Population, 2015–2025</h2>
      ${lineChart({ labels: YEARS.map(String), values: SERIES.population.values, decimals: 2 })}
      <p class="panel-note">Aurelia grew from 7.82 million people in 2015 to 8.63 million in 2025 — about 10% in a decade.</p>
      ${sourceNote(SERIES.population.source + ', 2025.')}
    </article>
    <article class="panel">
      <h2>Real GDP growth, 2015–2025</h2>
      ${barChart({ labels: YEARS.map(String), values: SERIES.gdpGrowth.values, color: '#1d4ed8' })}
      <p class="panel-note">The 2020 fall of 5.1% was the only contraction of the decade; growth has run at 5–6% a year since 2023.</p>
      ${sourceNote(SERIES.gdpGrowth.source + ', 2025.')}
    </article>
  </section>
  <section>
    <h2>Browse by theme</h2>
    <div class="theme-grid">
      ${themeCard('#/population', 'Population', 'How many people live here, where, and how old they are.', '8.63 million people')}
      ${themeCard('#/economy', 'Economy', 'Output, growth and what each industry contributes.', 'A$110.3 billion GDP')}
      ${themeCard('#/employment', 'Employment', 'Who works, in which jobs, and who is looking for work.', '5.2% unemployed')}
      ${themeCard('#/prices', 'Prices', 'What households pay, and how fast prices are rising.', '2.6% inflation')}
      ${themeCard('#/trade', 'Trade', 'What Aurelia sells abroad and buys from the world.', 'A$46.8 billion exported')}
      ${themeCard('#/education', 'Education', 'Schools, enrolment and how far pupils go.', '94.9% in secondary school')}
      ${themeCard('#/health', 'Health', 'How long we live and the care available to us.', '78.9 years life expectancy')}
      ${themeCard('#/data', 'Datasets', 'Every table behind this site, ready to download.', '8 datasets')}
    </div>
  </section>
  <section>
    <h2>Latest releases</h2>
    <ul class="releases">${releases}</ul>
    <p><a href="#/data">See all datasets →</a></p>
  </section>`;
}

export function population() {
  const idx = YEARS.indexOf(LATEST);
  return `<p class="crumb"><a href="#/">Home</a> / Population</p>
  <h1>Population</h1>
  <p class="lede">8.63 million people lived in Aurelia on 1 July 2025. The population has grown every year since 2015, driven by more births than deaths and steady net migration.</p>
  <section class="panel">
    <h2>Population by year</h2>
    <label class="year-picker">Show the figure for
      <select id="year-select" data-series="population" data-unit="million people">${yearOptions(LATEST)}</select>
    </label>
    <p class="year-readout" id="year-readout">In <strong>${LATEST}</strong>, Aurelia's population was <strong>${SERIES.population.values[idx].toFixed(2)} million</strong>.</p>
    ${lineChart({ labels: YEARS.map(String), values: SERIES.population.values, decimals: 2 })}
    ${sourceNote(SERIES.population.source + ', 2025.')}
  </section>
  <section class="panel">
    <h2>Age structure, 2025</h2>
    ${shareBars({ parts: AGE_GROUPS_2025 })}
    <p class="panel-note">A little over a quarter of Aurelians are under 25; 15.5% are 65 or older, up from 13.1% in 2015.</p>
    ${sourceNote('Population Register, age structure at 1 July 2025.')}
  </section>
  <section>
    <h2>Population by province, 2025</h2>
    <p>Click a column heading to sort the table; use the search box to find a province or its capital.</p>
    ${sortableTable({
      id: 'regions-table',
      columns: [
        { key: 'name', label: 'Province' },
        { key: 'capital', label: 'Capital' },
        { key: 'population', label: 'Population', numeric: true },
        { key: 'area', label: 'Area (km²)', numeric: true },
        { key: 'gdpPerCapita', label: 'GDP per person (A$)', numeric: true },
        { key: 'unemployment', label: 'Unemployment (%)', numeric: true, format: (v) => fmt1(v) },
      ],
      rows: REGIONS,
      searchLabel: 'Search provinces',
    })}
    ${sourceNote('Population Register and provincial accounts, 2025.')}
  </section>`;
}

export function economy() {
  return `<p class="crumb"><a href="#/">Home</a> / Economy</p>
  <h1>Economy</h1>
  <p class="lede">Aurelia's economy produced A$110.3 billion of goods and services in 2025, growing 5.4% in real terms. Services make up three-fifths of output; manufacturing is the largest single goods industry.</p>
  <section class="panel">
    <h2 id="econ-chart-title">Gross domestic product, 2015–2025</h2>
    <div class="switcher" role="group" aria-label="Choose indicator">
      <button type="button" class="switch-btn active" data-indicator="gdp">GDP (A$ bn)</button>
      <button type="button" class="switch-btn" data-indicator="gdpGrowth">Real growth (%)</button>
      <button type="button" class="switch-btn" data-indicator="gdpPerCapita">GDP per person (A$)</button>
    </div>
    <div id="econ-chart">${lineChart({ labels: YEARS.map(String), values: SERIES.gdp.values, color: '#1d4ed8' })}</div>
    ${sourceNote('National accounts, 2025.')}
  </section>
  <section class="two-col">
    <article class="panel">
      <h2>What makes up GDP, 2025</h2>
      ${donut({ parts: GDP_SECTORS })}
    </article>
    <article class="panel">
      <h2>GDP per person, 2015–2025</h2>
      ${barChart({ labels: YEARS.map(String), values: SERIES.gdpPerCapita.values, color: '#b45309', decimals: 0 })}
      <p class="panel-note">Output per person rose from A$8,747 in 2015 to A$12,781 in 2025.</p>
    </article>
  </section>
  <section>
    <h2>National accounts by year</h2>
    ${sortableTable({
      id: 'gdp-table',
      columns: [
        { key: 'year', label: 'Year', numeric: true },
        { key: 'gdp', label: 'GDP (A$ bn)', numeric: true, format: (v) => fmt1(v) },
        { key: 'growth', label: 'Real growth (%)', numeric: true, format: (v) => fmt1(v) },
        { key: 'perCapita', label: 'GDP per person (A$)', numeric: true },
      ],
      rows: YEARS.map((y, i) => ({ year: y, gdp: SERIES.gdp.values[i], growth: SERIES.gdpGrowth.values[i], perCapita: SERIES.gdpPerCapita.values[i] })),
      searchLabel: 'Search years',
    })}
    ${sourceNote('National accounts, current and constant 2020 prices, 2025.')}
  </section>`;
}

export function employment() {
  const idx = YEARS.indexOf(LATEST);
  return `<p class="crumb"><a href="#/">Home</a> / Employment</p>
  <h1>Employment</h1>
  <p class="lede">4.19 million people were in work in 2025 and 229,000 were unemployed and looking for a job. The unemployment rate, 5.2%, is the lowest of the decade.</p>
  <section class="panel">
    <h2>Unemployment rate, 2015–2025</h2>
    <label class="year-picker">Show the rate for
      <select id="year-select" data-series="unemployment" data-unit="% of the labour force">${yearOptions(LATEST)}</select>
    </label>
    <p class="year-readout" id="year-readout">In <strong>${LATEST}</strong>, unemployment was <strong>${fmt1(SERIES.unemployment.values[idx])}%</strong> of the labour force.</p>
    ${lineChart({ labels: YEARS.map(String), values: SERIES.unemployment.values, color: '#b91c1c' })}
    ${sourceNote(SERIES.unemployment.source + ', 2025.')}
  </section>
  <section>
    <h2>Employment by industry, 2025</h2>
    <p>Click a column heading to sort; search for an industry by name.</p>
    ${sortableTable({
      id: 'jobs-table',
      columns: [
        { key: 'sector', label: 'Industry' },
        { key: 'jobs', label: 'Jobs (thousands)', numeric: true },
        { key: 'share', label: 'Share of all jobs (%)', numeric: true, format: (v) => fmt1(v) },
      ],
      rows: EMPLOYMENT_SECTORS,
      searchLabel: 'Search industries',
    })}
    ${sourceNote('Labour Force Survey, 2025.')}
  </section>
  <section class="panel">
    <h2>How to read this page</h2>
    <p>Unemployment counts people aged 15–64 who are not in work, are available to start within two weeks, and have looked for work in the last four weeks. The survey interviews 12,000 households every quarter; the annual figure is the average of the four quarters.</p>
  </section>`;
}

export function prices() {
  const idx = YEARS.indexOf(LATEST);
  return `<p class="crumb"><a href="#/">Home</a> / Prices</p>
  <h1>Prices</h1>
  <p class="lede">Consumer prices rose 2.6% in 2025, back inside the 2–3% range the government targets. Food and housing together make up half of what households spend, so they drive the index most.</p>
  <section class="panel">
    <h2>Consumer price inflation, 2015–2025</h2>
    <label class="year-picker">Show inflation for
      <select id="year-select" data-series="inflation" data-unit="% per year">${yearOptions(LATEST)}</select>
    </label>
    <p class="year-readout" id="year-readout">In <strong>${LATEST}</strong>, consumer prices rose <strong>${fmt1(SERIES.inflation.values[idx])}%</strong> over the year.</p>
    ${barChart({ labels: YEARS.map(String), values: SERIES.inflation.values, color: '#b45309' })}
    ${sourceNote(SERIES.inflation.source + ', 2025.')}
  </section>
  <section>
    <h2>What households spend on, 2025</h2>
    <p>The basket weights show each group's share of spending; the change column is its price rise over the last year.</p>
    ${sortableTable({
      id: 'basket-table',
      columns: [
        { key: 'item', label: 'Spending group' },
        { key: 'weight', label: 'Weight in basket (%)', numeric: true, format: (v) => fmt1(v) },
        { key: 'change', label: 'Price change (%)', numeric: true, format: (v) => fmt1(v) },
      ],
      rows: CPI_BASKET,
      searchLabel: 'Search spending groups',
    })}
    ${sourceNote('Consumer Price Index weights and price collection, 2025.')}
  </section>`;
}

export function trade() {
  const exp = latestValue('exports');
  const imp = latestValue('imports');
  return `<p class="crumb"><a href="#/">Home</a> / Trade</p>
  <h1>Trade</h1>
  <p class="lede">Aurelia exported A$${fmt1(exp)} billion of goods in 2025 and imported A$${fmt1(imp)} billion — a goods deficit of A$${fmt1(imp - exp)} billion, about 1.2% of GDP. Services trade, led by tourism and software, runs a surplus that more than covers it.</p>
  <section class="panel">
    <h2>Exports and imports of goods, 2015–2025</h2>
    ${groupedBars({
      labels: YEARS.map(String),
      series: [
        { label: 'Exports', values: SERIES.exports.values },
        { label: 'Imports', values: SERIES.imports.values },
      ],
    })}
    ${sourceNote('Customs declarations, goods only, 2025.')}
  </section>
  <section>
    <h2>Trading partners, 2025</h2>
    <p>Click a column heading to sort; search for a partner country.</p>
    ${sortableTable({
      id: 'partners-table',
      columns: [
        { key: 'partner', label: 'Partner' },
        { key: 'exports', label: 'Exports to (A$ bn)', numeric: true, format: (v) => fmt1(v) },
        { key: 'imports', label: 'Imports from (A$ bn)', numeric: true, format: (v) => fmt1(v) },
        { key: 'balance', label: 'Balance (A$ bn)', numeric: true, format: (v) => fmt1(v) },
      ],
      rows: TRADE_PARTNERS.map((p) => ({ ...p, balance: +(p.exports - p.imports).toFixed(1) })),
      searchLabel: 'Search partners',
    })}
    ${sourceNote('Customs declarations by partner country, 2025.')}
  </section>`;
}

export function education() {
  const cards = EDUCATION.map(
    (e) => `<div class="fact"><span class="fact-value">${fmtInt(e.value)}${e.unit === '%' ? '%' : ''}</span><span class="fact-label">${escape(e.indicator)}${e.unit !== '%' ? ` (${escape(e.unit)})` : ''}</span></div>`,
  ).join('');
  return `<p class="crumb"><a href="#/">Home</a> / Education</p>
  <h1>Education</h1>
  <p class="lede">Nearly every child in Aurelia attends primary school, and 94.9% of teenagers are in secondary school. More than half of young adults now enter tertiary education, up from 41% in 2015.</p>
  <section class="panel">
    <h2>Secondary school enrolment, 2015–2025</h2>
    ${lineChart({ labels: YEARS.map(String), values: SERIES.enrolment.values, color: '#7c3aed' })}
    ${sourceNote(SERIES.enrolment.source + ', 2025.')}
  </section>
  <section>
    <h2>Education in 2025</h2>
    <div class="fact-grid">${cards}</div>
    ${sourceNote('Education census and schools register, school year 2025–26.')}
  </section>`;
}

export function health() {
  const cards = HEALTH.map(
    (e) => `<div class="fact"><span class="fact-value">${fmtInt(e.value)}</span><span class="fact-label">${escape(e.indicator)} (${escape(e.unit)})</span></div>`,
  ).join('');
  return `<p class="crumb"><a href="#/">Home</a> / Health</p>
  <h1>Health</h1>
  <p class="lede">A newborn in Aurelia can expect to live 78.9 years, 2.5 years longer than a decade ago. Infant mortality has fallen to 4.2 per 1,000 live births, and the country has 214 hospitals and 38 hospital beds per 10,000 people.</p>
  <section class="panel">
    <h2>Life expectancy at birth, 2015–2025</h2>
    ${lineChart({ labels: YEARS.map(String), values: SERIES.lifeExpectancy.values, color: '#be185d' })}
    ${sourceNote(SERIES.lifeExpectancy.source + ', 2025.')}
  </section>
  <section>
    <h2>Health in 2025</h2>
    <div class="fact-grid">${cards}</div>
    ${sourceNote('Vital statistics, health facilities register and health accounts, 2025.')}
  </section>`;
}

export function datasets() {
  return `<p class="crumb"><a href="#/">Home</a> / Datasets</p>
  <h1>Datasets</h1>
  <p class="lede">Every table behind this site is listed here. Use the theme filter or the search box to find a dataset, and click a column heading to sort the list.</p>
  <section>
    <label class="year-picker">Show only the theme
      <select id="theme-filter">
        <option value="">All themes</option>
        ${[...new Set(DATASETS.map((d) => d.theme))].map((t) => `<option value="${escape(t)}">${escape(t)}</option>`).join('')}
      </select>
    </label>
    ${sortableTable({
      id: 'datasets-table',
      columns: [
        { key: 'name', label: 'Dataset' },
        { key: 'theme', label: 'Theme' },
        { key: 'rows', label: 'Rows', numeric: true },
        { key: 'updated', label: 'Last updated' },
        { key: 'format', label: 'Format' },
      ],
      rows: DATASETS,
      searchLabel: 'Search datasets',
    })}
    <p class="panel-note">Datasets are published as CSV files with a short methods note. Figures are rounded; totals may differ from the sum of their parts.</p>
  </section>
  <section>
    <h2>Latest releases</h2>
    <ul class="releases">${RELEASES.map((r) => `<li><span class="release-date">${escape(r.date)}</span><span class="release-theme">${escape(r.theme)}</span><span>${escape(r.title)}</span></li>`).join('')}</ul>
  </section>`;
}

export function about() {
  return `<p class="crumb"><a href="#/">Home</a> / About</p>
  <h1>About the National Statistics Office</h1>
  <p class="lede">We are Aurelia's official statistics office. We count the country — its people, its economy, its prices and its trade — and we publish what we find, free for everyone, so that decisions in government, business and daily life can rest on facts.</p>
  <section class="panel">
    <h2>How we work</h2>
    <p>Our figures come from three places: surveys we run ourselves, such as the Labour Force Survey of 12,000 households a quarter; administrative registers, such as the Population Register and customs declarations; and censuses, run every ten years, most recently in 2021. Each release states its source, its coverage and the date it was last revised.</p>
    <p>Revisions are a normal part of statistics: early estimates use the data available at the time, and later releases replace them as fuller records arrive. When we revise a figure by more than 0.5 percentage points, we say so in the release note.</p>
  </section>
  <section class="panel">
    <h2>Release calendar, December 2026</h2>
    <ul class="releases">
      <li><span class="release-date">2026-12-04</span><span class="release-theme">Prices</span><span>Consumer Price Index, November 2026</span></li>
      <li><span class="release-date">2026-12-11</span><span class="release-theme">Trade</span><span>Foreign trade in goods, October 2026</span></li>
      <li><span class="release-date">2026-12-18</span><span class="release-theme">Employment</span><span>Labour Force Survey, fourth quarter 2026</span></li>
    </ul>
  </section>
  <section class="panel">
    <h2>Contact</h2>
    <p>National Statistics Office of Aurelia · 14 Census Square, Aurel City · Statistics are published at 09:00 on the release day. This is a demonstration site about the fictional Republic of Aurelia; its figures are invented for illustration.</p>
  </section>`;
}

export function missing() {
  return `<h1>Page not found</h1>
  <p>There is no statistics page at this address. Try one of the themes below.</p>
  <p><a href="#/">Back to the home page →</a></p>`;
}
