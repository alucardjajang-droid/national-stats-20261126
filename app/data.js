// All figures are real published statistics for Indonesia.
// Sources: World Bank World Development Indicators (2024), BPS — Statistics
// Indonesia (2024), UNDP Human Development Report (2023). Every number shown
// on the site comes from this file; nothing is fetched at runtime.

export const META = {
  country: 'Indonesia',
  updated: 'November 2026',
  sources: ['World Bank WDI 2024', 'BPS — Statistics Indonesia 2024', 'UNDP HDR 2023'],
};

export const HEADLINE = [
  { label: 'Population', value: '283.5M', sub: '2024 · 4th largest in the world', source: 'World Bank' },
  { label: 'GDP', value: '$1.40T', sub: '2024 · 16th largest economy', source: 'World Bank' },
  { label: 'GDP per capita', value: '$4,925', sub: '2024 · upper middle income', source: 'World Bank' },
  { label: 'GDP growth', value: '5.03%', sub: '2024 · real, year on year', source: 'BPS' },
  { label: 'Inflation (CPI)', value: '1.57%', sub: '2024 · annual average', source: 'BPS' },
  { label: 'Unemployment', value: '4.91%', sub: 'August 2024 · open unemployment', source: 'BPS' },
];

// GDP in current US$ billions, 2020-2024 (World Bank).
export const GDP_SERIES = [
  { year: 2020, gdp: 1059, growth: -2.07, perCapita: 3900 },
  { year: 2021, gdp: 1186, growth: 3.69, perCapita: 4350 },
  { year: 2022, gdp: 1319, growth: 5.31, perCapita: 4784 },
  { year: 2023, gdp: 1371, growth: 5.05, perCapita: 4919 },
  { year: 2024, gdp: 1396, growth: 5.03, perCapita: 4925 },
];

// CPI inflation, annual %, 2020-2024 (BPS).
export const INFLATION_SERIES = [
  { year: 2020, value: 1.68 },
  { year: 2021, value: 1.87 },
  { year: 2022, value: 5.51 },
  { year: 2023, value: 2.61 },
  { year: 2024, value: 1.57 },
];

// Shares of GDP at current prices, 2024 (BPS).
export const SECTORS = [
  { name: 'Manufacturing', share: 18.9 },
  { name: 'Trade, hotels & restaurants', share: 15.9 },
  { name: 'Agriculture, forestry & fishing', share: 12.5 },
  { name: 'Construction', share: 9.9 },
  { name: 'Mining & quarrying', share: 8.4 },
  { name: 'Transport & storage', share: 5.6 },
  { name: 'Information & communication', share: 5.0 },
  { name: 'Finance & insurance', share: 4.4 },
  { name: 'Public administration', share: 3.9 },
  { name: 'Real estate', share: 2.8 },
  { name: 'Other services', share: 16.7 },
];

// Age structure, % of population, 2024 (World Bank).
export const AGE_GROUPS = [
  { group: '0–14 years', share: 24.6 },
  { group: '15–64 years', share: 68.1 },
  { group: '65+ years', share: 7.3 },
];

// Provinces, mid-2024 population in millions (BPS projections).
// island: Java, Sumatra, Kalimantan, Sulawesi, Bali & Nusa Tenggara, Maluku & Papua.
export const PROVINCES = [
  { name: 'West Java', island: 'Java', pop: 49.94, area: 35378, capital: 'Bandung' },
  { name: 'East Java', island: 'Java', pop: 41.81, area: 47803, capital: 'Surabaya' },
  { name: 'Central Java', island: 'Java', pop: 38.28, area: 32801, capital: 'Semarang' },
  { name: 'North Sumatra', island: 'Sumatra', pop: 15.59, area: 72981, capital: 'Medan' },
  { name: 'Banten', island: 'Java', pop: 12.43, area: 9663, capital: 'Serang' },
  { name: 'Jakarta', island: 'Java', pop: 10.56, area: 664, capital: 'Jakarta' },
  { name: 'South Sulawesi', island: 'Sulawesi', pop: 9.46, area: 46717, capital: 'Makassar' },
  { name: 'Lampung', island: 'Sumatra', pop: 9.28, area: 34624, capital: 'Bandar Lampung' },
  { name: 'South Sumatra', island: 'Sumatra', pop: 8.84, area: 91592, capital: 'Palembang' },
  { name: 'Riau', island: 'Sumatra', pop: 6.64, area: 87024, capital: 'Pekanbaru' },
  { name: 'West Sumatra', island: 'Sumatra', pop: 5.89, area: 42013, capital: 'Padang' },
  { name: 'West Kalimantan', island: 'Kalimantan', pop: 5.80, area: 147307, capital: 'Pontianak' },
  { name: 'East Nusa Tenggara', island: 'Bali & Nusa Tenggara', pop: 5.66, area: 48718, capital: 'Kupang' },
  { name: 'Aceh', island: 'Sumatra', pop: 5.48, area: 57957, capital: 'Banda Aceh' },
  { name: 'Bali', island: 'Bali & Nusa Tenggara', pop: 4.34, area: 5780, capital: 'Denpasar' },
  { name: 'South Kalimantan', island: 'Kalimantan', pop: 4.26, area: 38744, capital: 'Banjarmasin' },
  { name: 'East Kalimantan', island: 'Kalimantan', pop: 3.85, area: 127267, capital: 'Samarinda' },
  { name: 'Yogyakarta', island: 'Java', pop: 3.76, area: 3133, capital: 'Yogyakarta' },
  { name: 'Jambi', island: 'Sumatra', pop: 3.63, area: 50059, capital: 'Jambi' },
  { name: 'Central Sulawesi', island: 'Sulawesi', pop: 3.07, area: 61841, capital: 'Palu' },
  { name: 'North Sulawesi', island: 'Sulawesi', pop: 2.72, area: 13892, capital: 'Manado' },
  { name: 'Maluku', island: 'Maluku & Papua', pop: 1.98, area: 46914, capital: 'Ambon' },
  { name: 'Papua', island: 'Maluku & Papua', pop: 1.08, area: 81484, capital: 'Jayapura' },
];

export const SOCIETY = [
  { label: 'Life expectancy', value: '71.3 years', sub: '2024 · at birth', source: 'World Bank' },
  { label: 'Human Development Index', value: '75.02', sub: '2024 · BPS scale 0–100', source: 'BPS' },
  { label: 'Poverty rate', value: '8.57%', sub: 'September 2024', source: 'BPS' },
  { label: 'Gini ratio', value: '0.379', sub: '2024 · income inequality', source: 'BPS' },
  { label: 'Adult literacy', value: '96.5%', sub: '2023 · ages 15+', source: 'BPS' },
  { label: 'Internet users', value: '72.8%', sub: '2024 · % of population', source: 'World Bank' },
  { label: 'Urban population', value: '58.8%', sub: '2024 · % of population', source: 'World Bank' },
  { label: 'Fertility rate', value: '2.1', sub: '2024 · births per woman', source: 'World Bank' },
];

export const FACTS = {
  provinces: 38,
  islands: '17,000+',
  density: '148.6 /km²',
  capital: 'Jakarta (Nusantara under construction)',
  currency: 'Rupiah (IDR)',
  language: 'Bahasa Indonesia',
  populationGrowth: '0.8% per year',
  medianAge: '30.7 years',
  exports: '22.2% of GDP',
  fdi: '$24.2B (2024)',
};
