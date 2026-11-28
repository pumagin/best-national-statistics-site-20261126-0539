// Vietnam in Numbers — router and controls. Hash routes only; no network, no storage.
import { viewOverview, viewEconomy, viewPopulation, viewRegions, viewIndicators, viewAbout } from "./views.js";
import { INDICATORS } from "./data.js";

const view = document.getElementById("view");
const navLinks = [...document.querySelectorAll("[data-nav]")];

const state = {
  economyYear: 2024,
  ageMode: "people",
  region: "South East",
  ind: { q: "", group: "all", sort: "name" }
};

function route() {
  const hash = location.hash.replace(/^#\/?/, "");
  const [page] = hash.split("/");
  let html;
  let active = "overview";
  if (page === "economy") { html = viewEconomy(state.economyYear); active = "economy"; }
  else if (page === "population") { html = viewPopulation(state.ageMode); active = "population"; }
  else if (page === "regions") { html = viewRegions(state.region); active = "regions"; }
  else if (page === "indicators") { html = viewIndicators(state.ind); active = "indicators"; }
  else if (page === "about") { html = viewAbout(); active = "about"; }
  else { html = viewOverview(); active = "overview"; }
  view.innerHTML = html;
  navLinks.forEach((a) => a.classList.toggle("active", a.dataset.nav === active));
  window.scrollTo(0, 0);
}

function rerender() {
  route();
  const search = document.getElementById("indSearch");
  if (search && document.activeElement !== search) {
    // keep focus handling simple: restore focus to search after typing
    search.focus();
    search.setSelectionRange(search.value.length, search.value.length);
  }
}

function downloadCsv() {
  const head = "Indicator,Value,Unit,Year,Source,Context\n";
  const esc = (s) => `"${String(s).replace(/"/g, '""')}"`;
  const body = INDICATORS.map((i) => [i.name, i.value, i.unit, i.year, i.source, i.context].map(esc).join(",")).join("\n");
  const blob = new Blob([head + body + "\n"], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "vietnam-key-indicators.csv";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

view.addEventListener("click", (event) => {
  const el = event.target.closest("[data-action]");
  if (!el) return;
  const action = el.dataset.action;
  if (action === "region") {
    state.region = el.dataset.region;
    rerender();
  } else if (action === "age-mode") {
    state.ageMode = el.dataset.mode;
    rerender();
  } else if (action === "ind-group") {
    state.ind.group = el.dataset.group;
    rerender();
  } else if (action === "ind-csv") {
    downloadCsv();
  }
});

view.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && event.target.matches("tr[data-action='region']")) {
    state.region = event.target.dataset.region;
    rerender();
  }
});

view.addEventListener("change", (event) => {
  const el = event.target.closest("[data-action]");
  if (!el) return;
  if (el.dataset.action === "year") {
    state.economyYear = Number(el.value);
    rerender();
  } else if (el.dataset.action === "ind-sort") {
    state.ind.sort = el.value;
    rerender();
  }
});

view.addEventListener("input", (event) => {
  const el = event.target.closest("[data-action='ind-search']");
  if (!el) return;
  state.ind.q = el.value;
  // Re-render only the table area to keep typing smooth: simplest correct
  // approach is a full re-render with focus restored (see rerender()).
  rerender();
});

window.addEventListener("hashchange", route);
route();
