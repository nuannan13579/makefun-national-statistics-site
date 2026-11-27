// Router and control wiring for the Aurelia statistics site. Pages are hash
// routes, so every section is reached by a link and the back button works:
//
//   #/              home, key indicators and latest releases
//   #/population    population, age structure, provinces
//   #/economy       GDP, growth, industries
//   #/employment    unemployment and jobs by industry
//   #/prices        inflation and the spending basket
//   #/trade         exports, imports and partners
//   #/education     schools and enrolment
//   #/health        life expectancy and care
//   #/data          the datasets catalogue
//   #/about         the office, its methods and calendar
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { YEARS, SERIES } from './data.js';
import { lineChart, barChart } from './charts.js';
import { wireTables } from './tables.js';
import * as views from './views.js';

const app = document.getElementById('app');

const ROUTES = {
  '': views.home,
  population: views.population,
  economy: views.economy,
  employment: views.employment,
  prices: views.prices,
  trade: views.trade,
  education: views.education,
  health: views.health,
  data: views.datasets,
  about: views.about,
};

const TITLES = {
  '': 'Aurelia in numbers',
  population: 'Population',
  economy: 'Economy',
  employment: 'Employment',
  prices: 'Prices',
  trade: 'Trade',
  education: 'Education',
  health: 'Health',
  data: 'Datasets',
  about: 'About the National Statistics Office',
};

// The year picker on the population, employment and prices pages: picking a
// year rewrites the readout line from the series in data.js.
const READOUT = {
  population: (y, v) => `In <strong>${y}</strong>, Aurelia's population was <strong>${v.toFixed(2)} million</strong>.`,
  unemployment: (y, v) => `In <strong>${y}</strong>, unemployment was <strong>${v.toFixed(1)}%</strong> of the labour force.`,
  inflation: (y, v) => `In <strong>${y}</strong>, consumer prices rose <strong>${v.toFixed(1)}%</strong> over the year.`,
};

function wireYearPicker() {
  const select = document.getElementById('year-select');
  if (!select) return;
  const readout = document.getElementById('year-readout');
  const series = SERIES[select.dataset.series];
  select.addEventListener('change', () => {
    const year = Number(select.value);
    readout.innerHTML = READOUT[select.dataset.series](year, series.values[YEARS.indexOf(year)]);
  });
}

// The indicator switcher on the economy page: each button redraws the chart
// from a different series in data.js.
function wireEconomySwitcher() {
  const buttons = document.querySelectorAll('.switch-btn');
  if (!buttons.length) return;
  const chart = document.getElementById('econ-chart');
  const title = document.getElementById('econ-chart-title');
  const titles = {
    gdp: 'Gross domestic product, 2015–2025',
    gdpGrowth: 'Real GDP growth, 2015–2025',
    gdpPerCapita: 'GDP per person, 2015–2025',
  };
  const colors = { gdp: '#1d4ed8', gdpGrowth: '#1d4ed8', gdpPerCapita: '#b45309' };
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const key = btn.dataset.indicator;
      const series = SERIES[key];
      title.textContent = titles[key];
      const decimals = key === 'gdpPerCapita' ? 0 : 1;
      chart.innerHTML =
        key === 'gdpGrowth'
          ? barChart({ labels: YEARS.map(String), values: series.values, color: colors[key], decimals })
          : lineChart({ labels: YEARS.map(String), values: series.values, color: colors[key], decimals });
    });
  });
}

// The theme filter on the datasets page: narrows the table to one theme.
function wireThemeFilter() {
  const select = document.getElementById('theme-filter');
  const table = document.getElementById('datasets-table');
  if (!select || !table) return;
  select.addEventListener('change', () => {
    const want = select.value;
    for (const row of table.querySelector('tbody').rows) {
      const theme = row.cells[1].textContent.trim();
      row.style.display = !want || theme === want ? '' : 'none';
    }
    const countEl = document.getElementById('datasets-table-count');
    const shown = Array.from(table.querySelector('tbody').rows).filter((r) => r.style.display !== 'none').length;
    if (countEl) countEl.textContent = `${shown} of 8 rows`;
  });
}

function render() {
  window.__shotReady = false;
  const route = location.hash.replace(/^#\/?/, '').split('/')[0];
  const page = ROUTES[route] || views.missing;
  document.title = `${TITLES[route] ?? 'Page not found'} | Aurelia National Statistics Office`;
  app.innerHTML = page();
  wireTables(app);
  wireYearPicker();
  wireEconomySwitcher();
  wireThemeFilter();
  document.querySelectorAll('nav a').forEach((a) => {
    a.classList.toggle('current', a.getAttribute('href') === `#/${route}`);
  });
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
