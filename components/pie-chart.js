// Sakuga Pie/Donut Chart: a spring-animated ring with a hoverable legend,
// live percentages, and a centre readout. Segments can be set with `values`.
(() => {
function component(fx) {
const { esc, clamp, at, Spring, kira, sfx, hollow } = fx;

const COLORS = ['var(--sk-acc)', '#7c6cf0', '#2bb3a3', '#f07da8', '#e2b13c', '#6b8cff'];
const DEFAULT_LABELS = ['Action', 'Drama', 'Slice of life', 'Fantasy'];
const DEFAULT_VALUES = [38, 27, 21, 14];
const C = 2 * Math.PI * 58;

class SakugaPieChart extends fx.Base {
  static css = `
    :host { display: inline-block; width: 100%; max-width: 400px; vertical-align: middle; container-type: inline-size; }
    .card { padding: 14px 16px 15px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); box-shadow: var(--sk-sh); }
    .hd { display: flex; align-items: baseline; gap: 8px; margin-bottom: 4px; }
    .hd h3 { margin: 0; color: var(--sk-ink); font: 800 14px/1.2 "Avenir Next", "Nunito", system-ui, sans-serif; letter-spacing: -.01em; }
    .hd span { margin-left: auto; color: var(--sk-dim); font: 650 8.5px/1 -apple-system, "Segoe UI", system-ui, sans-serif; letter-spacing: .08em; text-transform: uppercase; }
    .body { display: flex; align-items: center; gap: 14px; }
    .chart { position: relative; flex: none; width: clamp(126px, 43%, 156px); aspect-ratio: 1; }
    svg { display: block; width: 100%; height: 100%; overflow: visible; }
    .orbit { fill: none; stroke: var(--sk-btn-line); stroke-width: 1; stroke-dasharray: 2 6; opacity: .7; }
    .seg { fill: none; stroke-width: 22; cursor: pointer; transition: stroke-width .18s ease, filter .18s ease, opacity .18s ease; }
    .seg:hover, .seg.hot { stroke-width: 27; filter: drop-shadow(0 3px 5px rgba(15,10,40,.2)); }
    .seg:focus-visible { outline: none; stroke-width: 27; filter: drop-shadow(0 0 3px var(--sk-acc)); }
    .hole { fill: var(--sk-card); pointer-events: none; }
    .center { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; pointer-events: none; padding: 28px; }
    .total { color: var(--sk-ink); font: italic 900 27px/.9 "Avenir Next", "Nunito", system-ui, sans-serif; letter-spacing: -.04em; }
    .cap { max-width: 80px; margin-top: 4px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--sk-dim); font: 700 8.5px/1.2 -apple-system, "Segoe UI", system-ui, sans-serif; letter-spacing: .08em; text-transform: uppercase; }
    .legend { display: grid; gap: 3px; flex: 1; min-width: 0; }
    .row { display: flex; align-items: center; gap: 7px; min-width: 0; min-height: 24px; padding: 2px 4px; border: 1.5px solid transparent; border-radius: 7px; background: none; color: var(--sk-ink); text-align: left; cursor: pointer; }
    .row:hover, .row.hot { border-color: var(--sk-btn-line); background: var(--sk-surf, #f4f6fa); }
    .row:focus-visible { outline: 2px solid var(--sk-acc); outline-offset: 1px; }
    .swatch { width: 8px; height: 8px; flex: none; border: 1px solid var(--sk-ink); border-radius: 2px; background: var(--c); transform: rotate(45deg); }
    .lab { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 10.5px; font-weight: 650; }
    .pct { margin-left: auto; flex: none; color: var(--sk-dim); font: 750 9.5px/1 ui-monospace, "SF Mono", monospace; }
    .foot { display: flex; align-items: center; gap: 5px; margin-top: 3px; color: var(--sk-dim); font-size: 8.5px; }
    .foot i { width: 4px; height: 4px; border-radius: 50%; background: var(--sk-acc); }
    @container (max-width: 280px) {
      .body { flex-direction: column; align-items: stretch; gap: 8px; }
      .chart { width: 142px; max-width: 100%; align-self: center; }
      .legend { width: 100%; grid-template-columns: 1fr; gap: 2px; }
      .row { min-height: 22px; gap: 6px; padding: 2px 4px; }
      .lab { font-size: 10.5px; }
    }
    @media (prefers-reduced-motion: reduce) { .seg, .row { transition: none; } }
  `;

  render() {
    const values = this.data();
    const total = values.reduce((a, b) => a + b, 0) || 1;
    const chartLabel = values.map((v, i) => `${this.label(i)} ${Math.round(v / total * 100)}%`).join(', ');
    const rows = values.map((v, i) => `<button class="row" part="legend" type="button" data-i="${i}" style="--c:${COLORS[i % COLORS.length]}"><span class="swatch" aria-hidden="true"></span><span class="lab">${esc(this.label(i))}</span><span class="pct">${Math.round(v / total * 100)}%</span></button>`).join('');
    const segs = values.map((v, i) => `<circle class="seg" part="segment" data-i="${i}" cx="80" cy="80" r="58" stroke="${COLORS[i % COLORS.length]}" stroke-dasharray="0 ${C.toFixed(1)}" stroke-dashoffset="0" tabindex="0" role="button" aria-label="${esc(this.label(i))}: ${Math.round(v / total * 100)} percent"><title>${esc(this.label(i))}: ${Math.round(v / total * 100)}%</title></circle>`).join('');
    return `<div class="card" part="card">
      <div class="hd"><h3>${esc(this.getAttribute('title') || 'Watch mix')}</h3><span>${esc(this.getAttribute('meta') || 'This season')}</span></div>
      <div class="body">
        <div class="chart">
          <svg viewBox="0 0 160 160" role="group" aria-label="Distribution: ${esc(chartLabel)}"><circle class="orbit" cx="80" cy="80" r="73"/><g transform="rotate(-90 80 80)"><circle class="hole" cx="80" cy="80" r="46"/>${segs}</g><circle cx="80" cy="13" r="2.2" fill="var(--sk-acc)"/><path d="m138 18 1.2 3.4 3.4 1.2-3.4 1.2-1.2 3.4-1.2-3.4-3.4-1.2 3.4-1.2Z" fill="var(--sk-ink)" opacity=".55"/></svg>
          <div class="center" aria-live="polite"><span class="total">${esc(this.getAttribute('total') || '128')}</span><span class="cap">${esc(this.getAttribute('caption') || 'tracks')}</span></div>
        </div>
        <div class="legend">${rows}</div>
      </div>
      <div class="foot"><i></i>Hover a slice to inspect</div>
    </div>`;
  }

  data() {
    const raw = (this.getAttribute('values') || '').split(',').map((v) => Math.max(0, +v.trim() || 0)).filter((v) => v > 0).slice(0, 6);
    return raw.length ? raw : DEFAULT_VALUES.slice();
  }

  label(i) {
    const labels = (this.getAttribute('labels') || '').split(',').map((s) => s.trim()).filter(Boolean);
    return labels[i] || DEFAULT_LABELS[i] || `Series ${i + 1}`;
  }

  setup() {
    this.values = this.data();
    this.total = this.values.reduce((a, b) => a + b, 0) || 1;
    this.chart = this.$('.chart');
    this.totalEl = this.$('.total');
    this.capEl = this.$('.cap');
    this.defaultTotal = this.totalEl.textContent;
    this.defaultCap = this.capEl.textContent;
    this.segs = this.$$('.seg');
    this.rows = this.$$('.row');
    this.springs = this.values.map((v, i) => {
      const s = new Spring(0, 520 + i * 24, 44);
      s.delay = i * 0.04;
      s.to = v / this.total;
      return s;
    });
    this.elapsed = 0;
    this.segs.forEach((seg, i) => {
      seg.addEventListener('mouseenter', () => this.hot(i));
      seg.addEventListener('focus', () => this.hot(i));
      seg.addEventListener('mouseleave', () => this.cold());
      seg.addEventListener('blur', () => this.cold());
      seg.addEventListener('click', () => this.pick(i));
      seg.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this.pick(i); } });
    });
    this.rows.forEach((row, i) => {
      row.addEventListener('mouseenter', () => this.hot(i));
      row.addEventListener('focus', () => this.hot(i));
      row.addEventListener('mouseleave', () => this.cold());
      row.addEventListener('blur', () => this.cold());
      row.addEventListener('click', () => this.pick(i));
    });
  }

  hot(i) {
    this.segs.forEach((s, j) => s.classList.toggle('hot', i === j));
    this.rows.forEach((r, j) => r.classList.toggle('hot', i === j));
    this.totalEl.textContent = `${Math.round(this.values[i] / this.total * 100)}%`;
    this.capEl.textContent = this.label(i);
  }

  cold() {
    this.segs.forEach((s) => s.classList.remove('hot'));
    this.rows.forEach((r) => r.classList.remove('hot'));
    this.totalEl.textContent = this.defaultTotal;
    this.capEl.textContent = this.defaultCap;
  }

  pick(i) {
    const c = at(this.chart);
    kira(c.x + c.w / 2 - 8, c.y - c.h / 2 + 8, { r: 10, life: 0.55 });
    sfx('pon', c.x, c.y - c.h / 2 - 10, { size: 54, rot: -0.08, life: 0.42, ...hollow() });
    this.springs.forEach((s, j) => { if (i === j) { s.x = Math.max(0.1, s.x - 0.18); } });
    this.emit('select', { index: i, label: this.label(i), value: this.values[i], percent: Math.round(this.values[i] / this.total * 100) });
  }

  frame(dt) {
    this.elapsed += dt;
    const prefix = [];
    let sum = 0;
    this.values.forEach((v) => { prefix.push(sum / this.total); sum += v; });
    this.springs.forEach((s, i) => {
      if (this.elapsed < s.delay) return;
      const frac = clamp(s.step(dt), 0, 1);
      const gap = Math.min(2.5, frac * C * 0.18);
      const len = Math.max(0, frac * C - gap);
      this.segs[i]?.setAttribute('stroke-dasharray', `${len.toFixed(1)} ${(C - len).toFixed(1)}`);
      this.segs[i]?.setAttribute('stroke-dashoffset', `${(-prefix[i] * C).toFixed(1)}`);
    });
  }
}
fx.define('anime-pie-chart', SakugaPieChart);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
