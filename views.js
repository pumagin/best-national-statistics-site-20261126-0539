// Vietnam in Numbers — page renderers. Each returns an HTML string for one hash route.
// All figures come from data.js; charts from charts.js.
import { HEADLINE, YEARS, SERIES, AGE_GROUPS, REGIONS, TOP_PROVINCES, INDICATORS, ECONOMY_SECTORS_2024, SOURCE_NOTES, fmt } from "./data.js";
import { barChart, lineChart, hbarChart } from "./charts.js";

function kpiCard(k) {
  return `<div class="card kpi-card">
    <div class="k-label">${k.label}</div>
    <div class="k-value">${k.value}</div>
    <div class="k-sub">${k.sub}</div>
    <span class="k-delta${k.up ? "" : " down"}">${k.delta}</span>
  </div>`;
}

function srcLine(key) {
  return `<p class="src">Source: ${SOURCE_NOTES[key]}</p>`;
}

export function viewOverview() {
  const k = HEADLINE;
  return `
  <div class="pagehead">
    <p class="eyebrow">Viet Nam · Updated with 2024 releases</p>
    <h1>Viet Nam in numbers</h1>
    <p class="lede">One hundred million people, the world's 34th largest economy, and a decade of
    fast growth — the headline figures, the trends behind them, and where every number comes from.</p>
  </div>
  <section class="grid kpi" aria-label="Headline figures">
    ${kpiCard(k.population)}${kpiCard(k.gdp)}${kpiCard(k.gdpPerCapita)}${kpiCard(k.cpi)}
    ${kpiCard(k.exports)}${kpiCard(k.fdi)}${kpiCard(k.unemployment)}${kpiCard(k.tradeSurplus)}
  </section>
  <section class="grid two">
    <div class="card">
      <div class="chart-title">Real GDP growth, 2019–2024</div>
      <div class="chart-sub">Percent per year. The 2021–22 dip and rebound track the pandemic and reopening.</div>
      ${lineChart({ labels: YEARS.map(String), values: SERIES.gdpGrowth.values, unit: "%" })}
      <div class="legend"><span><i style="background:#11605a"></i>GDP growth</span><span><i style="background:#e39a12"></i>Latest year</span></div>
      ${srcLine("gso2024")}
    </div>
    <div class="card">
      <div class="chart-title">Population, 2019–2024</div>
      <div class="chart-sub">Million people at mid-year. Growth has slowed to under 1% a year.</div>
      ${barChart({ labels: YEARS.map(String), values: SERIES.population.values, unit: "million" })}
      <div class="legend"><span><i style="background:#11605a"></i>Population</span><span><i style="background:#e39a12"></i>Latest year</span></div>
      ${srcLine("gsoPopulation")}
    </div>
  </section>
  <section class="grid two">
    <div class="card">
      <h2>At a glance</h2>
      <ul class="checks">
        <li><strong>7.09% GDP growth in 2024</strong> — the fastest in the region's large economies, driven by manufacturing exports and a services recovery.</li>
        <li><strong>$405.5 billion of exports</strong> — electronics, phones, textiles and footwear, with the United States the largest buyer.</li>
        <li><strong>101.3 million people</strong>, median age about 33 — still a young workforce, but ageing fast: the 65+ share is now 9.2%.</li>
        <li><strong>43.1% live in cities</strong>, up from 36.6% in 2019, as urban boundaries were redrawn and migration continued.</li>
      </ul>
    </div>
    <div class="card">
      <h2>Explore the data</h2>
      <p>Every section below is a working page with charts, tables and controls — not a summary.</p>
      <div class="pill-row">
        <a class="btn ghost" href="#/economy">Economy →</a>
        <a class="btn ghost" href="#/population">Population →</a>
        <a class="btn ghost" href="#/regions">Regions →</a>
        <a class="btn ghost" href="#/indicators">All indicators →</a>
      </div>
      <p class="src">Figures are quoted as published. Where a series was revised, the latest release is used and the break is noted on the page.</p>
    </div>
  </section>`;
}

