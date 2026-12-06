// Sakuga Notification Center: an inbox-style popover with unread counts, a filter,
// per-item read states, and a "mark all read" action. Items can be supplied as JSON.
(() => {
function component(fx) {
const { esc, icon, at, squashy, ring, ticks, kira, sfx, hollow } = fx;

const GLYPH = {
  bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/></svg>',
  release: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 2.7 5.5 6 .9-4.4 4.2 1.1 6-5.4-2.9-5.4 2.9 1.1-6L3.3 9.4l6-.9Z"/></svg>',
  social: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.2"/><path d="M3.5 20c0-3.2 2.4-5.4 5.5-5.4s5.5 2.2 5.5 5.4"/><path d="M16 5.5a3 3 0 0 1 0 5.4M17 14.8c2.2.4 3.6 2.2 3.6 5.2"/></svg>',
  render: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="14" rx="2.5"/><path d="m8 13 3 3 5-6"/><path d="M8 21h8"/></svg>',
  digest: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h14a1.5 1.5 0 0 1 1.5 1.5v15L17 18l-3 2.5-2-2.5-2 2.5L7 18l-3.5 2.5v-15A1.5 1.5 0 0 1 5 4Z"/><path d="M8 9h8M8 12.5h5"/></svg>',
};

let UID = 0;
const DEFAULT_ITEMS = [
  { id: 'ch12', kind: 'release', title: 'Chapter 12 is live', body: 'Your saved series just updated with a new cut.', time: '2m', unread: true },
  { id: 'mika', kind: 'social', title: 'Mika followed you', body: 'Character designer · 3 new sketches in her feed.', time: '18m', unread: true },
  { id: 'render', kind: 'render', title: 'Render complete', body: 'Loop A · 1080p is ready to download.', time: '1h', unread: true },
  { id: 'digest', kind: 'digest', title: 'Weekly digest', body: 'Five new components shipped this week.', time: 'Mon', unread: false },
];

class SakugaNotifications extends fx.Base {
  static observedAttributes = ['open'];
  static css = `
    :host { display: inline-block; width: 100%; max-width: 392px; vertical-align: middle; }
    .shell { position: relative; }
    .trigger { display: flex; align-items: center; gap: 9px; width: 100%; min-height: 50px; padding: 8px 12px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: 14px; background: var(--sk-card); color: var(--sk-ink); box-shadow: var(--sk-sh); font: 750 13px/1 -apple-system, "Segoe UI", system-ui, sans-serif; text-align: left; cursor: pointer; transition: background .16s ease, box-shadow .16s ease, transform .16s ease; will-change: transform; }
    .trigger:hover { background: var(--sk-acc-soft); box-shadow: 4px 7px 0 var(--sk-soft); }
    .trigger:focus-visible { outline: 2.5px solid var(--sk-acc); outline-offset: 3px; }
    .bell { position: relative; display: grid; place-items: center; flex: none; width: 30px; height: 30px; border: 1.8px solid var(--sk-ink); border-radius: 9px; background: var(--sk-acc-soft); }
    .bell svg { width: 16px; height: 16px; }
    .count { position: absolute; top: -7px; right: -7px; min-width: 17px; height: 17px; padding: 0 4px; display: grid; place-items: center; border: 2px solid var(--sk-ink); border-radius: 99px; background: var(--sk-acc); color: var(--sk-on-pri); font: 800 9px/1 -apple-system, "Segoe UI", system-ui, sans-serif; }
    .count[hidden] { display: none; }
    .trigger .label { flex: 1; }
    .chev { flex: none; opacity: .55; transition: transform .3s ease; }
    .chev svg { width: 14px; height: 14px; display: block; }
    .shell.open .chev { transform: rotate(180deg); }
    .panelwrap { display: grid; grid-template-rows: 0fr; opacity: 0; transform: translateY(-4px); transition: grid-template-rows .34s cubic-bezier(.2,.9,.3,1), opacity .22s ease, transform .3s ease; }
    .shell.open .panelwrap { grid-template-rows: 1fr; opacity: 1; transform: none; }
    .panel { min-height: 0; overflow: hidden; }
    .card { margin-top: 8px; overflow: hidden; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: 15px; background: var(--sk-card); box-shadow: var(--sk-sh); }
    .hd { display: flex; align-items: center; gap: 8px; padding: 12px 13px 9px; }
    .hd h3 { margin: 0; font: 800 15px/1.1 "Avenir Next", "Nunito", system-ui, sans-serif; letter-spacing: -.01em; }
    .hd .unread { min-width: 18px; padding: 2px 5px; border-radius: 99px; background: var(--sk-acc); color: var(--sk-on-pri); font: 800 9px/1.3 -apple-system, "Segoe UI", system-ui, sans-serif; text-align: center; }
    .hd .unread[hidden] { display: none; }
    .markall { margin-left: auto; padding: 4px 2px; border: 0; background: none; color: var(--sk-dim); font: 700 9px/1 -apple-system, "Segoe UI", system-ui, sans-serif; letter-spacing: .05em; text-transform: uppercase; cursor: pointer; }
    .markall:hover { color: var(--sk-acc); }
    .markall:focus-visible { outline: 2px solid var(--sk-acc); outline-offset: 2px; border-radius: 3px; }
    .filters { display: flex; gap: 5px; padding: 0 13px 10px; border-bottom: 1.5px solid var(--sk-btn-line); }
    .filter { padding: 4px 9px; border: 1.5px solid transparent; border-radius: 99px; background: transparent; color: var(--sk-dim); font: 750 9.5px/1 -apple-system, "Segoe UI", system-ui, sans-serif; cursor: pointer; }
    .filter:hover { color: var(--sk-ink); background: var(--sk-surf, #f4f6fa); }
    .filter.on { border-color: var(--sk-ink); background: var(--sk-acc-soft); color: var(--sk-ink); }
    .filter:focus-visible { outline: 2px solid var(--sk-acc); outline-offset: 2px; }
    .list { list-style: none; margin: 0; padding: 4px; max-height: 257px; overflow: auto; overscroll-behavior: contain; }
    .item { position: relative; display: flex; align-items: flex-start; gap: 9px; width: 100%; padding: 9px 8px; border: 0; border-radius: 10px; background: transparent; color: inherit; text-align: left; cursor: pointer; transition: background .15s ease; }
    .item:hover { background: var(--sk-surf, #f4f6fa); }
    .item:focus-visible { outline: 2px solid var(--sk-acc); outline-offset: -2px; }
    .item + .item::before { content: ""; position: absolute; top: -2px; left: 46px; right: 8px; height: 1px; background: var(--sk-btn-line); opacity: .6; }
    .item .icon { display: grid; place-items: center; flex: none; width: 28px; height: 28px; margin-top: 1px; border: 1.5px solid var(--sk-btn-line); border-radius: 8px; background: var(--sk-surf, #f4f6fa); color: var(--sk-dim); }
    .item .icon svg { width: 14px; height: 14px; }
    .item.unread .icon { border-color: var(--sk-ink); background: var(--sk-acc-soft); color: var(--sk-ink); }
    .copy { min-width: 0; flex: 1; }
    .row { display: flex; align-items: baseline; gap: 7px; }
    .item.unread .row { padding-right: 9px; }
    .title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font: 750 11.5px/1.2 -apple-system, "Segoe UI", system-ui, sans-serif; }
    .time { margin-left: auto; flex: none; color: var(--sk-dim); font-size: 9px; font-weight: 600; }
    .body { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; margin-top: 2px; color: var(--sk-dim); font-size: 10.5px; line-height: 1.35; }
    .dot { position: absolute; top: 15px; right: 6px; width: 5px; height: 5px; border-radius: 50%; background: var(--sk-acc); }
    .item.read { opacity: .62; }
    .item.read .dot { display: none; }
    .item.read .title { font-weight: 650; }
    .item.empty { display: block; padding: 24px 10px; color: var(--sk-dim); text-align: center; font-size: 11px; }
    .ft { border-top: 1.5px solid var(--sk-btn-line); }
    .viewall { display: flex; align-items: center; justify-content: center; gap: 5px; width: 100%; padding: 9px; border: 0; background: transparent; color: var(--sk-ink); font: 750 10px/1 -apple-system, "Segoe UI", system-ui, sans-serif; cursor: pointer; }
    .viewall:hover { background: var(--sk-acc-soft); }
    .viewall:focus-visible { outline: 2px solid var(--sk-acc); outline-offset: -2px; }
    .viewall svg { width: 12px; height: 12px; }
    @media (prefers-reduced-motion: reduce) { .trigger, .panelwrap, .chev { transition: none; } }
  `;

  render() {
    this._panelId = this._panelId || `anime-nc-${++UID}`;
    const items = this.parseItems();
    const unread = items.filter((i) => i.unread).length;
    return `<div class="shell">
      <button class="trigger" part="trigger" type="button" aria-expanded="false" aria-controls="${this._panelId}">
        <span class="bell" aria-hidden="true">${GLYPH.bell}<span class="count" part="count"${unread ? '' : ' hidden'}>${unread}</span></span>
        <span class="label">Notifications</span>
        <span class="chev" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></span>
      </button>
      <div class="panelwrap" aria-hidden="${this.hasAttribute('open') ? 'false' : 'true'}"${this.hasAttribute('open') ? '' : ' inert'}><div id="${this._panelId}" class="panel"><div class="card" part="panel">
        <div class="hd"><h3>Inbox</h3><span class="unread" aria-live="polite"${unread ? '' : ' hidden'}>${unread} new</span><button class="markall" type="button">Mark all read</button></div>
        <div class="filters" role="group" aria-label="Notification filter"><button class="filter on" type="button" aria-pressed="true" data-filter="all">All</button><button class="filter" type="button" aria-pressed="false" data-filter="unread">Unread</button></div>
        <ul class="list" role="list"></ul>
        <div class="ft"><button class="viewall" type="button">View all activity <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h13M13 6l6 6-6 6"/></svg></button></div>
      </div></div></div>
    </div>`;
  }

  parseItems() {
    const raw = this.getAttribute('items');
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length) {
          return parsed.slice(0, 12).map((item, i) => ({
            id: String(item.id || `n${i}`),
            kind: String(item.kind || 'bell'),
            title: String(item.title || 'Notification'),
            body: String(item.body || ''),
            time: String(item.time || 'now'),
            unread: item.unread !== false,
          }));
        }
      } catch (err) { /* fall back to the sample inbox */ }
    }
    return DEFAULT_ITEMS.map((item) => ({ ...item }));
  }

  setup() {
    this.shell = this.$('.shell');
    this.trigger = this.$('.trigger');
    this.panelwrap = this.$('.panelwrap');
    this.listEl = this.$('.list');
    this.unreadEl = this.$('.hd .unread');
    this.badgeEl = this.$('.count');
    this.markall = this.$('.markall');
    this.filters = this.$$('.filter');
    this.items = this.parseItems();
    this.filter = 'all';
    this.isOpen = this.hasAttribute('open');
    this.sq = squashy(this.trigger, { low: 0.9, wide: 0.12 });

    this.trigger.addEventListener('click', () => this.toggle());
    this.markall.addEventListener('click', () => this.markAll());
    this.filters.forEach((btn) => btn.addEventListener('click', () => {
      this.filter = btn.dataset.filter;
      this.filters.forEach((b) => {
        const on = b === btn;
        b.classList.toggle('on', on);
        b.setAttribute('aria-pressed', String(on));
      });
      this.paint();
    }));
    this.$('.viewall').addEventListener('click', () => this.emit('viewall', { total: this.items.length }));
    this.paint();
    this.shell.classList.toggle('open', this.isOpen);
    this.trigger.setAttribute('aria-expanded', String(this.isOpen));
    this.panelwrap.inert = !this.isOpen;
    this.panelwrap.setAttribute('aria-hidden', String(!this.isOpen));
  }

  toggle(force) {
    const next = force === undefined ? !this.isOpen : !!force;
    if (next === this.isOpen) return;
    this.isOpen = next;
    this.shell.classList.toggle('open', next);
    this.trigger.setAttribute('aria-expanded', String(next));
    this.panelwrap.inert = !next;
    this.panelwrap.setAttribute('aria-hidden', String(!next));
    this.toggleAttribute('open', next);
    this.sq.pop.y = next ? -1 : 0;
    const c = at(this.trigger);
    if (next) {
      ring(c.x, c.y, { rx: c.w / 2 + 4, ry: c.h / 2 + 4, life: 0.4, w: 2.2 });
      kira(c.x + c.w / 2 - 24, c.y - c.h / 2 + 8, { r: 8, life: 0.5 });
      sfx('pon', c.x + c.w / 2 - 28, c.y - c.h / 2 - 8, { size: 54, rot: 0.08, life: 0.4, ...hollow() });
    }
    this.emit(next ? 'open' : 'close', { unread: this.unreadCount() });
  }

  unreadCount() { return this.items.filter((i) => i.unread).length; }

  paint() {
    const visible = this.filter === 'unread' ? this.items.filter((i) => i.unread) : this.items;
    if (!visible.length) {
      this.listEl.innerHTML = `<li class="item empty" role="listitem">${this.filter === 'unread' ? 'You are all caught up. Nice work.' : 'No notifications yet.'}</li>`;
    } else {
      this.listEl.innerHTML = visible.map((item) => `<li role="listitem"><button class="item${item.unread ? ' unread' : ' read'}" type="button" data-id="${esc(item.id)}" aria-label="${item.unread ? 'Unread: ' : ''}${esc(item.title)}">
        <span class="icon" aria-hidden="true">${GLYPH[item.kind] || GLYPH.bell}</span>
        <span class="copy"><span class="row"><span class="title">${esc(item.title)}</span><span class="time">${esc(item.time)}</span></span><span class="body">${esc(item.body)}</span></span>${item.unread ? '<span class="dot" aria-hidden="true"></span>' : ''}
      </button></li>`).join('');
      this.$$('.item[data-id]').forEach((btn) => btn.addEventListener('click', () => this.read(btn.dataset.id, btn)));
    }
    const unread = this.unreadCount();
    this.badgeEl.textContent = String(unread);
    this.badgeEl.hidden = !unread;
    this.unreadEl.textContent = `${unread} new`;
    this.unreadEl.hidden = !unread;
    this.markall.style.visibility = unread ? 'visible' : 'hidden';
  }

  read(id, btn) {
    const item = this.items.find((i) => i.id === id);
    if (!item || !item.unread) return;
    item.unread = false;
    btn.classList.remove('unread');
    btn.classList.add('read');
    btn.setAttribute('aria-label', item.title);
    const dot = btn.querySelector('.dot');
    if (dot) dot.remove();
    const c = at(btn);
    ticks(c.x - c.w / 2 + 22, c.y, { n: 2, r: 3, len: 7, dir: -0.8, fan: 0.6, life: 0.3 });
    kira(c.x + c.w / 2 - 18, c.y - c.h / 2 + 7, { r: 7, life: 0.45 });
    const unread = this.unreadCount();
    this.badgeEl.textContent = String(unread);
    this.badgeEl.hidden = !unread;
    this.unreadEl.textContent = `${unread} new`;
    this.unreadEl.hidden = !unread;
    this.markall.style.visibility = unread ? 'visible' : 'hidden';
    if (this.filter === 'unread' && !unread) this.paint();
    this.emit('read', { id, title: item.title, unread });
  }

  markAll() {
    if (!this.unreadCount()) return;
    this.items.forEach((i) => { i.unread = false; });
    this.paint();
    const c = at(this.trigger);
    ring(c.x + c.w / 2 - 14, c.y, { rx: 14, ry: 14, life: 0.42, w: 2.2 });
    kira(c.x + c.w / 2 - 30, c.y - 10, { r: 10, life: 0.55 });
    sfx('pon', c.x + c.w / 2 - 28, c.y - c.h / 2 - 12, { size: 58, rot: 0.08, life: 0.44, ...hollow() });
    this.emit('readall', {});
  }

  attributeChangedCallback(name) {
    if (name !== 'open' || !this.trigger) return;
    const next = this.hasAttribute('open');
    if (next !== this.isOpen) this.toggle(next);
  }

  frame(dt) { this.sq?.step(dt); }
}
fx.define('anime-notification-center', SakugaNotifications);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
