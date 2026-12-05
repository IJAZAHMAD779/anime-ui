// Sakuga Gradient: a real multi-stop CSS gradient builder with hex editing, stop positions, an angle dial, presets, and copy.
(() => {
function component(fx) {
const { at, esc, icon, squashy, kira, sfx, hollow } = fx;

class SakugaGradient extends fx.Base {
  static css = `
    :host { width: 100%; max-width: 348px; display: block; }
    .box { padding: 12px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); box-shadow: var(--sk-sh); display: grid; gap: 10px; }
    .top { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
    .ttl { font: italic 800 13px/1.1 "Avenir Next", "Nunito", system-ui, sans-serif; }
    .count { color: var(--sk-dim); font-size: 10px; font-weight: 800; }
    .prev { position: relative; height: 96px; border: 2.5px solid var(--sk-ink); border-radius: 11px; overflow: hidden; }
    .prev::after { content: ""; position: absolute; inset: 0; background-image: linear-gradient(45deg, color-mix(in srgb, var(--sk-card) 25%, transparent) 25%, transparent 25%, transparent 75%, color-mix(in srgb, var(--sk-card) 25%, transparent) 75%), linear-gradient(45deg, color-mix(in srgb, var(--sk-card) 25%, transparent) 25%, transparent 25%, transparent 75%, color-mix(in srgb, var(--sk-card) 25%, transparent) 75%); background-size: 14px 14px; background-position: 0 0, 7px 7px; opacity: .25; pointer-events: none; }
    .bar { display: flex; align-items: center; gap: 8px; }
    .dial { position: relative; width: 42px; height: 42px; flex: none; border-radius: 50%; border: 2px solid var(--sk-ink); background: conic-gradient(from 0deg, var(--sk-acc), var(--sk-soft), var(--sk-acc)); cursor: grab; touch-action: none; box-shadow: 2px 2px 0 var(--sk-soft); }
    .dial::after { content: ""; position: absolute; inset: 5px; border-radius: 50%; background: var(--sk-card); }
    .needle { position: absolute; left: 50%; top: 50%; width: 2px; height: 14px; margin: -14px 0 0 -1px; border-radius: 2px; background: var(--sk-ink); transform-origin: 50% 100%; transform: rotate(calc(var(--a, 135) * 1deg)); z-index: 1; }
    .needle::after { content: ""; position: absolute; left: -2.5px; top: -3px; width: 7px; height: 7px; border-radius: 50%; background: var(--sk-acc); border: 1.5px solid var(--sk-ink); }
    .ang { min-width: 78px; font: 800 11px/1 -apple-system, "Segoe UI", system-ui, sans-serif; color: var(--sk-dim); }
    .ang b { color: var(--sk-ink); font-variant-numeric: tabular-nums; }
    .rng { flex: 1; min-width: 0; accent-color: var(--sk-acc); }
    .stops { display: grid; gap: 5px; }
    .stop { display: grid; grid-template-columns: 25px minmax(0, 1fr) 50px 32px 24px; align-items: center; gap: 5px; padding: 4px; border: 1.5px solid color-mix(in srgb, var(--sk-soft) 65%, transparent); border-radius: 7px; background: var(--sk-surf); }
    .sw { width: 25px; height: 25px; padding: 0; border: 2px solid var(--sk-ink); border-radius: 6px; background: none; cursor: pointer; overflow: hidden; }
    .sw::-webkit-color-swatch-wrapper { padding: 0; } .sw::-webkit-color-swatch { border: 0; border-radius: 3px; }
    .hex { width: 100%; min-width: 0; padding: 4px 5px; border: 1.5px solid var(--sk-btn-line); border-radius: 5px; background: var(--sk-card); color: var(--sk-ink); font: 700 10px/1 ui-monospace, "SFMono-Regular", Menlo, monospace; text-transform: uppercase; }
    .hex:focus-visible, .pos:focus-visible, .rng:focus-visible, .sw:focus-visible { outline: 2px solid var(--sk-acc); outline-offset: 1px; }
    .pos { width: 100%; min-width: 0; accent-color: var(--sk-acc); }
    .pv { color: var(--sk-dim); font: 700 9.5px/1 -apple-system, "Segoe UI", system-ui, sans-serif; text-align: right; font-variant-numeric: tabular-nums; }
    .del { width: 24px; height: 24px; border: 0; border-radius: 5px; background: transparent; color: var(--sk-dim); cursor: pointer; display: grid; place-items: center; padding: 0; }
    .del .sk-ico { width: 12px; height: 12px; }
    .del:hover { background: var(--sk-acc-soft); color: var(--sk-ink); }
    .del:disabled { opacity: .25; cursor: not-allowed; }
    .add { justify-self: start; display: inline-flex; align-items: center; gap: 4px; padding: 4px 8px; border: 1.8px dashed var(--sk-btn-line); border-radius: 6px; background: transparent; color: var(--sk-dim); font: 800 10px/1 -apple-system, "Segoe UI", system-ui, sans-serif; cursor: pointer; }
    .add:hover { color: var(--sk-ink); border-color: var(--sk-acc); }
    .add .sk-ico { width: 11px; height: 11px; }
    .presets { display: flex; gap: 5px; flex-wrap: wrap; }
    .pre { width: 40px; height: 18px; border: 1.8px solid var(--sk-ink); border-radius: 5px; cursor: pointer; padding: 0; }
    .pre:focus-visible { outline: 2px solid var(--sk-acc); outline-offset: 2px; }
    .out { display: grid; grid-template-columns: minmax(0,1fr) auto; gap: 6px; align-items: center; }
    .code { min-width: 0; padding: 5px 6px; border: 1.5px solid var(--sk-btn-line); border-radius: 5px; background: var(--sk-surf); color: var(--sk-dim); font: 600 9px/1.35 ui-monospace, "SFMono-Regular", Menlo, monospace; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .cp { display: inline-flex; align-items: center; gap: 4px; padding: 5px 9px; border: 2px solid var(--sk-ink); border-radius: 6px; background: var(--sk-acc); color: #fff; font: 800 10px/1 -apple-system, "Segoe UI", system-ui, sans-serif; cursor: pointer; will-change: transform; }
    .cp .sk-ico { width: 11px; height: 11px; }
    .cp:focus-visible { outline: 2.5px solid var(--sk-acc); outline-offset: 2px; }
    @media (max-width: 370px) { .stop { grid-template-columns: 24px minmax(0,1fr) 44px 28px 22px; gap: 4px; } .prev { height: 82px; } }`;

  render() {
    this.presets = [
      { name: 'Sunset', stops: [{ color: '#ff5512', pos: 0 }, { color: '#ffaa89', pos: 55 }, { color: '#fff4e6', pos: 100 }], angle: 135 },
      { name: 'Mint', stops: [{ color: '#0f9d8a', pos: 0 }, { color: '#7ee0c9', pos: 60 }, { color: '#f2fffb', pos: 100 }], angle: 45 },
      { name: 'Ink', stops: [{ color: '#111418', pos: 0 }, { color: '#6b7280', pos: 52 }, { color: '#e5e7eb', pos: 100 }], angle: 160 },
      { name: 'Cobalt', stops: [{ color: '#2b59ff', pos: 0 }, { color: '#76a2ff', pos: 58 }, { color: '#e8efff', pos: 100 }], angle: 120 },
    ];
    this.stops = this.presets[0].stops.map((s) => ({ ...s }));
    this.ang = 135;
    return `<div class="box">
      <div class="top"><span class="ttl">Gradient builder</span><span class="count">CSS · <span class="n">3</span> stops</span></div>
      <div class="prev" aria-hidden="true"></div>
      <div class="bar">
        <div class="dial" role="slider" tabindex="0" aria-label="Gradient angle" aria-valuemin="0" aria-valuemax="360" aria-valuenow="135"><span class="needle"></span></div>
        <span class="ang"><b>135°</b><br>angle</span>
        <input class="rng" type="range" min="0" max="360" value="135" aria-label="Gradient angle">
      </div>
      <div class="stops"></div>
      <button class="add" type="button">${icon('plus', 11)} Add stop</button>
      <div class="presets">${this.presets.map((p, i) => `<button class="pre" type="button" data-i="${i}" style="background:linear-gradient(${p.angle}deg,${p.stops.map((s) => `${s.color} ${s.pos}%`).join(',')})" aria-label="${p.name} preset" title="${p.name}"></button>`).join('')}</div>
      <div class="out"><code class="code"></code><button class="cp" type="button">${icon('copy', 11)} Copy</button></div>
    </div>`;
  }

  setup() {
    this.prev = this.$('.prev'); this.angEl = this.$('.ang b'); this.rng = this.$('.rng'); this.dial = this.$('.dial');
    this.stopsEl = this.$('.stops'); this.nEl = this.$('.n'); this.code = this.$('.code'); this.cp = this.$('.cp');
    this.sq = squashy(this.cp, { low: 0.78, wide: 0.24 });
    this.renderStops(); this.sync();

    this.rng.addEventListener('input', () => { this.ang = Number(this.rng.value); this.sync(); });
    const setFromPointer = (e) => {
      const r = this.dial.getBoundingClientRect();
      const a = Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180 / Math.PI + 90;
      this.ang = Math.round((a + 360) % 360);
      this.rng.value = String(this.ang); this.sync();
    };
    this.dial.addEventListener('pointerdown', (e) => { this.dial.setPointerCapture(e.pointerId); setFromPointer(e); });
    this.dial.addEventListener('pointermove', (e) => { if (this.dial.hasPointerCapture?.(e.pointerId)) setFromPointer(e); });
    this.dial.addEventListener('keydown', (e) => {
      const step = e.shiftKey ? 15 : 5;
      if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(e.key)) return;
      e.preventDefault();
      if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') this.ang = (this.ang - step + 360) % 360;
      else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') this.ang = (this.ang + step) % 360;
      else this.ang = e.key === 'Home' ? 0 : 180;
      this.rng.value = String(this.ang); this.sync();
    });

    this.$('.add').addEventListener('click', () => {
      const sorted = [...this.stops].sort((a, b) => a.pos - b.pos);
      let gap = { size: -1, a: sorted[0], b: sorted[1] };
      for (let i = 0; i < sorted.length - 1; i++) {
        const size = sorted[i + 1].pos - sorted[i].pos;
        if (size > gap.size) gap = { size, a: sorted[i], b: sorted[i + 1] };
      }
      // Drop the new stop in the widest gap with a blended colour, so it is visibly a new stop.
      this.stops.push({ color: this.mix(gap.a.color, gap.b.color, .5), pos: Math.round((gap.a.pos + gap.b.pos) / 2) });
      this.renderStops(); this.sync();
    });

    this.$$('.pre').forEach((b) => b.addEventListener('click', () => {
      const p = this.presets[Number(b.dataset.i)];
      this.stops = p.stops.map((s) => ({ ...s })); this.ang = p.angle;
      this.rng.value = String(this.ang);
      this.renderStops(); this.sync();
      const c = at(b); sfx('kachi', c.x, c.y - 22, { size: 54, rot: -0.06, life: 0.45, ...hollow() });
    }));

    this.cp.addEventListener('click', async () => {
      const css = this.css();
      try { await navigator.clipboard.writeText(css); this.cp.lastChild.textContent = ' Copied'; setTimeout(() => { this.cp.lastChild.textContent = ' Copy'; }, 1200); } catch {}
      const c = at(this.cp);
      kira(c.x + 12, c.y - 10, { r: 10, life: 0.65 });
      sfx('pon', c.x, c.y - 26, { size: 60, rot: -0.06, life: 0.48, ...hollow() });
      this.emit('copy', { css });
    });
  }

  mix(a, b, t) {
    const hex = (c) => {
      const h = String(c).replace('#', '');
      const n = h.length === 3 ? h.split('').map((x) => x + x).join('') : h;
      return [parseInt(n.slice(0, 2), 16), parseInt(n.slice(2, 4), 16), parseInt(n.slice(4, 6), 16)];
    };
    const A = hex(a), B = hex(b);
    return `#${A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join('')}`;
  }

  renderStops() {
    this.stopsEl.innerHTML = this.stops.map((s, i) => `<div class="stop" data-i="${i}">
      <input class="sw" type="color" value="${s.color}" aria-label="Stop ${i + 1} color">
      <input class="hex" type="text" value="${s.color}" spellcheck="false" aria-label="Stop ${i + 1} hex">
      <input class="pos" type="range" min="0" max="100" value="${s.pos}" aria-label="Stop ${i + 1} position">
      <span class="pv">${s.pos}%</span>
      <button class="del" type="button" aria-label="Remove stop ${i + 1}"${this.stops.length <= 2 ? ' disabled' : ''}>${icon('trash', 12)}</button>
    </div>`).join('');
    this.nEl.textContent = this.stops.length;
    this.$$('.stop').forEach((row, i) => {
      const sw = row.querySelector('.sw'), hex = row.querySelector('.hex'), pos = row.querySelector('.pos'), pv = row.querySelector('.pv');
      sw.addEventListener('input', () => { this.stops[i].color = sw.value; hex.value = sw.value; this.sync(); });
      hex.addEventListener('input', () => {
        const v = hex.value.trim();
        if (/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(v)) { this.stops[i].color = v; sw.value = v.length === 4 ? `#${v[1]}${v[1]}${v[2]}${v[2]}${v[3]}${v[3]}` : v; this.sync(); }
      });
      hex.addEventListener('blur', () => { hex.value = this.stops[i].color; });
      pos.addEventListener('input', () => { this.stops[i].pos = Number(pos.value); pv.textContent = `${pos.value}%`; this.sync(); });
      row.querySelector('.del').addEventListener('click', () => {
        if (this.stops.length <= 2) return;
        this.stops.splice(i, 1); this.renderStops(); this.sync();
      });
    });
  }

  css() {
    const sorted = [...this.stops].sort((a, b) => a.pos - b.pos);
    return `linear-gradient(${this.ang}deg, ${sorted.map((s) => `${s.color} ${s.pos}%`).join(', ')})`;
  }

  sync() {
    const css = this.css();
    this.prev.style.background = css;
    this.code.textContent = css;
    this.angEl.textContent = `${this.ang}°`;
    this.dial.style.setProperty('--a', this.ang);
    this.dial.setAttribute('aria-valuenow', String(this.ang));
  }

  frame(dt) { this.sq.step(dt); }
}
fx.define('anime-gradient', SakugaGradient);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
