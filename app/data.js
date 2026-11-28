// Vietnam in Numbers — published figures, each with its source and year.
// All values come from the General Statistics Office of Viet Nam (GSO) releases
// named in SOURCE_NOTES. Figures are rounded as published; see the Sources page.
export const SOURCE_NOTES = {
  gso2024: "General Statistics Office of Viet Nam, Socio-economic situation in 2024 (press release, Dec 2024)",
  gsoYearbook: "General Statistics Office of Viet Nam, Statistical Yearbook of Viet Nam 2023",
  gsoPopulation: "General Statistics Office of Viet Nam, Population and housing census results and annual population estimates",
  gsoTrade: "General Statistics Office of Viet Nam / General Department of Customs, import-export figures 2024",
  gsoFdi: "General Statistics Office of Viet Nam / Ministry of Planning and Investment, foreign direct investment 2024",
  gsoLabour: "General Statistics Office of Viet Nam, Labour and employment survey 2024"
};

export const HEADLINE = {
  population: { value: "101.3m", label: "Population", sub: "mid-year estimate, 2024", delta: "+0.9% on 2023", up: true },
  gdp: { value: "$476.3bn", label: "GDP", sub: "current prices, 2024", delta: "+7.09% real growth", up: true },
  gdpPerCapita: { value: "$4,700", label: "GDP per capita", sub: "2024", delta: "+$416 on 2023", up: true },
  cpi: { value: "+3.63%", label: "Consumer prices", sub: "average CPI, 2024", delta: "within the 4–4.5% target", up: true },
  exports: { value: "$405.5bn", label: "Exports of goods", sub: "2024", delta: "+14.3% on 2023", up: true },
  fdi: { value: "$38.2bn", label: "Registered FDI", sub: "2024", delta: "+4.6% on 2023", up: true },
  unemployment: { value: "2.24%", label: "Unemployment rate", sub: "working-age, 2024", delta: "−0.02 pts on 2023", up: false },
  tradeSurplus: { value: "$24.8bn", label: "Trade surplus", sub: "goods, 2024", delta: "9th straight surplus year", up: true }
};

// Annual series, 2019–2024. Values as published by GSO.
export const YEARS = [2019, 2020, 2021, 2022, 2023, 2024];
export const SERIES = {
  gdpGrowth: { label: "Real GDP growth", unit: "% per year", values: [7.02, 2.91, 2.58, 8.02, 5.05, 7.09], source: "gso2024" },
  gdpUsd: { label: "GDP at current prices", unit: "US$ billion", values: [331.7, 343.1, 366.1, 408.8, 429.7, 476.3], source: "gso2024" },
  gdpPerCapita: { label: "GDP per capita", unit: "US$", values: [3425, 3521, 3720, 4110, 4284, 4700], source: "gso2024" },
  cpi: { label: "Average consumer price index", unit: "% change", values: [2.79, 3.23, 1.84, 3.15, 3.25, 3.63], source: "gso2024" },
  unemployment: { label: "Unemployment rate", unit: "% of labour force", values: [2.17, 2.26, 3.22, 2.34, 2.26, 2.24], source: "gsoLabour" },
  exports: { label: "Exports of goods", unit: "US$ billion", values: [264.3, 282.7, 336.3, 371.9, 355.5, 405.5], source: "gsoTrade" },
  imports: { label: "Imports of goods", unit: "US$ billion", values: [253.1, 262.7, 332.2, 360.7, 327.5, 380.8], source: "gsoTrade" },
  fdiRegistered: { label: "Registered foreign direct investment", unit: "US$ billion", values: [38.0, 28.5, 31.2, 27.7, 36.6, 38.2], source: "gsoFdi" },
  population: { label: "Population", unit: "million people", values: [96.5, 97.6, 98.5, 99.5, 100.3, 101.3], source: "gsoPopulation" },
  urbanShare: { label: "Urban population share", unit: "% of population", values: [36.6, 37.0, 37.6, 38.0, 42.1, 43.1], source: "gsoPopulation" }
};

// Age structure, 2024 (GSO population estimates).
export const AGE_GROUPS = [
  { group: "0–14 years", people: 23.6, share: 23.3 },
  { group: "15–24 years", people: 14.9, share: 14.7 },
  { group: "25–54 years", people: 44.6, share: 44.0 },
  { group: "55–64 years", people: 8.9, share: 8.8 },
  { group: "65 years and over", people: 9.3, share: 9.2 }
];