export function viewEconomy(year = 2024) {
  const idx = YEARS.indexOf(year);
  const row = (key) => ({ label: SERIES[key].label, value: SERIES[key].values[idx], unit: SERIES[key].unit });
  const picks = [row("gdpGrowth"), row("gdpUsd"), row("gdpPerCapita"), row("cpi"), row("exports"), row("fdiRegistered")];
  const options = YEARS.map((y) => `<option value="${y}"${y === year ? " selected" : ""}>${y}</option>`).join("");
  const seriesRows = YEARS.map((y, i) => `<tr${y === year ? ' class="selected"' : ""}>
    <td>${y}</td><td class="num">${fmt(SERIES.gdpGrowth.values[i], 2)}%</td><td class="num">$${fmt(SERIES.gdpUsd.values[i], 1)}bn</td>
    <td class="num">$${fmt(SERIES.gdpPerCapita.values[i], 0)}</td><td class="num">${fmt(SERIES.cpi.values[i], 2)}%</td>
    <td class="num">${fmt(SERIES.exports.values[i], 1)}</td><td class="num">${fmt(SERIES.fdiRegistered.values[i], 1)}</td></tr>`).join("");
  return `
  <div class="pagehead">
    <p class="eyebrow">Economy</p>
    <h1>A $476 billion economy, still growing fast</h1>
    <p class="lede">Growth, prices, trade and investment since 2019. Pick a year to see that year's
    figures side by side, or read the full series in the table.</p>
  </div>
  <section class="card">
    <div class="controls">
      <label for="yearPick">Year</label>
      <select id="yearPick" data-action="year">${options}</select>
      <span id="yearNote">Showing ${year} — the latest full year published.</span>
    </div>
    <div class="grid three" id="yearCards">
      ${picks.map((p) => `<div><div class="k-label" style="font-size:12.5px;font-weight:700;text-transform:uppercase;letter-spacing:.5px;color:#6b7673">${p.label}</div>
        <div style="font-size:28px;font-weight:800;color:#0c3b36">${p.unit.startsWith("US$") && p.value >= 100 ? "$" + fmt(p.value, p.value < 1000 ? 1 : 0) : fmt(p.value, p.label.includes("%") || p.label.includes("growth") || p.label.includes("price") ? 2 : 1)}${p.unit.includes("%") ? "%" : p.unit === "US$" ? "" : ""}</div>
        <div style="font-size:13.5px;color:#3d4a48">${p.unit}</div></div>`).join("")}
    </div>
    ${srcLine("gso2024")}
  </section>
  <section class="grid two">
    <div class="card">
      <div class="chart-title">Exports vs imports of goods</div>
      <div class="chart-sub">US$ billion, 2019–2024. The surplus widened to $24.8bn in 2024.</div>
      ${barChart({ labels: YEARS.map(String), values: SERIES.exports.values, unit: "US$ bn" })}
      <div class="legend"><span><i style="background:#11605a"></i>Exports</span><span><i style="background:#e39a12"></i>2024: $405.5bn</span></div>
      <p class="src">Imports 2024: $380.8bn. Source: ${SOURCE_NOTES.gsoTrade}</p>
    </div>
    <div class="card">
      <div class="chart-title">What the economy is made of, 2024</div>
      <div class="chart-sub">Share of GDP and real growth by sector.</div>
      ${hbarChart(ECONOMY_SECTORS_2024.map((s) => ({ label: s.sector, value: s.share, display: s.share.toFixed(1) + "% · +" + s.growth.toFixed(1) + "%" })))}
      <p class="src">Services are the largest sector at 42.4% of GDP. Source: ${SOURCE_NOTES.gso2024}</p>
    </div>
  </section>
  <section class="card">
    <h2>Annual series, 2019–2024</h2>
    <table>
      <thead><tr><th>Year</th><th class="num">GDP growth</th><th class="num">GDP</th><th class="num">GDP / person</th><th class="num">CPI</th><th class="num">Exports</th><th class="num">FDI reg.</th></tr></thead>
      <tbody>${seriesRows}</tbody>
    </table>
    ${srcLine("gso2024")}
  </section>`;
}

