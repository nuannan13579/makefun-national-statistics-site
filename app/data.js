// All figures on this site are the invented statistics of the fictional
// Republic of Aurelia, compiled by its fictional National Statistics
// Office. They are written here by hand so the site needs no network:
// every chart, table and indicator below reads from this one file.

export const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025];

// Headline series, one value per year in YEARS order.
export const SERIES = {
  population: {
    label: 'Population',
    unit: 'million people',
    values: [7.82, 7.91, 8.0, 8.09, 8.18, 8.24, 8.31, 8.39, 8.47, 8.55, 8.63],
    source: 'Population Register and annual census update',
  },
  gdp: {
    label: 'Gross domestic product',
    unit: 'billion aurels (A$)',
    values: [68.4, 71.2, 74.9, 79.6, 83.1, 78.9, 86.4, 93.8, 99.2, 104.6, 110.3],
    source: 'National accounts, current prices',
  },
  gdpGrowth: {
    label: 'Real GDP growth',
    unit: 'percent per year',
    values: [3.1, 4.1, 5.2, 6.2, 4.4, -5.1, 9.5, 8.6, 5.8, 5.4, 5.4],
    source: 'National accounts, constant 2020 prices',
  },
  gdpPerCapita: {
    label: 'GDP per capita',
    unit: 'aurels (A$) per person',
    values: [8747, 9001, 9363, 9840, 10159, 9575, 10397, 11180, 11714, 12234, 12781],
    source: 'National accounts and Population Register',
  },
  unemployment: {
    label: 'Unemployment rate',
    unit: 'percent of labour force',
    values: [7.4, 7.1, 6.8, 6.3, 5.9, 8.2, 7.0, 6.1, 5.6, 5.4, 5.2],
    source: 'Labour Force Survey, quarterly',
  },
  inflation: {
    label: 'Consumer price inflation',
    unit: 'percent per year',
    values: [1.8, 2.1, 2.4, 2.9, 2.2, 1.1, 3.4, 6.1, 4.8, 3.2, 2.6],
    source: 'Consumer Price Index, 2020 = 100',
  },
  exports: {
    label: 'Exports of goods',
    unit: 'billion aurels (A$)',
    values: [24.1, 25.6, 27.8, 30.4, 31.9, 27.2, 32.6, 38.4, 41.2, 43.9, 46.8],
    source: 'Customs declarations, goods only',
  },
  imports: {
    label: 'Imports of goods',
    unit: 'billion aurels (A$)',
    values: [26.8, 27.9, 30.1, 33.0, 34.6, 30.5, 35.8, 41.9, 43.6, 45.7, 48.2],
    source: 'Customs declarations, goods only',
  },
  lifeExpectancy: {
    label: 'Life expectancy at birth',
    unit: 'years',
    values: [76.4, 76.8, 77.1, 77.5, 77.9, 77.2, 77.8, 78.3, 78.6, 78.8, 78.9],
    source: 'Vital statistics and life tables',
  },
  enrolment: {
    label: 'Secondary school enrolment',
    unit: 'percent of age group',
    values: [88.2, 89.1, 90.0, 90.8, 91.7, 92.4, 93.1, 93.8, 94.2, 94.6, 94.9],
    source: 'Education census, schools register',
  },
};

// The latest year, used for the headline cards on the home page.
export const LATEST = 2025;

export function latestValue(key) {
  return SERIES[key].values[SERIES[key].values.length - 1];
}

export function changeSince(key, yearsBack) {
  const v = SERIES[key].values;
  return v[v.length - 1] - v[v.length - 1 - yearsBack];
}

// Age structure of the population in 2025, percent of total.
export const AGE_GROUPS_2025 = [
  { group: '0–14 years', share: 19.2 },
  { group: '15–24 years', share: 12.8 },
  { group: '25–44 years', share: 28.4 },
  { group: '45–64 years', share: 24.1 },
  { group: '65 years and over', share: 15.5 },
];

// The eight provinces of Aurelia, 2025.
export const REGIONS = [
  { name: 'Centralia', capital: 'Aurel City', population: 2140000, area: 4820, gdpPerCapita: 16420, unemployment: 4.6 },
  { name: 'Northvale', capital: 'Karnford', population: 1320000, area: 12480, gdpPerCapita: 11890, unemployment: 5.1 },
  { name: 'Eastmere', capital: 'Port Ellin', population: 1180000, area: 8930, gdpPerCapita: 12740, unemployment: 5.0 },
  { name: 'Southport', capital: 'Southport', population: 1050000, area: 6210, gdpPerCapita: 13980, unemployment: 4.8 },
  { name: 'Westfield', capital: 'Dunmere', population: 980000, area: 15340, gdpPerCapita: 10210, unemployment: 6.3 },
  { name: 'Highland', capital: 'Tarnwick', population: 760000, area: 18920, gdpPerCapita: 9860, unemployment: 6.8 },
  { name: 'Lakeside', capital: 'Lakeside', population: 640000, area: 7740, gdpPerCapita: 11230, unemployment: 5.5 },
  { name: 'Coastline', capital: 'Maris Bay', population: 560000, area: 5180, gdpPerCapita: 12150, unemployment: 5.9 },
];

// Employment by sector, 2025, thousands of jobs and share of all jobs.
export const EMPLOYMENT_SECTORS = [
  { sector: 'Trade, hotels and restaurants', jobs: 812, share: 19.4 },
  { sector: 'Manufacturing', jobs: 684, share: 16.3 },
  { sector: 'Public administration, health and education', jobs: 671, share: 16.0 },
  { sector: 'Agriculture and fishing', jobs: 629, share: 15.0 },
  { sector: 'Construction', jobs: 402, share: 9.6 },
  { sector: 'Transport and storage', jobs: 318, share: 7.6 },
  { sector: 'Information and communications', jobs: 287, share: 6.9 },
  { sector: 'Finance and business services', jobs: 241, share: 5.8 },
  { sector: 'Energy and water', jobs: 143, share: 3.4 },
];

