// Vietnam in Numbers — small SVG chart builders (no libraries, no network).
// Each builder returns an SVG string; views drop it into the page.

// Vertical bar chart. labels: string[], values: number[].
const INK = "#14201f";
const MUTED = "#6b7673";
const TEAL = "#11605a";
const TEAL_DARK = "#0c3b36";
const AMBER = "#e39a12";
const GRID = "#e3ddcb";

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function niceMax(max) {
  const pow = Math.pow(10, Math.floor(Math.log10(max)));
  const n = max / pow;
  const step = n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10;
  return step * pow;
}

function axisLabels(max, steps = 4) {
  const out = [];
  for (let i = 0; i <= steps; i++) out.push((max * i) / steps);
  return out;
}

// Vertical bar chart. labels: string[], values: number[].
export function barChart({ labels, values, unit = "", highlightLast = true, color = TEAL, height = 260, format = null }) {
  const w = 640;
  const padL = 56, padR = 14, padT = 14, padB = 34;
  const plotW = w - padL - padR;
  const plotH = height - padT - padB;
  const max = niceMax(Math.max(...values) * 1.08);
  const fmtVal = format || ((v) => (Math.abs(v) >= 100 ? Math.round(v).toLocaleString("en-US") : v.toFixed(1)));
  const n = values.length;
  const slot = plotW / n;
  const barW = Math.min(56, slot * 0.62);
  let svg = `<svg class="chart" viewBox="0 0 ${w} ${height}" role="img" aria-label="Bar chart, values ${values.map(fmtVal).join(", ")} ${esc(unit)}">`;
  for (const g of axisLabels(max)) {
    const y = padT + plotH - (g / max) * plotH;
    svg += `<line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="${GRID}" stroke-width="1"/>`;
    svg += `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="${MUTED}">${fmtVal(g)}</text>`;
  }
  values.forEach((v, i) => {
    const h = Math.max(2, (v / max) * plotH);
    const x = padL + i * slot + (slot - barW) / 2;
    const y = padT + plotH - h;
    const fill = highlightLast && i === n - 1 ? AMBER : color;
    svg += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW}" height="${h.toFixed(1)}" rx="3" fill="${fill}"/>`;
    svg += `<text x="${(x + barW / 2).toFixed(1)}" y="${(y - 6).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="${INK}">${fmtVal(v)}</text>`;
    svg += `<text x="${(x + barW / 2).toFixed(1)}" y="${height - 12}" text-anchor="middle" font-size="11.5" fill="${MUTED}">${esc(labels[i])}</text>`;
  });
  svg += "</svg>";
  return svg;
}

// Line chart with dots and value labels.
export function lineChart({ labels, values, unit = "", height = 260, format = null }) {
  const w = 640;
  const padL = 56, padR = 26, padT = 22, padB = 34;
  const plotW = w - padL - padR;
  const plotH = height - padT - padB;
  const min = Math.min(0, ...values) * 0.9;
  const max = niceMax(Math.max(...values) * 1.08);
  const fmtVal = format || ((v) => v.toFixed(1));
  const x = (i) => padL + (i / (values.length - 1)) * plotW;
  const y = (v) => padT + plotH - ((v - min) / (max - min)) * plotH;
  let svg = `<svg class="chart" viewBox="0 0 ${w} ${height}" role="img" aria-label="Line chart, values ${values.map(fmtVal).join(", ")} ${esc(unit)}">`;
  for (const g of axisLabels(max)) {
    if (g < min) continue;
    svg += `<line x1="${padL}" y1="${y(g)}" x2="${w - padR}" y2="${y(g)}" stroke="${GRID}" stroke-width="1"/>`;
    svg += `<text x="${padL - 8}" y="${y(g) + 4}" text-anchor="end" font-size="11" fill="${MUTED}">${fmtVal(g)}</text>`;
  }
  const pts = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  svg += `<polyline points="${pts}" fill="none" stroke="${TEAL}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`;
  values.forEach((v, i) => {
    const last = i === values.length - 1;
    svg += `<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="${last ? 6 : 4}" fill="${last ? AMBER : TEAL}" stroke="#fff" stroke-width="2"/>`;
    svg += `<text x="${x(i).toFixed(1)}" y="${(y(v) - 11).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="${INK}">${fmtVal(v)}</text>`;
    svg += `<text x="${x(i).toFixed(1)}" y="${height - 12}" text-anchor="middle" font-size="11.5" fill="${MUTED}">${esc(labels[i])}</text>`;
  });
  svg += "</svg>";
  return svg;
}

// Horizontal bars for shares (regions, sectors). rows: {label, value, display}
export function hbarChart(rows, { heightPerRow = 44, unit = "" } = {}) {
  const w = 640;
  const labelW = 210;
  const padR = 64;
  const padT = 8;
  const height = padT + rows.length * heightPerRow + 8;
  const max = Math.max(...rows.map((r) => r.value)) * 1.35; // headroom so the longest bar's label never clips
  let svg = `<svg class="chart" viewBox="0 0 ${w} ${height}" role="img" aria-label="Horizontal bar chart">`;
  rows.forEach((r, i) => {
    const y = padT + i * heightPerRow;
    const barW = ((w - labelW - padR) * r.value) / max;
    svg += `<text x="0" y="${y + 20}" font-size="13" font-weight="600" fill="${INK}">${esc(r.label)}</text>`;
    svg += `<rect x="${labelW}" y="${y + 6}" width="${Math.max(3, barW).toFixed(1)}" height="18" rx="3" fill="${i === 0 ? AMBER : TEAL}"/>`;
    svg += `<text x="${(labelW + Math.max(3, barW) + 8).toFixed(1)}" y="${y + 20}" font-size="13" font-weight="700" fill="${INK}">${esc(r.display || String(r.value))}${unit ? " " + esc(unit) : ""}</text>`;
  });
  svg += "</svg>";
  return svg;
}