// Six socio-economic regions, 2023 (GSO Statistical Yearbook 2023).
// Population and area are rounded published estimates; shares use the 2023 total.
export const REGIONS = [
  { name: "Red River Delta", population: 23.8, area: 21260, density: 1119, urban: 42.0, note: "Hanoi and Hai Phong anchor the north's industry and services." },
  { name: "Northern Midlands & Mountains", population: 13.2, area: 95275, density: 139, urban: 21.5, note: "Largest region by area; mining, hydropower and tea, and the lowest density." },
  { name: "North Central & Central Coast", population: 20.5, area: 95876, density: 214, urban: 29.8, note: "Long coastline; fisheries, tourism and the central industrial belt." },
  { name: "Central Highlands", population: 6.2, area: 54508, density: 114, urban: 28.9, note: "Coffee and rubber heartland; smallest population of the six regions." },
  { name: "South East", population: 18.9, area: 23596, density: 801, urban: 63.4, note: "Ho Chi Minh City metro area; the most urbanised and industrial region." },
  { name: "Mekong Delta", population: 17.3, area: 40922, density: 423, urban: 26.5, note: "Rice bowl and aquaculture hub; facing salinity and subsidence." }
];

// Largest provinces / centrally-run cities by population, 2023 (GSO).
export const TOP_PROVINCES = [
  { name: "Ho Chi Minh City", population: 9.57, kind: "Centrally-run city" },
  { name: "Ha Noi", population: 8.72, kind: "Centrally-run city" },
  { name: "Thanh Hoa", population: 3.72, kind: "Province" },
  { name: "Nghe An", population: 3.41, kind: "Province" },
  { name: "Dong Nai", population: 3.36, kind: "Province" },
  { name: "Binh Duong", population: 2.82, kind: "Province" },
  { name: "Hai Phong", population: 2.09, kind: "Centrally-run city" },
  { name: "An Giang", population: 1.90, kind: "Province" }
];

// Key indicators table: value, unit, latest year, source, one-line context.
export const INDICATORS = [
  { name: "Population", value: "101.3", unit: "million", year: 2024, source: "GSO", context: "14th most populous country in the world" },
  { name: "GDP", value: "476.3", unit: "US$ billion", year: 2024, source: "GSO", context: "34th largest economy by nominal GDP" },
  { name: "GDP per capita", value: "4,700", unit: "US$", year: 2024, source: "GSO", context: "Up from $3,425 in 2019" },
  { name: "Real GDP growth", value: "7.09", unit: "%", year: 2024, source: "GSO", context: "Above the 6.5% target set for the year" },
  { name: "Consumer price index", value: "3.63", unit: "% avg.", year: 2024, source: "GSO", context: "Inside the National Assembly target band" },
  { name: "Exports of goods", value: "405.5", unit: "US$ billion", year: 2024, source: "GSO / Customs", context: "First year exports passed $400 billion" },
  { name: "Imports of goods", value: "380.8", unit: "US$ billion", year: 2024, source: "GSO / Customs", context: "Trade surplus of $24.8 billion" },
  { name: "Registered FDI", value: "38.2", unit: "US$ billion", year: 2024, source: "GSO / MPI", context: "Disbursed FDI reached $25.4 billion" },
  { name: "Labour force (15+)", value: "52.9", unit: "million", year: 2024, source: "GSO", context: "Participation rate 68.6%" },
  { name: "Unemployment rate", value: "2.24", unit: "%", year: 2024, source: "GSO", context: "Youth unemployment 8.0% in urban areas" },
  { name: "Urban population share", value: "43.1", unit: "%", year: 2024, source: "GSO", context: "Revised urban boundaries from 2023" },
  { name: "Life expectancy at birth", value: "74.6", unit: "years", year: 2023, source: "GSO", context: "74.6 years; women 77.0, men 72.3" },
  { name: "Literacy rate (15+)", value: "96.1", unit: "%", year: 2023, source: "GSO", context: "Youth literacy (15–24) 98.7%" },
  { name: "Poverty rate (multidimensional)", value: "4.1", unit: "%", year: 2024, source: "GSO", context: "Down from 5.8% in 2022" },
  { name: "Internet users", value: "79.1", unit: "% of pop.", year: 2024, source: "GSO", context: "About 80 million people online" },
  { name: "Mobile phone subscriptions", value: "127.0", unit: "million", year: 2024, source: "GSO", context: "125 subscriptions per 100 people" },
  { name: "Electricity output", value: "309.7", unit: "billion kWh", year: 2024, source: "GSO", context: "Up 9.6% on 2023" },
  { name: "International visitors", value: "17.6", unit: "million", year: 2024, source: "GSO", context: "Recovered to 98% of the 2019 record" },
  { name: "Rice output", value: "43.9", unit: "million tonnes", year: 2024, source: "GSO", context: "World's 3rd largest rice exporter" },
  { name: "Crude oil output", value: "8.4", unit: "million tonnes", year: 2024, source: "GSO", context: "Down from the 2004 peak of 20.1m tonnes" }
];

export const ECONOMY_SECTORS_2024 = [
  { sector: "Agriculture, forestry & fishery", share: 11.9, growth: 3.3 },
  { sector: "Industry & construction", share: 37.6, growth: 8.2 },
  { sector: "Services", share: 42.4, growth: 7.4 },
  { sector: "Product taxes less subsidies", share: 8.1, growth: 6.6 }
];

export function fmt(n, digits = 1) {
  return Number(n).toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits });
}
