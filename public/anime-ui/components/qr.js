// Sakuga QR Code: a crisp, scannable QR card with copy-to-clipboard. The encoder is a
// compact byte-mode QR (versions 1–10, error correction M) adapted from the
// MIT-licensed qrcode-generator algorithm by Kazuhiko Arase.
(() => {
function component(fx) {
const { esc, at, squashy, ring, ticks, kira, sfx, hollow } = fx;

// [blockCount, totalCodewords, dataCodewords, blockCount2?, ...] — EC level M.
const RS_M = {
  1: [1, 26, 16], 2: [1, 44, 28], 3: [1, 70, 44], 4: [2, 50, 32],
  5: [2, 67, 43], 6: [4, 43, 27], 7: [4, 49, 31], 8: [2, 60, 38, 2, 61, 39],
  9: [3, 58, 36, 2, 59, 37], 10: [4, 69, 43, 1, 70, 44],
};
const ALIGN = [[], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50]];

const exp = new Array(512);
const log = new Array(256);
(() => {
  let x = 1;
  for (let i = 0; i < 255; i++) { exp[i] = x; log[x] = i; x <<= 1; if (x & 0x100) x ^= 0x11d; }
  for (let i = 255; i < 512; i++) exp[i] = exp[i - 255];
})();
const gmul = (a, b) => (!a || !b ? 0 : exp[log[a] + log[b]]);
const blocksFor = (v) => {
  const t = RS_M[v];
  const out = [];
  for (let i = 0; i < t.length; i += 3) for (let n = 0; n < t[i]; n++) out.push({ total: t[i + 1], data: t[i + 2] });
  return out;
};

const bitLen = (n) => { let bits = 0; while (n) { bits++; n >>>= 1; } return bits; };
function bchInfo(data) {
  const G15 = 0x537;
  let d = data << 10;
  while (bitLen(d) - bitLen(G15) >= 0) d ^= G15 << (bitLen(d) - bitLen(G15));
  return ((data << 10) | d) ^ 0x5412;
}
function bchVersion(v) {
  const G18 = 0x1f25;
  let d = v << 12;
  while (bitLen(d) - bitLen(G18) >= 0) d ^= G18 << (bitLen(d) - bitLen(G18));
  return (v << 12) | d;
}
function utf8(s) {
  if (typeof TextEncoder !== 'undefined') return Array.from(new TextEncoder().encode(s));
  return Array.from(unescape(encodeURIComponent(s))).map((c) => c.charCodeAt(0));
}
function rsRemainder(data, ecLen) {
  let gen = [1];
  for (let i = 0; i < ecLen; i++) {
    const next = new Array(gen.length + 1).fill(0);
    for (let j = 0; j < gen.length; j++) {
      next[j] ^= gen[j];
      next[j + 1] ^= gmul(gen[j], exp[i]);
    }
    gen = next;
  }
  const res = data.concat(new Array(ecLen).fill(0));
  for (let i = 0; i < data.length; i++) {
    const coef = res[i];
    if (!coef) continue;
    for (let j = 0; j < gen.length; j++) res[i + j] ^= gmul(gen[j], coef);
  }
  return res.slice(data.length);
}
function makeQR(text) {
  const data = utf8(text);
  let version = 0;
  for (let v = 1; v <= 10; v++) {
    const cap = blocksFor(v).reduce((n, b) => n + b.data, 0);
    const bits = 4 + (v < 10 ? 8 : 16) + data.length * 8;
    if (bits <= cap * 8) { version = v; break; }
  }
  if (!version) return { ok: false, error: 'Too much data for this QR code (max 214 bytes).' };
  const blocks = blocksFor(version);
  const totalData = blocks.reduce((n, b) => n + b.data, 0);

  // Bit stream
  const bits = [];
  const put = (num, len) => { for (let i = len - 1; i >= 0; i--) bits.push((num >>> i) & 1); };
  put(4, 4);
  put(data.length, version < 10 ? 8 : 16);
  data.forEach((b) => put(b, 8));
  if (bits.length + 4 <= totalData * 8) put(0, 4);
  while (bits.length % 8) bits.push(0);
  for (let pad = 0; bits.length < totalData * 8; pad++) put(pad % 2 ? 0x11 : 0xec, 8);
  const codewords = [];
  for (let i = 0; i < bits.length; i += 8) {
    let b = 0;
    for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j];
    codewords.push(b);
  }

  // Split into RS blocks, calculate EC, then interleave.
  let offset = 0;
  const dc = [], ec = [];
  let maxDc = 0, maxEc = 0;
  blocks.forEach((block) => {
    const chunk = codewords.slice(offset, offset + block.data);
    offset += block.data;
    const rem = rsRemainder(chunk, block.total - block.data);
    dc.push(chunk); ec.push(rem);
    maxDc = Math.max(maxDc, chunk.length); maxEc = Math.max(maxEc, rem.length);
  });
  const out = [];
  for (let i = 0; i < maxDc; i++) dc.forEach((b) => { if (i < b.length) out.push(b[i]); });
  for (let i = 0; i < maxEc; i++) ec.forEach((b) => { if (i < b.length) out.push(b[i]); });

  // Matrix scaffolding
  const size = version * 4 + 17;
  const m = Array.from({ length: size }, () => new Array(size).fill(null));
  const set = (r, c, v) => { if (r >= 0 && c >= 0 && r < size && c < size) m[r][c] = v; };
  const finder = (row, col) => {
    for (let r = -1; r <= 7; r++) for (let c = -1; c <= 7; c++) {
      if (row + r < 0 || col + c < 0 || row + r >= size || col + c >= size) continue;
      set(row + r, col + c, (r >= 0 && r <= 6 && (c === 0 || c === 6)) || (c >= 0 && c <= 6 && (r === 0 || r === 6)) || (r >= 2 && r <= 4 && c >= 2 && c <= 4));
    }
  };
  finder(0, 0); finder(size - 7, 0); finder(0, size - 7);
  const pos = ALIGN[version - 1];
  for (let i = 0; i < pos.length; i++) for (let j = 0; j < pos.length; j++) {
    const row = pos[i], col = pos[j];
    if (m[row][col] !== null) continue;
    for (let r = -2; r <= 2; r++) for (let c = -2; c <= 2; c++) set(row + r, col + c, Math.abs(r) === 2 || Math.abs(c) === 2 || (r === 0 && c === 0));
  }
  for (let i = 8; i < size - 8; i++) {
    if (m[i][6] === null) m[i][6] = i % 2 === 0;
    if (m[6][i] === null) m[6][i] = i % 2 === 0;
  }
  // Reserve format/version cells so data placement skips them.
  for (let i = 0; i < 15; i++) {
    if (i < 6) set(i, 8, false); else if (i < 8) set(i + 1, 8, false); else set(size - 15 + i, 8, false);
    if (i < 8) set(8, size - i - 1, false); else if (i === 8) set(8, 7, false); else set(8, 14 - i, false);
  }
  set(size - 8, 8, true);
  if (version >= 7) {
    for (let i = 0; i < 18; i++) {
      set(Math.floor(i / 3), size - 11 + i % 3, false);
      set(size - 11 + i % 3, Math.floor(i / 3), false);
    }
  }

  // Place the interleaved codewords, mask 000.
  let inc = -1, row = size - 1, bit = 7, byte = 0;
  for (let col = size - 1; col > 0; col -= 2) {
    if (col === 6) col--;
    for (;;) {
      for (let c = 0; c < 2; c++) {
        if (m[row][col - c] === null) {
          let dark = byte < out.length ? ((out[byte] >>> bit) & 1) === 1 : false;
          if ((row + col - c) % 2 === 0) dark = !dark;
          m[row][col - c] = dark;
          if (--bit < 0) { byte++; bit = 7; }
        }
      }
      row += inc;
      if (row < 0 || row >= size) { row -= inc; inc = -inc; break; }
    }
  }

  // Format information (EC M = 00, mask 000).
  const info = bchInfo(0);
  for (let i = 0; i < 15; i++) {
    const b = ((info >>> i) & 1) === 1;
    if (i < 6) set(i, 8, b); else if (i < 8) set(i + 1, 8, b); else set(size - 15 + i, 8, b);
    if (i < 8) set(8, size - i - 1, b); else if (i === 8) set(8, 7, b); else set(8, 14 - i, b);
  }
  if (version >= 7) {
    const vBits = bchVersion(version);
    for (let i = 0; i < 18; i++) {
      const b = ((vBits >>> i) & 1) === 1;
      m[Math.floor(i / 3)][size - 11 + i % 3] = b;
      m[size - 11 + i % 3][Math.floor(i / 3)] = b;
    }
  }
  return { ok: true, version, size, modules: m };
}

class SakugaQR extends fx.Base {
  static css = `
    :host { display: inline-block; width: 100%; max-width: 380px; vertical-align: middle; }
    .card { display: flex; align-items: center; gap: 15px; padding: 14px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); box-shadow: var(--sk-sh); }
    .qrwrap { position: relative; flex: none; width: clamp(132px, 46%, 160px); aspect-ratio: 1; }
    .qrwrap::before { content: ""; position: absolute; inset: -5px; border: 1.5px dashed var(--sk-acc); border-radius: 15px; opacity: .55; z-index: 0; }
    .tile { position: relative; z-index: 1; display: block; width: 100%; height: 100%; padding: 8px; border: 2px solid var(--sk-ink); border-radius: 11px; background: #fff; box-shadow: 3px 4px 0 var(--sk-acc-soft); overflow: hidden; }
    .tile svg { display: block; width: 100%; height: 100%; shape-rendering: crispEdges; }
    .tile::after { content: ""; position: absolute; left: 0; right: 0; top: -20%; height: 18%; background: linear-gradient(180deg, transparent, rgba(255,85,18,.22), transparent); opacity: 0; pointer-events: none; }
    .qrwrap:hover .tile::after { opacity: 1; animation: scan 1.7s ease-in-out infinite; }
    @keyframes scan { from { top: -20%; } to { top: 102%; } }
    .info { min-width: 0; flex: 1; }
    .kicker { display: flex; align-items: center; gap: 5px; color: var(--sk-dim); font: 750 8px/1 -apple-system, "Segoe UI", system-ui, sans-serif; letter-spacing: .13em; text-transform: uppercase; }
    .kicker i { width: 5px; height: 5px; border-radius: 50%; background: var(--sk-acc); }
    .title { margin: 5px 0 4px; color: var(--sk-ink); font: 800 18px/1.1 "Avenir Next", "Nunito", system-ui, sans-serif; letter-spacing: -.02em; }
    .value { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; margin-bottom: 10px; color: var(--sk-dim); font: 10px/1.45 ui-monospace, "SF Mono", monospace; overflow-wrap: anywhere; }
    .copy { display: inline-flex; align-items: center; gap: 5px; min-height: 29px; padding: 6px 9px; border: 1.8px solid var(--sk-btn-line); border-radius: 8px; background: var(--sk-surf, #f4f6fa); color: var(--sk-ink); font: 750 9.5px/1 -apple-system, "Segoe UI", system-ui, sans-serif; cursor: pointer; will-change: transform; }
    .copy:hover { border-color: var(--sk-ink); background: var(--sk-acc-soft); }
    .copy:focus-visible { outline: 2.5px solid var(--sk-acc); outline-offset: 2px; }
    .copy svg { width: 12px; height: 12px; }
    .meta { margin-left: 7px; color: var(--sk-dim); font: 650 8px/1 -apple-system, "Segoe UI", system-ui, sans-serif; letter-spacing: .04em; }
    .err { padding: 18px; color: #b42318; font-size: 12px; line-height: 1.5; }
    @media (max-width: 360px) { .card { flex-direction: column; text-align: center; } .qrwrap { width: 148px; } .kicker { justify-content: center; } .value { margin-inline: auto; } }
    @media (prefers-reduced-motion: reduce) { .qrwrap:hover .tile::after { animation: none; opacity: 0; } }
  `;

  render() {
    this.value = this.getAttribute('value') || 'https://anime-ui.dev';
    this.qr = makeQR(this.value);
    const label = this.getAttribute('label') || 'Scan to open';
    if (!this.qr.ok) return `<div class="card" part="card"><div class="err">${esc(this.qr.error)}</div></div>`;
    let d = '';
    for (let r = 0; r < this.qr.size; r++) for (let c = 0; c < this.qr.size; c++) if (this.qr.modules[r][c]) d += `M${c + 4} ${r + 4}h1v1h-1z`;
    const n = this.qr.size + 8;
    return `<div class="card" part="card">
      <div class="qrwrap"><div class="tile" part="code"><svg viewBox="0 0 ${n} ${n}" role="img" aria-label="QR code for ${esc(this.value)}"><rect width="${n}" height="${n}" fill="#fff"/><path d="${d}" fill="#171223"/></svg></div></div>
      <div class="info"><div class="kicker"><i></i>${esc(label)}</div><h3 class="title">${esc(this.getAttribute('title') || 'Open the demo')}</h3><p class="value" title="${esc(this.value)}">${esc(this.value)}</p><div><button class="copy" type="button">${fx.icon('copy', 12)}<span>Copy link</span></button><span class="meta">M · v${this.qr.version}</span></div></div>
    </div>`;
  }

  setup() {
    this.copyBtn = this.$('.copy');
    if (!this.copyBtn) return;
    this.sq = squashy(this.copyBtn, { low: 0.85, wide: 0.18 });
    this.copyBtn.addEventListener('click', async () => {
      const copy = async () => {
        try {
          await navigator.clipboard.writeText(this.value);
          return true;
        } catch (err) {
          const ta = document.createElement('textarea');
          ta.value = this.value; ta.style.position = 'fixed'; ta.style.opacity = '0';
          this.appendChild(ta); ta.select();
          const ok = document.execCommand('copy');
          ta.remove();
          return ok;
        }
      };
      await copy();
      this.sq.pop.x = 1.1;
      const c = at(this.copyBtn);
      ring(c.x, c.y, { rx: c.w / 2 + 3, ry: c.h / 2 + 3, life: 0.35, w: 2 });
      ticks(c.x + c.w / 2 - 7, c.y - c.h / 2, { n: 2, r: 3, len: 6, dir: -0.8, fan: 0.5, life: 0.26 });
      kira(c.x - c.w / 2 + 5, c.y - 5, { r: 7, life: 0.45 });
      sfx('pon', c.x, c.y - c.h / 2 - 10, { size: 50, rot: -0.08, life: 0.4, ...hollow() });
      const span = this.copyBtn.querySelector('span');
      span.textContent = 'Copied!';
      clearTimeout(this._copyTimer);
      this._copyTimer = setTimeout(() => { span.textContent = 'Copy link'; }, 1400);
      this.emit('copy', { value: this.value });
    });
  }

  frame(dt) { this.sq?.step(dt); }
}
fx.define('anime-qr', SakugaQR);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