export function viewPopulation(mode = "people") {
  const rows = AGE_GROUPS.map((a) => ({
    label: a.group,
    value: mode === "people" ? a.people : a.share,
    display: mode === "people" ? a.people.toFixed(1) + "m" : a.share.toFixed(1) + "%"
  }));
  return `
  <div class="pagehead">
    <p class="eyebrow">Population</p>
    <h1>101.3 million people — young, urbanising, ageing</h1>
    <p class="lede">Viet Nam passed 100 million people in 2023. The working-age share is still large,
    but the 65-and-over group has nearly doubled its share since 2009.</p>
  </div>
  <section class="grid two">
    <div class="card">
      <div class="chart-title">Population growth, 2019–2024</div>
      <div class="chart-sub">Million people at mid-year.</div>
      ${lineChart({ labels: YEARS.map(String), values: SERIES.population.values, unit: "million" })}
      ${srcLine("gsoPopulation")}
    </div>
    <div class="card">
      <div class="chart-title">Urban share of the population</div>
      <div class="chart-sub">Percent living in urban areas. The 2023 jump reflects revised urban boundaries.</div>
      ${barChart({ labels: YEARS.map(String), values: SERIES.urbanShare.values, unit: "%", format: (v) => v.toFixed(1) + "%" })}
      ${srcLine("gsoPopulation")}
    </div>
  </section>
  <section class="card">
    <h2>Who lives here: age structure, 2024</h2>
    <div class="controls">
      <button data-action="age-mode" data-mode="people" aria-pressed="${mode === "people"}">Millions of people</button>
      <button data-action="age-mode" data-mode="share" aria-pressed="${mode === "share"}">Share of population</button>
    </div>
    ${hbarChart(rows)}
    <p class="src">Source: ${SOURCE_NOTES.gsoPopulation}. Median age about 33 years; 65+ share 9.2%.</p>
    <div class="callout"><p><strong>What to watch:</strong> the 15–54 group — 59.5 million people, nearly three in five
    residents — is the workforce behind the export economy. The 65+ group grows by roughly 400,000 people a year.</p></div>
  </section>
  <section class="grid three">
    <div class="card"><h3>Life expectancy</h3><p style="font-size:30px;font-weight:800;color:#0c3b36;margin:4px 0">74.6 years</p><p>At birth, 2023. Women 77.0 years, men 72.3 years.</p>${srcLine("gsoPopulation")}</div>
    <div class="card"><h3>Labour force</h3><p style="font-size:30px;font-weight:800;color:#0c3b36;margin:4px 0">52.9 million</p><p>People aged 15 and over in work or looking for it, 2024; participation 68.6%.</p>${srcLine("gsoLabour")}</div>
    <div class="card"><h3>Literacy</h3><p style="font-size:30px;font-weight:800;color:#0c3b36;margin:4px 0">96.1%</p><p>Of people aged 15 and over can read and write, 2023; youth literacy is 98.7%.</p>${srcLine("gsoYearbook")}</div>
  </section>`;
}

