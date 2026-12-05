// Sakuga Wizard: a multi-step form shell. Each direct child marked data-label is one panel; the shell adds a step
// header, Back / Continue controls, required-field checking, and a completion state. Steps stay in the light DOM,
// so their inputs keep working with forms, labels, and the rest of the library.
//
// One file, no dependencies. Load it with a script tag and put <anime-wizard> around your panels:
//
//   <anime-wizard success="Brief saved.">
//     <section data-label="Brief">...</section>
//     <section data-label="Style">...</section>
//   </anime-wizard>
//
// Read el.step and call el.next(), el.prev(), el.go(i), or el.reset(). It fires change, invalid, and complete.
(() => {
function component(fx) {
const { at, esc, icon, Spring, ticks, burst, kira, puff } = fx;

class SakugaWizard extends fx.Base {
  static fromChildren = true;
  static delegates = true;
  static observedAttributes = ['step', 'loading', 'disabled', 'next-label', 'finish-label', 'label'];
  static css = `
    :host { display: block; width: 100%; max-width: 520px; }
    .wz { position: relative; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); box-shadow: var(--sk-sh); overflow: hidden; }
    .head { display: flex; align-items: flex-start; gap: 8px; margin: 0; padding: 14px 16px 12px; list-style: none; border-bottom: 2px dashed var(--sk-soft); background: var(--sk-surf); overflow: hidden; }
    .st { flex: 1 1 0; min-width: 0; display: flex; align-items: center; gap: 8px; color: var(--sk-dim); }
    .dot .sk-ico { width: 14px; height: 14px; }
    .dot { flex: none; width: 28px; height: 28px; border: 2.3px solid var(--sk-btn-line); border-radius: 999px; background: var(--sk-card); display: grid; place-items: center; font: italic 800 12.5px/1 "Avenir Next", "Nunito", system-ui, sans-serif; color: var(--sk-dim); transition: background .2s ease, color .2s ease; }
    .st.done .dot { background: var(--sk-acc-soft); color: var(--sk-ink); }
    .st.cur .dot { background: var(--sk-pri); color: var(--sk-on-pri); box-shadow: 2.5px 3px 0 var(--sk-soft); }
    .lbl { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 11.5px; font-weight: 800; letter-spacing: .01em; }
    .st.cur .lbl, .st.done .lbl { color: var(--sk-ink); }
    .panel { padding: 18px 16px; min-height: 150px; }
    ::slotted(section), ::slotted(fieldset) { display: grid; gap: 14px; min-width: 0; margin: 0; padding: 0; border: 0; }
    ::slotted([hidden]) { display: none !important; }
    .note { margin: 0; padding: 10px 16px; border-top: 2px solid #e5484d; background: color-mix(in srgb, #e5484d 12%, var(--sk-card)); font-size: 12.5px; font-weight: 700; line-height: 1.45; }
    .note[data-tone="ok"] { border-top-color: #10b981; background: color-mix(in srgb, #10b981 14%, var(--sk-card)); }
    .note[hidden] { display: none; }
    .foot { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; padding: 12px 16px; border-top: 2px dashed var(--sk-soft); background: var(--sk-surf); }
    .meta { font-size: 11.5px; font-weight: 700; color: var(--sk-dim); }
    .acts { display: flex; gap: 8px; margin-left: auto; }
    .btn { min-height: 40px; padding: 9px 15px; border: 2.4px solid var(--sk-btn-line); border-radius: 11px; background: var(--sk-card); color: var(--sk-ink); font: 800 13px/1 -apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", system-ui, sans-serif; cursor: pointer; box-shadow: 3px 3px 0 var(--sk-soft); transition: transform .12s ease, box-shadow .12s ease; }
    .btn:hover:not(:disabled) { transform: translate(-1px, -1px); box-shadow: 4px 4px 0 var(--sk-soft); }
    .btn:active:not(:disabled) { transform: translate(2px, 2px); box-shadow: 1px 1px 0 var(--sk-soft); }
    .btn.next { border-color: var(--sk-btn-line); background: var(--sk-pri); color: var(--sk-on-pri); }
    .btn:disabled { opacity: .5; cursor: not-allowed; }
    .btn[hidden] { display: none; }
    @media (max-width: 560px) {
      :host { max-width: none; }
      .wz { border-radius: 16px; }
      .head { gap: 4px; padding: 11px 12px 10px; justify-content: space-between; }
      .st { flex: 0 0 auto; gap: 0; }
      .lbl { display: none; }
      .dot { width: 27px; height: 27px; font-size: 11.5px; }
      .panel { min-height: 0; padding: 14px 12px; }
      .foot { padding: 10px 12px; gap: 8px; }
      .meta { flex: 1 1 100%; font-size: 11px; }
      .acts { width: 100%; margin-left: 0; }
      .btn { flex: 1; min-height: 40px; padding: 9px 12px; font-size: 12.5px; }
      .note { padding: 9px 12px; font-size: 12px; }
    }
    @media (max-width: 380px) {
      .dot { width: 24px; height: 24px; font-size: 10.5px; }
      .head { padding: 10px; }
      .panel { padding: 12px 10px; }
    }
    @media (prefers-reduced-motion: reduce) { .btn { transition: none; } }`;

  get step() { return this.i || 0; }
  get steps() { return this._steps || []; }
  get done() { return !!this._done; }

  render() {
    this._steps = [...this.children].filter((el) => el.nodeType === 1 && el.hasAttribute('data-label'));
    if (!this._steps.length) this._steps = [...this.children].filter((el) => el.nodeType === 1);
    this._labels = this._steps.map((el, i) => el.getAttribute('data-label') || `Step ${i + 1}`);
    const raw = Number(this.getAttribute('step'));
    this.i = Number.isFinite(raw) ? Math.min(Math.max(raw, 0), Math.max(0, this._steps.length - 1)) : 0;
    this._steps.forEach((el, i) => {
      el.hidden = i !== this.i;
      if (!el.hasAttribute('role')) el.setAttribute('role', 'group');
      if (!el.hasAttribute('aria-label')) el.setAttribute('aria-label', this._labels[i]);
    });
    return `<div class="wz" role="group" aria-label="${esc(this.getAttribute('label') || 'Form wizard')}">
      <ol class="head" aria-label="Steps">${this._labels.map((l, i) =>
        `<li class="st" data-i="${i}" aria-label="Step ${i + 1}: ${esc(l)}"${i === this.i ? ' aria-current="step"' : ''}><span class="dot">${i + 1}</span><span class="lbl">${esc(l)}</span></li>`
      ).join('')}</ol>
      <div class="panel"><slot></slot></div>
      <p class="note" role="status" aria-live="polite" hidden></p>
      <div class="foot">
        <span class="meta" aria-live="polite"></span>
        <div class="acts">
          <button class="btn back" type="button">${esc(this.getAttribute('back-label') || 'Back')}</button>
          <button class="btn next" type="button">${esc(this.getAttribute('next-label') || 'Continue')}</button>
        </div>
      </div>
    </div>`;
  }

  setup() {
    this.wz = this.$('.wz');
    this.panel = this.$('.panel');
    this.noteEl = this.$('.note');
    this.metaEl = this.$('.meta');
    this.backBtn = this.$('.back');
    this.nextBtn = this.$('.next');
    this.headEls = this.$$('.st');
    // Fields live in the light DOM below the slotted panels, so ::slotted cannot reach them.
    // Fill the panel width with the component's own width custom properties instead.
    this.querySelectorAll('anime-input').forEach((el) => el.style.setProperty('--sk-input-width', '100%'));
    this.querySelectorAll('anime-select').forEach((el) => el.style.setProperty('--sk-select-width', '100%'));
    this.querySelectorAll('anime-textarea').forEach((el) => el.style.setProperty('--sk-textarea-width', '100%'));
    this.querySelectorAll('[data-required]').forEach((el) => el.setAttribute('aria-required', 'true'));
    this.sp = new Spring(1, 320, 24);
    this.backBtn.addEventListener('click', () => this.prev());
    this.nextBtn.addEventListener('click', () => this.next());
    this.addEventListener('input', (e) => this.clearBad(e.target));
    this.addEventListener('change', (e) => this.clearBad(e.target));
    this.sync(false);
  }

  attributeChangedCallback(name, _old, v) {
    if (!this.wz) return;
    if (name === 'step') {
      const n = Math.min(Math.max(0, Number(v) || 0), Math.max(0, this.steps.length - 1));
      if (n !== this.i) this.go(n, false, false);
      return;
    }
    if (name === 'label') this.wz.setAttribute('aria-label', v || 'Form wizard');
    if (name === 'next-label' && !this.done) this.nextBtn.textContent = v || 'Continue';
    if (name === 'finish-label' && this.done) this.nextBtn.textContent = v || 'Start over';
    this.sync(false);
  }

  next() {
    if (this.hasAttribute('disabled') || this.hasAttribute('loading')) return false;
    if (this.done) { this.reset(); return true; }
    if (!this.validate()) return false;
    if (this.i >= this.steps.length - 1) { this.finish(); return true; }
    this.go(this.i + 1, true, true);
    return true;
  }

  prev() {
    if (this.hasAttribute('disabled') || this.hasAttribute('loading') || this.i <= 0) return false;
    this.go(this.i - 1, true, true);
    return true;
  }

  go(index, animate = true, focus = false) {
    if (!this.steps.length) return;
    const n = Math.min(Math.max(0, Number(index) || 0), this.steps.length - 1);
    const moved = n !== this.i;
    this.i = n;
    this.steps.forEach((el, i) => { el.hidden = i !== n; });
    if (this.getAttribute('step') !== String(n)) this.setAttribute('step', String(n));
    this.sync(moved && animate);
    if (moved) this.emit('change', { step: n, label: this._labels[n], count: this.steps.length });
    if (moved && focus) this.focusStep();
  }

  reset() {
    this._done = false;
    this.noteEl.hidden = true;
    this.noteEl.removeAttribute('data-tone');
    this.querySelectorAll('[data-invalid]').forEach((el) => this.unmark(el));
    this.go(0, true, false);
    this.sync(false);
  }

  sync(animate) {
    if (!this.headEls) return;
    this.headEls.forEach((el, i) => {
      el.classList.toggle('cur', i === this.i);
      el.classList.toggle('done', i < this.i || this.done);
      if (i === this.i) el.setAttribute('aria-current', 'step');
      else el.removeAttribute('aria-current');
      const dot = el.firstElementChild;
      if (dot) dot.innerHTML = i < this.i || (this.done && i === this.i) ? icon('check', 14) : String(i + 1);
    });
    const total = this.steps.length;
    const label = this._labels[this.i] || '';
    const loading = this.hasAttribute('loading');
    const disabled = this.hasAttribute('disabled');
    this.metaEl.textContent = this.done ? 'Complete' : `Step ${this.i + 1} of ${total} · ${label}`;
    this.backBtn.hidden = this.done || total < 2;
    this.backBtn.disabled = loading || disabled || this.i <= 0;
    this.nextBtn.disabled = loading || disabled;
    this.nextBtn.textContent = loading
      ? 'Saving…'
      : this.done
        ? (this.getAttribute('finish-label') || 'Start over')
        : this.i >= total - 1
          ? (this.getAttribute('finish-label') || 'Finish')
          : (this.getAttribute('next-label') || 'Continue');
    this.wz.classList.toggle('done', this.done);
    this.wz.setAttribute('aria-busy', loading ? 'true' : 'false');
    if (fx.calm || !animate) {
      this.panel.style.opacity = '';
      this.panel.style.transform = '';
      this.sp.x = 1; this.sp.to = 1;
    } else {
      this.sp.x = 0.35; this.sp.to = 1;
      fx.wake?.(700);
    }
  }

  focusStep() {
    requestAnimationFrame(() => {
      const step = this.steps[this.i];
      if (!step) return;
      const field = step.querySelector('input, select, textarea, button, [tabindex]:not([tabindex="-1"]), anime-input, anime-select, anime-textarea, anime-checkbox, anime-radio');
      field?.focus?.();
    });
  }

  checkStep(step) {
    const fields = [...step.querySelectorAll('[data-required]')].filter((el) => !el.disabled && !el.hasAttribute('disabled'));
    const bad = fields.filter((el) => {
      if (typeof el.checked === 'boolean') return !el.checked;
      const value = 'value' in el ? el.value : (el.getAttribute('value') || '');
      return !String(value ?? '').trim();
    });
    fields.forEach((el) => { if (!bad.includes(el)) this.unmark(el); });
    bad.forEach((el) => this.mark(el));
    return bad;
  }

  validate() {
    if (this.getAttribute('validate') === 'off') return true;
    const step = this.steps[this.i];
    if (!step) return true;
    const bad = this.checkStep(step);
    if (!bad.length) {
      this.noteEl.hidden = true;
      this.noteEl.removeAttribute('data-tone');
      this.noteEl.setAttribute('role', 'status');
      return true;
    }
    const labels = bad.map((el) => el.getAttribute('label') || (el.textContent || '').trim() || el.getAttribute('name') || 'this field');
    this.noteEl.textContent = `Complete the required fields: ${labels.join(', ')}.`;
    this.noteEl.dataset.tone = 'error';
    this.noteEl.setAttribute('role', 'alert');
    this.noteEl.hidden = false;
    this.emit('invalid', {
      step: this.i,
      label: this._labels[this.i],
      fields: bad.map((el) => el.getAttribute('name') || el.getAttribute('label') || 'field'),
    });
    const first = bad[0];
    if (first?.focus) first.focus();
    if (!fx.calm) {
      const c = at(first || this.nextBtn);
      ticks(c.x, c.y, { n: 3, r: 6, len: 11, dir: 0, fan: 0.5, life: 0.3 });
    }
    fx.wake?.(500);
    return false;
  }

  // The fields sit in the light DOM below the slot, so shadow CSS cannot outline them.
  // Paint the invalid state inline and clear it again once the field has a value.
  mark(el) {
    el.setAttribute('data-invalid', '');
    el.setAttribute('aria-invalid', 'true');
    el.style.outline = '2.5px solid #e5484d';
    el.style.outlineOffset = '3px';
    el.style.borderRadius = '12px';
  }

  unmark(el) {
    el.removeAttribute('data-invalid');
    el.removeAttribute('aria-invalid');
    el.style.removeProperty('outline');
    el.style.removeProperty('outline-offset');
    el.style.removeProperty('border-radius');
  }

  clearBad(target) {
    if (!target || !target.getAttribute) return;
    if (target.hasAttribute('data-invalid')) {
      const value = typeof target.checked === 'boolean' ? target.checked : target.value;
      if (value && String(value).trim()) this.unmark(target);
    }
    if (this.noteEl?.dataset.tone === 'error' && [...this.steps[this.i]?.querySelectorAll('[data-invalid]') || []].length === 0) {
      this.noteEl.hidden = true;
      this.noteEl.removeAttribute('data-tone');
    }
  }

  values() {
    const out = {};
    this.querySelectorAll('[name]').forEach((el) => {
      const name = el.getAttribute('name');
      if (!name) return;
      out[name] = typeof el.checked === 'boolean'
        ? el.checked
        : (typeof el.value === 'string' ? el.value : (el.getAttribute('value') || ''));
    });
    return out;
  }

  finish() {
    this._done = true;
    this.sync(false);
    this.noteEl.textContent = this.getAttribute('success') || 'All steps complete.';
    this.noteEl.dataset.tone = 'ok';
    this.noteEl.setAttribute('role', 'status');
    this.noteEl.hidden = false;
    const c = at(this.nextBtn);
    if (!fx.calm) {
      burst(c.x, c.y, { r: 46, spikes: 11, life: 0.4 });
      kira(c.x + 12, c.y - 14, { r: 9, life: 0.6 });
      puff(c.x - 24, c.y + 18, { n: 3, size: 6, vy: 10, life: 0.45 });
    }
    fx.wake?.(900);
    this.emit('complete', {
      step: this.i,
      label: this._labels[this.i],
      values: this.values(),
    });
    this.nextBtn.focus();
  }

  frame(dt) {
    if (!this.panel || fx.calm) return;
    if (this.sp.x === 1 && this.sp.to === 1 && !this.panel.style.transform) return;
    const v = this.sp.step(dt);
    const k = Math.max(0, 1 - v);
    this.panel.style.opacity = (1 - k * 0.55).toFixed(3);
    this.panel.style.transform = `translateX(${(k * 16).toFixed(2)}px)`;
    if (k < 0.002) {
      this.panel.style.opacity = '';
      this.panel.style.transform = '';
    }
    fx.wake?.(250);
  }
}
fx.define('anime-wizard', SakugaWizard);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