// GDP by industry, 2025, share of gross value added.
export const GDP_SECTORS = [
  { sector: 'Services', share: 61.2 },
  { sector: 'Manufacturing', share: 18.4 },
  { sector: 'Agriculture and fishing', share: 8.1 },
  { sector: 'Construction', share: 6.3 },
  { sector: 'Energy and mining', share: 6.0 },
];

// Consumer price basket weights, 2025, percent of household spending.
export const CPI_BASKET = [
  { item: 'Food and non-alcoholic drinks', weight: 28.4, change: 3.1 },
  { item: 'Housing, water and electricity', weight: 22.1, change: 2.4 },
  { item: 'Transport', weight: 13.6, change: 1.8 },
  { item: 'Recreation and culture', weight: 8.9, change: 2.9 },
  { item: 'Clothing and footwear', weight: 6.2, change: 1.2 },
  { item: 'Health', weight: 5.8, change: 2.7 },
  { item: 'Communication', weight: 4.4, change: -0.6 },
  { item: 'Education', weight: 3.9, change: 3.8 },
  { item: 'Restaurants and hotels', weight: 3.8, change: 3.3 },
  { item: 'Other goods and services', weight: 2.9, change: 2.1 },
];

// Trading partners, 2025, goods trade in billion aurels.
export const TRADE_PARTNERS = [
  { partner: 'Meridia', exports: 9.4, imports: 10.2 },
  { partner: 'Kestrel Isles', exports: 7.1, imports: 6.8 },
  { partner: 'Nordmark', exports: 6.3, imports: 7.9 },
  { partner: 'Tovaria', exports: 5.8, imports: 5.1 },
  { partner: 'Suthria', exports: 4.6, imports: 4.4 },
  { partner: 'Velmora', exports: 3.9, imports: 4.2 },
  { partner: 'Ostara', exports: 3.2, imports: 3.6 },
  { partner: 'Caldonia', exports: 2.7, imports: 3.1 },
  { partner: 'Other countries', exports: 3.8, imports: 2.9 },
];

// Education indicators, 2025.
export const EDUCATION = [
  { indicator: 'Adult literacy rate', value: 98.7, unit: '%' },
  { indicator: 'Primary school enrolment', value: 99.1, unit: '%' },
  { indicator: 'Secondary school enrolment', value: 94.9, unit: '%' },
  { indicator: 'Tertiary enrolment', value: 58.3, unit: '%' },
  { indicator: 'Pupils per teacher, primary', value: 18.4, unit: 'pupils' },
  { indicator: 'Public spending on education', value: 4.6, unit: '% of GDP' },
  { indicator: 'Graduates in science and engineering', value: 12400, unit: 'people' },
  { indicator: 'Schools in the national register', value: 2841, unit: 'schools' },
];

// Health indicators, 2025.
export const HEALTH = [
  { indicator: 'Life expectancy at birth', value: 78.9, unit: 'years' },
  { indicator: 'Infant mortality', value: 4.2, unit: 'per 1,000 live births' },
  { indicator: 'Hospital beds', value: 38, unit: 'per 10,000 people' },
  { indicator: 'Physicians', value: 24, unit: 'per 10,000 people' },
  { indicator: 'Public health spending', value: 6.8, unit: '% of GDP' },
  { indicator: 'Births registered', value: 91200, unit: 'births' },
  { indicator: 'Deaths registered', value: 68400, unit: 'deaths' },
  { indicator: 'Hospitals in the national register', value: 214, unit: 'hospitals' },
];

// Latest statistical releases, newest first.
export const RELEASES = [
  { date: '2026-11-20', title: 'Consumer Price Index, October 2026', theme: 'Prices' },
  { date: '2026-11-14', title: 'Labour Force Survey, third quarter 2026', theme: 'Employment' },
  { date: '2026-11-06', title: 'National accounts, third quarter 2026', theme: 'Economy' },
  { date: '2026-10-28', title: 'Foreign trade in goods, September 2026', theme: 'Trade' },
  { date: '2026-10-21', title: 'Population estimates, 1 July 2026', theme: 'Population' },
  { date: '2026-10-09', title: 'Education census, school year 2025–26', theme: 'Education' },
];

// The downloadable datasets catalogue.
export const DATASETS = [
  { name: 'Population by province and year', theme: 'Population', rows: 88, updated: '2026-10-21', format: 'CSV' },
  { name: 'National accounts, 2015–2025', theme: 'Economy', rows: 132, updated: '2026-11-06', format: 'CSV' },
  { name: 'Labour Force Survey, quarterly', theme: 'Employment', rows: 240, updated: '2026-11-14', format: 'CSV' },
  { name: 'Consumer Price Index, monthly', theme: 'Prices', rows: 132, updated: '2026-11-20', format: 'CSV' },
  { name: 'Foreign trade by partner', theme: 'Trade', rows: 108, updated: '2026-10-28', format: 'CSV' },
  { name: 'Education census, by school', theme: 'Education', rows: 2841, updated: '2026-10-09', format: 'CSV' },
  { name: 'Vital statistics, births and deaths', theme: 'Health', rows: 96, updated: '2026-09-30', format: 'CSV' },
  { name: 'Age structure, 2025', theme: 'Population', rows: 40, updated: '2026-10-21', format: 'CSV' },
];