export function viewRegions(selected = "South East") {
  const r = REGIONS.find((x) => x.name === selected) || REGIONS[0];
  const total = REGIONS.reduce((s, x) => s + x.population, 0);
  const rows = REGIONS.map((x) => `<tr class="clickable${x.name === r.name ? " selected" : ""}" data-action="region" data-region="${x.name}" tabindex="0">
    <td><strong>${x.name}</strong></td><td class="num">${x.population.toFixed(1)}m</td>
    <td class="num">${((x.population / total) * 100).toFixed(1)}%</td><td class="num">${x.area.toLocaleString("en-US")}</td>
    <td class="num">${x.density.toLocaleString("en-US")}</td><td class="num">${x.urban.toFixed(1)}%</td></tr>`).join("");
  return `
  <div class="pagehead">
    <p class="eyebrow">Regions</p>
    <h1>Six regions, one very uneven map</h1>
    <p class="lede">Two deltas hold 42% of the population; the mountains hold the land. Select any region
    in the table to see its profile.</p>
  </div>
  <section class="card">
    <div class="chart-title">Population by region, 2023</div>
    <div class="chart-sub">Million people. Red River Delta and South East are the two urban poles.</div>
    ${hbarChart([...REGIONS].sort((a, b) => b.population - a.population).map((x) => ({ label: x.name, value: x.population, display: x.population.toFixed(1) + "m" })))}
    ${srcLine("gsoYearbook")}
  </section>
  <section class="card">
    <h2>Region profiles</h2>
    <table>
      <thead><tr><th>Region</th><th class="num">Population</th><th class="num">Share</th><th class="num">Area (km²)</th><th class="num">Density /km²</th><th class="num">Urban</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
    <p class="src">Source: ${SOURCE_NOTES.gsoYearbook}. Shares use the six-region total of ${total.toFixed(1)}m; national total 100.3m (2023).</p>
  </section>
  <section class="detail-panel" id="regionDetail" aria-live="polite">
    <h3>${r.name}</h3>
    <p>${r.note}</p>
    <ul class="fact-list">
      <li><b>${r.population.toFixed(1)}m</b>population (${((r.population / total) * 100).toFixed(1)}% of the six regions)</li>
      <li><b>${r.area.toLocaleString("en-US")} km²</b>land area</li>
      <li><b>${r.density.toLocaleString("en-US")} /km²</b>population density</li>
      <li><b>${r.urban.toFixed(1)}%</b>urban population</li>
      <li><b>${(r.population / (r.area / 1000)).toFixed(0)}k</b>people per 1,000 km² of land</li>
      <li><b>${r.name === "South East" ? "Highest" : r.name === "Central Highlands" ? "Lowest" : "Mid-range"}</b>population rank among regions</li>
    </ul>
  </section>
  <section class="card">
    <h2>Largest provinces &amp; cities, 2023</h2>
    <table>
      <thead><tr><th>Province / city</th><th>Type</th><th class="num">Population</th></tr></thead>
      <tbody>${TOP_PROVINCES.map((p) => `<tr><td><strong>${p.name}</strong></td><td>${p.kind}</td><td class="num">${p.population.toFixed(2)}m</td></tr>`).join("")}</tbody>
    </table>
    <p class="src">Source: ${SOURCE_NOTES.gsoYearbook}. Ho Chi Minh City alone holds almost one in ten residents.</p>
  </section>`;
}

const IND_GROUPS = {
  all: () => true,
  economy: (i) => ["GDP", "GDP per capita", "Real GDP growth", "Consumer price index", "Registered FDI", "Electricity output"].includes(i.name),
  trade: (i) => ["Exports of goods", "Imports of goods", "International visitors", "Rice output", "Crude oil output"].includes(i.name),
  people: (i) => ["Population", "Labour force (15+)", "Unemployment rate", "Urban population share", "Life expectancy at birth", "Literacy rate (15+)", "Poverty rate (multidimensional)"].includes(i.name),
  digital: (i) => ["Internet users", "Mobile phone subscriptions"].includes(i.name)
};

export function viewIndicators(filter = { q: "", group: "all", sort: "name" }) {
  const q = filter.q.trim().toLowerCase();
  let list = INDICATORS.filter(IND_GROUPS[filter.group] || IND_GROUPS.all)
    .filter((i) => !q || i.name.toLowerCase().includes(q) || i.context.toLowerCase().includes(q));
  if (filter.sort === "year") list = [...list].sort((a, b) => b.year - a.year || a.name.localeCompare(b.name));
  else if (filter.sort === "value") list = [...list].sort((a, b) => parseFloat(String(b.value).replace(/,/g, "")) - parseFloat(String(a.value).replace(/,/g, "")));
  else list = [...list].sort((a, b) => a.name.localeCompare(b.name));
  const pills = [["all", "All"], ["economy", "Economy"], ["trade", "Trade & production"], ["people", "People"], ["digital", "Digital"]].map(
    ([g, label]) => `<button class="pill" data-action="ind-group" data-group="${g}" aria-pressed="${filter.group === g}">${label}</button>`).join("");
  const rows = list.map((i) => `<tr><td><strong>${i.name}</strong></td><td class="num">${i.value}</td><td>${i.unit}</td>
    <td class="num">${i.year}</td><td>${i.source}</td><td>${i.context}</td></tr>`).join("");
  return `
  <div class="pagehead">
    <p class="eyebrow">Indicators</p>
    <h1>Every key indicator, on one page</h1>
    <p class="lede">${INDICATORS.length} headline indicators with value, year and source. Search, filter by theme,
    sort the table, or download the whole set as a spreadsheet file.</p>
  </div>
  <section class="card">
    <div class="controls">
      <label for="indSearch">Search</label>
      <input type="search" id="indSearch" data-action="ind-search" placeholder="Try “exports”, “literacy”, “rice”…" value="${filter.q.replace(/"/g, "&quot;")}">
      <label for="indSort">Sort by</label>
      <select id="indSort" data-action="ind-sort">
        <option value="name"${filter.sort === "name" ? " selected" : ""}>Name (A–Z)</option>
        <option value="year"${filter.sort === "year" ? " selected" : ""}>Newest first</option>
        <option value="value"${filter.sort === "value" ? " selected" : ""}>Largest value</option>
      </select>
      <button data-action="ind-csv">Download CSV</button>
    </div>
    <div class="pill-row" role="group" aria-label="Filter by theme">${pills}</div>
    <p style="margin:12px 0 0;font-size:14px;color:#3d4a48">Showing <strong>${list.length}</strong> of ${INDICATORS.length} indicators.</p>
    <table>
      <thead><tr><th>Indicator</th><th class="num">Value</th><th>Unit</th><th class="num">Year</th><th>Source</th><th>What it means</th></tr></thead>
      <tbody>${rows || `<tr><td colspan="6" class="empty">No indicators match “${filter.q}”. Try a shorter word, or clear the search.</td></tr>`}</tbody>
    </table>
    <p class="src">Sources: ${SOURCE_NOTES.gso2024}; ${SOURCE_NOTES.gsoYearbook}; ${SOURCE_NOTES.gsoTrade}. Values as published; see Sources &amp; method for the full list.</p>
  </section>`;
}

