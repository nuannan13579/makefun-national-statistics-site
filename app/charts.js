// Small SVG chart builders. Each function takes plain data and returns an
// SVG string, so every chart on the site is drawn by the site's own code
// with no library and no network request.

const NS = 'http://www.w3.org/2000/svg';

function niceTicks(min, max, count) {
  const span = max - min || 1;
  const step = span / count;
  const mag = 10 ** Math.floor(Math.log10(step));
  const norm = step / mag;
  const nice = norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10;
  const size = nice * mag;
  const start = Math.ceil(min / size) * size;
  const ticks = [];
  for (let v = start; v <= max + size * 0.001; v += size) ticks.push(v);
  return ticks;
}

function fmt(v) {
  return Number.isInteger(v) ? String(v) : v.toFixed(1);
}

function axes(width, height, pad, ticks, min, max, labels) {
  const y = (v) => pad.top + (height - pad.top - pad.bottom) * (1 - (v - min) / (max - min));
  let s = '';
  for (const t of ticks) {
    const yy = y(t);
    s += `<line x1="${pad.left}" y1="${yy}" x2="${width - pad.right}" y2="${yy}" class="grid"/>`;
    s += `<text x="${pad.left - 8}" y="${yy + 4}" class="tick" text-anchor="end">${fmt(t)}</text>`;
  }
  labels.forEach((lab, i) => {
    const x = pad.left + (i * (width - pad.left - pad.right)) / (labels.length - 1 || 1);
    s += `<text x="${x}" y="${height - 8}" class="tick" text-anchor="middle">${lab}</text>`;
  });
  return { svg: s, y };
}

// A line chart with points and a value label on the last point.
export function lineChart({ labels, values, color = '#0f766e', height = 260, decimals = 1 }) {
  const width = 640;
  const pad = { top: 24, right: 16, bottom: 30, left: 56 };
  const min = Math.min(...values);
  const max = Math.max(...values);
  const lo = min - (max - min) * 0.15 - 0.001;
  const hi = max + (max - min) * 0.15 + 0.001;
  const ticks = niceTicks(lo, hi, 4);
  const { svg: grid, y } = axes(width, height, pad, ticks, lo, hi, labels);
  const x = (i) => pad.left + (i * (width - pad.left - pad.right)) / (values.length - 1);
  const pts = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const area = `${pad.left},${y(lo)} ${pts} ${x(values.length - 1).toFixed(1)},${y(lo)}`;
  const dots = values
    .map((v, i) => `<circle cx="${x(i)}" cy="${y(v)}" r="3.5" fill="${color}"><title>${labels[i]}: ${v.toFixed(decimals)}</title></circle>`)
    .join('');
  const last = values[values.length - 1];
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Line chart, latest value ${last.toFixed(decimals)}" xmlns="${NS}">
  ${grid}
  <polygon points="${area}" fill="${color}" opacity="0.08"/>
  <polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
  ${dots}
  <text x="${x(values.length - 1) - 4}" y="${y(last) - 10}" class="chart-label" text-anchor="end">${last.toFixed(decimals)}</text>
</svg>`;
}

// A vertical bar chart, one bar per label.
export function barChart({ labels, values, color = '#1d4ed8', height = 260, decimals = 1 }) {
  const width = 640;
  const pad = { top: 24, right: 16, bottom: 30, left: 56 };
  const max = Math.max(...values, 0);
  const min = Math.min(...values, 0);
  const ticks = niceTicks(min, max, 4);
  const { svg: grid, y } = axes(width, height, pad, ticks, min, max, labels);
  const slot = (width - pad.left - pad.right) / values.length;
  const bars = values
    .map((v, i) => {
      const bx = pad.left + i * slot + slot * 0.18;
      const bw = slot * 0.64;
      const top = y(Math.max(v, 0));
      const bottom = y(Math.min(v, 0));
      return `<rect x="${bx.toFixed(1)}" y="${top.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(bottom - top, 1).toFixed(1)}" rx="3" fill="${v < 0 ? '#b91c1c' : color}"><title>${labels[i]}: ${v.toFixed(decimals)}</title></rect>`;
    })
    .join('');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Bar chart" xmlns="${NS}">
  ${grid}
  ${bars}
</svg>`;
}