export function viewAbout() {
  return `
  <div class="pagehead">
    <p class="eyebrow">Sources &amp; method</p>
    <h1>Where every number comes from</h1>
    <p class="lede">A statistics site is only as good as its sources. This page names them all,
    explains the choices made, and shows what the site does not claim.</p>
  </div>
  <section class="card">
    <h2>Publications used</h2>
    <table>
      <thead><tr><th>Publication</th><th>Used for</th></tr></thead>
      <tbody>
        <tr><td><strong>${SOURCE_NOTES.gso2024}</strong></td><td>GDP, growth, CPI, exports, imports, FDI, poverty</td></tr>
        <tr><td><strong>${SOURCE_NOTES.gsoYearbook}</strong></td><td>Regions, provinces, literacy, sector shares</td></tr>
        <tr><td><strong>${SOURCE_NOTES.gsoPopulation}</strong></td><td>Population totals, age structure, urban share, life expectancy</td></tr>
        <tr><td><strong>${SOURCE_NOTES.gsoTrade}</strong></td><td>Import and export values by year</td></tr>
        <tr><td><strong>${SOURCE_NOTES.gsoFdi}</strong></td><td>Registered and disbursed foreign investment</td></tr>
        <tr><td><strong>${SOURCE_NOTES.gsoLabour}</strong></td><td>Labour force, participation and unemployment</td></tr>
      </tbody>
    </table>
  </section>
  <section class="grid two">
    <div class="card">
      <h2>How figures were chosen</h2>
      <ul class="checks">
        <li>Latest published release wins: where GSO revised a series, the revised value is shown.</li>
        <li>Each figure carries its year next to it — a number without a year is not quoted.</li>
        <li>Regional populations are 2023 yearbook estimates; national totals are 2024 estimates, so the two totals differ slightly and the page says so.</li>
        <li>The 2023 jump in the urban share is a reclassification of urban boundaries, not a migration spike — the chart notes it.</li>
        <li>Money figures are in US dollars at current prices unless labelled “real growth”.</li>
      </ul>
    </div>
    <div class="card">
      <h2>What this site does not do</h2>
      <p>It does not forecast, rank provinces, or present estimates of its own. Where a figure is
      an estimate — population, the urban share, regional totals — the page calls it one.
      It is an independent reader's guide, not an official publication, and it is not affiliated
      with the General Statistics Office or any government body.</p>
      <p>All content and charts are drawn from the figures above and stored in this site's own files.
      The site makes no network requests and works offline.</p>
    </div>
  </section>
  <section class="callout">
    <p><strong>Reusing a figure?</strong> Quote the source line beside it, for example:
    “GDP $476.3bn (2024), General Statistics Office of Viet Nam, Socio-economic situation in 2024.”</p>
  </section>`;
}