// Two series side by side, for example exports next to imports.
export function groupedBars({ labels, series, colors = ['#0f766e', '#b45309'], height = 260, decimals = 1 }) {
  const width = 640;
  const pad = { top: 24, right: 16, bottom: 30, left: 56 };
  const all = series.flatMap((s) => s.values);
  const max = Math.max(...all, 0);
  const ticks = niceTicks(0, max, 4);
  const { svg: grid, y } = axes(width, height, pad, ticks, 0, max, labels);
  const slot = (width - pad.left - pad.right) / labels.length;
  const bw = slot / (series.length + 0.6);
  let bars = '';
  series.forEach((s, si) => {
    s.values.forEach((v, i) => {
      const bx = pad.left + i * slot + slot * 0.12 + si * bw;
      bars += `<rect x="${bx.toFixed(1)}" y="${y(v).toFixed(1)}" width="${(bw * 0.85).toFixed(1)}" height="${(y(0) - y(v)).toFixed(1)}" rx="3" fill="${colors[si]}"><title>${s.label}, ${labels[i]}: ${v.toFixed(decimals)}</title></rect>`;
    });
  });
  const legend = series
    .map((s, si) => `<span class="legend-item"><span class="swatch" style="background:${colors[si]}"></span>${s.label}</span>`)
    .join('');
  return `<div class="chart-legend">${legend}</div>
<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Grouped bar chart" xmlns="${NS}">
  ${grid}
  ${bars}
</svg>`;
}

// A donut chart with a centre total.
export function donut({ parts, colors = ['#0f766e', '#1d4ed8', '#b45309', '#7c3aed', '#be185d'], size = 260 }) {
  const total = parts.reduce((a, p) => a + p.share, 0);
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 14;
  let angle = -Math.PI / 2;
  let slices = '';
  parts.forEach((p, i) => {
    const a0 = angle;
    angle += (p.share / total) * Math.PI * 2;
    const a1 = angle;
    const large = a1 - a0 > Math.PI ? 1 : 0;
    const x0 = cx + r * Math.cos(a0);
    const y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    slices += `<path d="M ${cx} ${cy} L ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z" fill="${colors[i % colors.length]}"><title>${p.sector}: ${p.share}%</title></path>`;
  });
  const legend = parts
    .map((p, i) => `<span class="legend-item"><span class="swatch" style="background:${colors[i % colors.length]}"></span>${p.sector} — ${p.share}%</span>`)
    .join('');
  return `<div class="donut-wrap">
<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Donut chart of shares" xmlns="${NS}">
  ${slices}
  <circle cx="${cx}" cy="${cy}" r="${r * 0.55}" fill="#ffffff"/>
  <text x="${cx}" y="${cy - 2}" class="donut-centre" text-anchor="middle">${total.toFixed(1)}%</text>
  <text x="${cx}" y="${cy + 16}" class="tick" text-anchor="middle">of value added</text>
</svg>
<div class="chart-legend stacked">${legend}</div>
</div>`;
}

// Horizontal bars for shares, used for the age structure.
export function shareBars({ parts, color = '#0f766e', height = 240 }) {
  const width = 640;
  const rows = parts
    .map((p) => {
      const w = (p.share / 30) * 100;
      return `<div class="share-row"><span class="share-label">${p.group}</span><span class="share-track"><span class="share-fill" style="width:${w.toFixed(1)}%;background:${color}"></span></span><span class="share-value">${p.share.toFixed(1)}%</span></div>`;
    })
    .join('');
  return `<div class="share-bars" style="min-height:${height}px">${rows}</div>`;
}
