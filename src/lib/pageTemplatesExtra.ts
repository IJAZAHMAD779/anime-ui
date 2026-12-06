import type { PageImplementation } from "./pageTemplates";

const SHELL_CSS = `
.pt-shell { display: grid; grid-template-columns: 218px minmax(0, 1fr); min-height: 600px; background: var(--bg); }
.sh-rail { display: flex; flex-direction: column; gap: 22px; padding: 20px 16px; border-right: 1px solid var(--border); background: var(--surface); }
.sh-rail .brand { font-size: 12px; }
.sh-nav { display: grid; gap: 3px; }
.sh-nav a { display: flex; align-items: center; gap: 9px; padding: 9px 10px; border-radius: 9px; color: var(--secondary); font-size: 12px; font-weight: 600; }
.sh-nav a svg { width: 14px; height: 14px; flex: none; opacity: .72; }
.sh-nav a.on { background: var(--bg); color: var(--text); font-weight: 750; box-shadow: inset 3px 0 0 var(--acc); }
.sh-user { display: flex; align-items: center; gap: 10px; margin-top: auto; padding-top: 16px; border-top: 1px solid var(--border); }
.sh-user anime-avatar { transform: scale(.76); transform-origin: left center; margin-right: -10px; }
.sh-user b { display: block; font-size: 11.5px; }
.sh-user span { display: block; color: var(--mute); font-size: 9.5px; text-transform: uppercase; letter-spacing: .08em; }
.sh-main { display: flex; min-width: 0; flex-direction: column; }
.sh-top { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 72px; padding: 10px 24px; border-bottom: 1px solid var(--border); }
.sh-id { display: flex; align-items: center; gap: 10px; }
.sh-id anime-avatar { transform: scale(.8); margin: -8px -6px; }
.sh-body { display: flex; flex-direction: column; gap: 16px; padding: 24px clamp(20px, 4vw, 34px); }
.sh-title { display: flex; align-items: flex-end; justify-content: space-between; gap: 14px; }
.sh-title h1 { margin-top: 5px; font-size: clamp(30px, 4vw, 38px); }
.sh-title p { margin-top: 5px; }
.sh-new { display: inline-flex; align-items: center; gap: 5px; flex: none; min-height: 34px; padding: 0 12px; border: 1px solid var(--border); border-radius: 9px; background: var(--bg); color: var(--text); font-size: 10.5px; font-weight: 750; box-shadow: 2px 2px 0 var(--acc-soft); }
.sh-stats { display: grid; grid-template-columns: 1fr 1fr; gap: 11px; }
.sh-stats anime-stat { width: 100%; }
.sh-panel { overflow: hidden; border: 1px solid var(--border); border-radius: 14px; background: var(--surface); }
.sh-panel-head { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 10px 14px; border-bottom: 1px solid var(--border); }
.sh-panel-head b { font-size: 11.5px; }
.sh-panel-head span { font: 700 9px/1 ui-monospace, monospace; color: var(--mute); text-transform: uppercase; letter-spacing: .08em; }
.sh-row { display: flex; align-items: center; gap: 10px; padding: 9px 14px; border-bottom: 1px solid var(--border); font-size: 11px; }
.sh-row:last-child { border-bottom: 0; }
.sh-thumb { width: 28px; height: 22px; flex: none; border-radius: 5px; background: linear-gradient(135deg, var(--acc-soft), var(--surface)); border: 1px solid var(--border); }
.sh-row .nm { flex: 1; min-width: 0; }
.sh-row .nm b { display: block; font-size: 11px; }
.sh-row .nm span { display: block; color: var(--mute); font-size: 9.5px; margin-top: 1px; }
.sh-row .tag { padding: 2px 6px; border-radius: 99px; background: var(--acc-soft); color: var(--acc); font: 700 8px/1.4 ui-monospace, monospace; text-transform: uppercase; }
@container (max-width: 680px) {
  .pt-shell { grid-template-columns: 1fr; }
  .sh-rail { flex-direction: row; align-items: center; gap: 10px; padding: 12px 18px; border-right: 0; border-bottom: 1px solid var(--border); }
  .sh-nav, .sh-user b, .sh-user span { display: none; }
  .sh-user { margin: 0 0 0 auto; padding: 0; border: 0; }
  .sh-user anime-avatar { margin: -10px -6px -10px -10px; }
  .sh-top { padding: 10px 18px; min-height: 62px; }
  .sh-id anime-badge { display: none; }
  .sh-body { padding: 18px; gap: 13px; }
  .sh-title { align-items: flex-start; flex-direction: column; gap: 9px; }
  .sh-title h1 { font-size: 31px; }
  .sh-stats { grid-template-columns: 1fr; }
  .sh-row { padding: 8px 12px; }
}
`;

const ANALYTICS_CSS = `
.pt-analytics { min-height: 600px; padding: 26px clamp(22px, 4vw, 34px) 30px; background: radial-gradient(circle at 88% 6%, var(--acc-soft), transparent 30%), var(--bg); }
.an-top { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.an-live { display: inline-flex; align-items: center; gap: 6px; color: var(--mute); font: 700 9px/1 ui-monospace, monospace; text-transform: uppercase; letter-spacing: .09em; }
.an-live i { width: 5px; height: 5px; border-radius: 50%; background: #10b981; box-shadow: 0 0 0 3px rgba(16, 185, 129, .15); }
.an-title { display: flex; align-items: flex-end; justify-content: space-between; gap: 14px; margin: 18px 0 17px; }
.an-title h1 { margin-top: 5px; font-size: clamp(31px, 4.2vw, 40px); }
.an-title p { margin-top: 5px; }
.an-period { padding: 4px 8px; border: 1px solid var(--border); border-radius: 6px; color: var(--mute); font: 700 9px/1.4 ui-monospace, monospace; }
.an-stats { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 11px; }
.an-stats anime-stat { width: 100%; }
.an-grid { display: grid; grid-template-columns: 1.55fr .8fr; gap: 11px; margin-top: 15px; }
.an-card { border: 1px solid var(--border); border-radius: 14px; background: var(--surface); padding: 14px; min-width: 0; }
.an-card-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; flex-wrap: wrap; margin-bottom: 10px; }
.an-card-head h2 { margin-top: 3px; font-family: var(--font-display), sans-serif; font-size: 17px; letter-spacing: -.02em; }
.an-chart anime-chart { width: 100%; }
.an-axis { display: flex; justify-content: space-between; margin-top: 8px; color: var(--mute); font: 700 8px/1 ui-monospace, monospace; text-transform: uppercase; }
.an-side { display: flex; flex-direction: column; justify-content: space-between; gap: 15px; }
.an-side h2 { margin: 3px 0 7px; font-family: var(--font-display), sans-serif; font-size: 17px; letter-spacing: -.02em; }
.an-metric { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; margin-top: 9px; }
.an-metric b { font-family: var(--font-display), sans-serif; font-size: 23px; letter-spacing: -.04em; }
.an-metric span { color: var(--mute); font: 700 9px/1 ui-monospace, monospace; }
.an-side anime-meter { width: 100%; }
.an-legend { display: grid; gap: 7px; padding-top: 12px; border-top: 1px solid var(--border); }
.an-legend div { display: flex; align-items: center; justify-content: space-between; color: var(--secondary); font-size: 10px; }
.an-legend i { width: 6px; height: 6px; border-radius: 50%; background: var(--acc); }
.an-legend div:nth-child(2) i { background: var(--text); opacity: .5; }
.an-legend b { font: 700 10px/1 ui-monospace, monospace; color: var(--text); }
@container (max-width: 680px) {
  .pt-analytics { padding: 20px 18px 24px; }
  .an-title { margin: 14px 0 13px; align-items: flex-start; }
  .an-title h1 { font-size: 32px; }
  .an-period { display: none; }
  .an-stats { grid-template-columns: 1fr; gap: 9px; }
  .an-grid { grid-template-columns: 1fr; margin-top: 11px; }
  .an-card-head anime-tabs { transform: scale(.9); transform-origin: left top; }
}
@container (max-width: 520px) {
  .an-card-head anime-tabs { transform: scale(.76); transform-origin: left top; margin-top: 13px; }
}
`;

const SETTINGS_CSS = `
.pt-settings { display: grid; grid-template-columns: minmax(0, 218px) minmax(0, 1fr); min-height: 600px; background: var(--bg); }
.set-nav { display: flex; flex-direction: column; gap: 20px; padding: 22px 16px; border-right: 1px solid var(--border); background: var(--surface); }
.set-nav .brand { font-size: 12px; }
.set-links { display: grid; gap: 3px; }
.set-links a { display: flex; align-items: center; gap: 8px; padding: 9px 10px; border-radius: 9px; color: var(--secondary); font-size: 12px; font-weight: 600; }
.set-links a.on { background: var(--bg); color: var(--text); font-weight: 750; box-shadow: inset 3px 0 0 var(--acc); }
.set-links i { width: 13px; height: 13px; border: 1.5px solid currentColor; border-radius: 4px; opacity: .55; }
.set-help { margin-top: auto; padding: 12px; border: 1px dashed var(--border); border-radius: 11px; }
.set-help b { display: block; font-size: 10.5px; }
.set-help span { display: block; margin-top: 3px; color: var(--mute); font-size: 9.5px; line-height: 1.5; }
.set-main { min-width: 0; padding: 34px clamp(22px, 5vw, 48px); display: flex; flex-direction: column; justify-content: center; }
.set-main h1 { margin: 5px 0 5px; font-size: clamp(31px, 4vw, 39px); }
.set-main > .body { max-width: 420px; }
.set-card { min-width: 0; margin-top: 22px; padding: 4px 18px; border: 1px solid var(--border); border-radius: 16px; background: var(--surface); }
.set-row { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, auto); align-items: center; gap: 16px; padding: 13px 0; border-bottom: 1px solid var(--border); }
.set-row:last-child { border-bottom: 0; }
.set-row b { display: block; font-size: 12px; }
.set-row p { margin-top: 2px; color: var(--mute); font-size: 10.5px; line-height: 1.45; }
.set-control { width: 200px; max-width: 100%; min-width: 0; }
.set-control anime-select { width: 100%; --sk-select-width: 100%; }
.set-toggle { position: relative; width: 110px; height: 54px; display: flex; align-items: center; justify-content: flex-end; }
.set-toggle anime-toggle { position: absolute; right: 0; top: 0; margin: 0 !important; transform: scale(.78); transform-origin: right top; }
.set-row anime-slider { justify-self: stretch; width: 100%; margin-top: 42px; --sk-slider-width: 100%; }
.set-row:has(anime-slider) { grid-template-columns: 1fr; }
.set-bottom { grid-template-columns: 1fr auto; }
.set-bottom anime-rating { margin-top: -8px; }
.set-actions anime-button { width: auto; }
.set-actions anime-button::part(button) { width: auto; }
@container (max-width: 680px) {
  .pt-settings { grid-template-columns: minmax(0, 1fr); }
  .set-nav { flex-direction: row; align-items: center; padding: 12px 18px; border-right: 0; border-bottom: 1px solid var(--border); }
  .set-links, .set-help { display: none; }
  .set-main { padding: 24px 18px 28px; justify-content: flex-start; }
  .set-main h1 { font-size: 32px; }
  .set-card { margin-top: 17px; padding: 2px 14px; }
  .set-row { gap: 10px; grid-template-columns: minmax(0, 1fr) 120px; }
  .set-control { width: 100%; }
  .set-toggle { width: 90px; }
  .set-toggle anime-toggle { transform: scale(.68); }
  .set-bottom { grid-template-columns: 1fr; justify-items: start; gap: 10px; }
}
@container (max-width: 420px) {
  .set-row { grid-template-columns: minmax(0, 1fr); gap: 8px; }
  .set-toggle { justify-self: end; margin-top: -6px; }
  .set-control { width: 100%; }
}
`;

const BILLING_CSS = `
.pt-billing { display: grid; grid-template-columns: 1fr 1.06fr; min-height: 600px; background: var(--bg); }
.bl-summary { display: flex; flex-direction: column; gap: 22px; padding: 30px; color: #fff6ee; overflow: hidden; position: relative; background: radial-gradient(circle at 82% 12%, rgba(255, 196, 140, .42), transparent 30%), linear-gradient(155deg, #1a142e, #492345 58%, #a63e48); }
.bl-summary::after { content: ""; position: absolute; right: -25%; bottom: -38%; width: 70%; aspect-ratio: 1; border: 1px solid rgba(255, 246, 238, .12); border-radius: 50%; box-shadow: 0 0 0 30px rgba(255, 246, 238, .035); }
.bl-summary .brand { position: relative; z-index: 1; color: #fff6ee; }
.bl-summary .mark { background: #fff6ee; color: #20162f; box-shadow: 2px 2px 0 rgba(255, 217, 177, .35); }
.bl-plan { position: relative; z-index: 1; margin-top: auto; }
.bl-plan .eyebrow { color: #ffc19d; }
.bl-price { margin: 8px 0 2px; font-family: var(--font-display), sans-serif; font-size: 64px; line-height: .92; letter-spacing: -.07em; font-weight: 800; }
.bl-price span { font-size: 17px; letter-spacing: -.01em; opacity: .65; }
.bl-plan p { max-width: 260px; color: rgba(255, 246, 238, .64); font-size: 11.5px; line-height: 1.6; }
.bl-features { position: relative; z-index: 1; display: grid; gap: 8px; padding: 0; margin: 0; list-style: none; }
.bl-features li { display: flex; align-items: center; gap: 8px; color: rgba(255, 246, 238, .78); font-size: 10.5px; }
.bl-features li::before { content: "✓"; display: grid; place-items: center; width: 15px; height: 15px; flex: none; border-radius: 50%; background: rgba(255, 246, 238, .14); color: #ffc19d; font-size: 8px; }
.bl-note { position: relative; z-index: 1; padding-top: 15px; border-top: 1px solid rgba(255, 246, 238, .16); color: rgba(255, 246, 238, .45); font: 700 8.5px/1.5 ui-monospace, monospace; letter-spacing: .08em; text-transform: uppercase; }
.bl-pay { display: flex; flex-direction: column; justify-content: center; padding: 34px clamp(24px, 5vw, 46px); }
.bl-pay .brand { display: none; }
.bl-pay h1 { margin: 7px 0 6px; font-size: clamp(30px, 3.6vw, 38px); }
.bl-pay > .body { max-width: 330px; }
.bl-form { display: flex; flex-direction: column; gap: 16px; margin-top: 22px; }
.bl-form anime-radio { width: 100%; }
.bl-form anime-cardinput { width: 100%; max-width: none; margin-top: 4px; }
/* The card face is anchored to --sk-ink, which flips to near-white in dark mode. Keep the card readable. */
html.dark .ptx anime-cardinput { --sk-card: #fff7ef; --sk-ink: #1a1730; --sk-btn-line: #f3f2ff; --sk-soft: #ffd9c7; --sk-track: #d0d7e3; }
.bl-form anime-button { width: 100%; }
.bl-form .fine { text-align: center; }
@container (max-width: 680px) {
  .pt-billing { grid-template-columns: 1fr; }
  .bl-summary { min-height: 210px; padding: 20px; gap: 12px; }
  .bl-price { font-size: 46px; }
  .bl-plan { margin-top: 6px; }
  .bl-plan p, .bl-features, .bl-note { display: none; }
  .bl-pay { padding: 26px 20px 30px; }
  .bl-pay h1 { font-size: 32px; }
  .bl-form { margin-top: 17px; gap: 13px; }
}
`;

const UPLOAD_CSS = `
.pt-upload { display: grid; grid-template-columns: minmax(0, 1.16fr) minmax(0, .84fr); min-height: 600px; background: var(--bg); }
.up-main { min-width: 0; display: flex; flex-direction: column; justify-content: center; gap: 13px; padding: 32px clamp(24px, 4.5vw, 40px); }
.up-main h1 { margin: 5px 0 1px; font-size: clamp(31px, 4vw, 39px); }
.up-main > .body { margin-bottom: 5px; max-width: 390px; }
.up-main anime-file { width: 100%; max-width: none; --sk-file-width: 100%; }
.up-main anime-tags { width: 100%; max-width: none; --sk-tags-width: 100%; }
.up-main anime-textarea { width: 100%; max-width: none; --sk-textarea-width: 100%; }
.up-main anime-button { width: 100%; margin-top: 2px; }
.up-aside { display: flex; flex-direction: column; gap: 18px; padding: 30px 25px; border-left: 1px solid var(--border); background: var(--surface); }
.up-aside .brand { font-size: 11px; }
.up-meter { margin-top: 4px; padding: 12px; border: 1px solid var(--border); border-radius: 12px; background: var(--bg); }
.up-meter b { display: block; font-family: var(--font-display), sans-serif; font-size: 24px; letter-spacing: -.04em; }
.up-meter span { display: block; margin-top: 2px; color: var(--mute); font-size: 9.5px; line-height: 1.5; }
.up-tips { display: grid; gap: 9px; }
.up-tip { display: flex; align-items: flex-start; gap: 8px; color: var(--secondary); font-size: 10.5px; line-height: 1.5; }
.up-tip b { display: grid; place-items: center; width: 16px; height: 16px; flex: none; border: 1px solid var(--border); border-radius: 50%; color: var(--acc); font: 800 8px/1 ui-monospace, monospace; }
.up-recent { margin-top: auto; padding-top: 16px; border-top: 1px solid var(--border); }
.up-recent > span { display: block; margin-bottom: 7px; font: 700 8px/1.4 ui-monospace, monospace; letter-spacing: .1em; text-transform: uppercase; color: var(--mute); }
.up-file-row { display: flex; align-items: center; gap: 7px; padding: 5px 0; color: var(--secondary); font-size: 10px; }
.up-file-row i { width: 17px; height: 13px; border: 1px solid var(--border); border-radius: 3px; background: var(--bg); }
@container (max-width: 680px) {
  .pt-upload { grid-template-columns: minmax(0, 1fr); }
  .up-main { padding: 24px 20px 22px; gap: 11px; }
  .up-main h1 { font-size: 32px; }
  .up-aside { padding: 20px; border-left: 0; border-top: 1px solid var(--border); flex-direction: row; flex-wrap: wrap; gap: 14px; }
  .up-aside .brand, .up-recent { display: none; }
  .up-meter { flex: 1 1 110px; }
  .up-tips { flex: 1 1 150px; }
}
`;

const EMPTY_CSS = `
.pt-empty { min-height: 600px; display: flex; flex-direction: column; background: radial-gradient(circle at 50% 38%, var(--acc-soft), transparent 38%), var(--bg); }
.em-top { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 14px 22px; border-bottom: 1px solid var(--border); }
.em-top .brand { font-size: 11.5px; }
.em-main { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 34px 24px; text-align: center; }
.em-art { position: relative; width: 118px; height: 100px; margin-bottom: 18px; display: grid; place-items: center; border: 2px dashed var(--border); border-radius: 22px; color: var(--acc); background: var(--bg); }
.em-art svg { width: 48px; height: 48px; }
.em-art::before, .em-art::after { content: ""; position: absolute; width: 7px; height: 7px; border-radius: 50%; background: var(--acc); opacity: .55; }
.em-art::before { top: -4px; right: 18px; }
.em-art::after { bottom: -4px; left: 20px; opacity: .3; }
.em-main h1 { margin: 8px 0 7px; font-size: clamp(34px, 5vw, 48px); }
.em-main .body { max-width: 390px; }
.em-actions { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 11px; margin-top: 22px; }
.em-actions anime-button { width: auto; }
.em-actions anime-button::part(button) { width: auto; }
.em-quiet { display: inline-flex; align-items: center; min-height: 38px; padding: 0 4px; color: var(--secondary); font-size: 11px; font-weight: 700; }
.em-tip { margin-top: 38px; color: var(--secondary); font-size: 10px; }
@container (max-width: 520px) {
  .em-top { padding: 12px 16px; }
  .em-top .page-note { display: none; }
  .em-main { padding: 28px 18px; }
  .em-art { width: 98px; height: 84px; }
  .em-main h1 { font-size: 36px; }
}
`;

export const PAGE_EXTRAS: Record<string, PageImplementation> = {
  sidebar: {
    dependencies: ["breadcrumb", "badge", "avatar", "stat"],
    css: SHELL_CSS,
    html: `<div class="ptx pt-shell">
  <aside class="sh-rail">
    <span class="brand"><span class="mark">A</span> Anime UI</span>
    <nav class="sh-nav" aria-label="Workspace">
      <a class="on" href="#"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="3" width="6" height="6" rx="1.5"/><rect x="11" y="3" width="6" height="6" rx="1.5"/><rect x="3" y="11" width="6" height="6" rx="1.5"/><rect x="11" y="11" width="6" height="6" rx="1.5"/></svg>Overview</a>
      <a href="#"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 5h14M3 10h14M3 15h9"/></svg>Shots</a>
      <a href="#"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 16V8m6 8V4m6 12v-5"/></svg>Telemetry</a>
      <a href="#"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="10" cy="10" r="3"/><path d="M10 3v2M10 15v2M3 10h2M15 10h2M5 5l1.4 1.4M13.6 13.6L15 15M15 5l-1.4 1.4M6.4 13.6L5 15"/></svg>Settings</a>
    </nav>
    <div class="sh-user"><anime-avatar initials="YN" name="Yutaka"></anime-avatar><div><b>Yutaka N.</b><span>Key animator</span></div></div>
  </aside>
  <div class="sh-main">
    <div class="sh-top"><anime-breadcrumb><option>Studio</option><option>Workspace</option><option>Overview</option></anime-breadcrumb><div class="sh-id"><anime-badge label="Alerts" count="3"></anime-badge><anime-avatar initials="YN" name="Yutaka"></anime-avatar></div></div>
    <div class="sh-body">
      <div class="sh-title"><div><span class="eyebrow">Workspace</span><h1 class="display">Good morning, Yutaka.</h1><p class="body">Two sequences are waiting for review.</p></div><a class="sh-new" href="#">+ New shot</a></div>
      <div class="sh-stats"><anime-stat label="Keyframes" value="2480" delta="+24%"></anime-stat><anime-stat label="Active shots" value="18" delta="+3"></anime-stat></div>
      <div class="sh-panel"><div class="sh-panel-head"><b>Recent shots</b><span>Today</span></div><div class="sh-row"><i class="sh-thumb"></i><div class="nm"><b>Rain on the overpass</b><span>Cut 04 · 2.4s</span></div><span class="tag">Review</span></div><div class="sh-row"><i class="sh-thumb"></i><div class="nm"><b>Petal drift, loop A</b><span>Cut 07 · 1.8s</span></div><span class="tag">Ink</span></div><div class="sh-row"><i class="sh-thumb"></i><div class="nm"><b>Impact frame study</b><span>Cut 09 · 0.6s</span></div><span class="tag">Done</span></div></div>
    </div>
  </div>
</div>`,
  },
  analytics: {
    dependencies: ["tabs", "stat", "meter", "chart"],
    css: ANALYTICS_CSS,
    html: `<div class="ptx pt-analytics">
  <div class="an-top"><span class="brand"><span class="mark">A</span> Anime UI</span><span class="an-live"><i></i> Live · 60 fps</span></div>
  <div class="an-title"><div><span class="eyebrow">Studio telemetry</span><h1 class="display">Engine performance</h1><p class="body">Frame health across the last seven render sessions.</p></div><span class="an-period">07 / 12 / 2026</span></div>
  <div class="an-stats"><anime-stat label="Render FPS" value="60" unit="fps" delta="+4%"></anime-stat><anime-stat label="Frame time" value="16.7" unit="ms" delta="-2%"></anime-stat><anime-stat label="Dropped" value="0.2" unit="%" delta="-18%"></anime-stat></div>
  <div class="an-grid">
    <div class="an-card an-chart"><div class="an-card-head"><div><span class="eyebrow">Frame time</span><h2>Last 7 days</h2></div><anime-tabs label="Range"><option>7 days</option><option>30 days</option><option>Quarter</option></anime-tabs></div><anime-chart></anime-chart><div class="an-axis"><span>Mon</span><span>Wed</span><span>Fri</span><span>Sun</span></div></div>
    <div class="an-card an-side"><div><span class="eyebrow">GPU budget</span><h2>6.2 / 16 ms</h2><anime-meter value="6"></anime-meter><div class="an-metric"><b>38%</b><span>of frame</span></div></div><div class="an-legend"><div><span>Springs</span><b><i></i> 2.1 ms</b></div><div><span>Canvas FX</span><b><i></i> 3.4 ms</b></div><div><span>Paint</span><b><i></i> 0.7 ms</b></div></div></div>
  </div>
</div>`,
  },
  settings: {
    dependencies: ["toggle", "select", "slider", "rating", "button"],
    css: SETTINGS_CSS,
    html: `<div class="ptx pt-settings">
  <aside class="set-nav">
    <span class="brand"><span class="mark">A</span> Anime UI</span>
    <div class="set-links" aria-label="Settings sections"><a class="on" href="#"><i></i>Render</a><a href="#"><i></i>Appearance</a><a href="#"><i></i>Shortcuts</a><a href="#"><i></i>About</a></div>
    <div class="set-help"><b>Need a hand?</b><span>Every setting is remembered per workspace.</span></div>
  </aside>
  <main class="set-main">
    <span class="eyebrow">Studio preferences</span>
    <h1 class="display">Render settings</h1>
    <p class="body">Tune the engine for this machine. Changes apply to the next preview.</p>
    <div class="set-card">
      <div class="set-row"><div><b>Frame rate</b><p>Match the display refresh rate.</p></div><div class="set-toggle"><anime-toggle label="60fps"></anime-toggle></div></div>
      <div class="set-row"><div><b>VFX preset</b><p>Default effect set for new scenes.</p></div><div class="set-control"><anime-select label="VFX preset"><option>Impact frame</option><option>Crescent slash</option><option>Ink bloom</option></anime-select></div></div>
      <div class="set-row"><div><b>Particle density</b><p>More particles look richer and cost more.</p></div><anime-slider value="75" label="Particle density"></anime-slider></div>
      <div class="set-row set-bottom"><anime-rating value="5" label="Quality"></anime-rating><div class="set-actions"><anime-button>Save changes</anime-button></div></div>
    </div>
  </main>
</div>`,
  },
  billing: {
    dependencies: ["radio", "cardinput", "button"],
    css: BILLING_CSS,
    html: `<div class="ptx pt-billing">
  <aside class="bl-summary">
    <span class="brand"><span class="mark">A</span> Anime UI</span>
    <div class="bl-plan"><span class="eyebrow">Pro studio</span><div class="bl-price">$19<span>/mo</span></div><p>Every component, every page template, and the full effects engine.</p></div>
    <ul class="bl-features"><li>Unlimited projects</li><li>All 112 components</li><li>Priority render queue</li></ul>
    <div class="bl-note">Cancel anytime · VAT included</div>
  </aside>
  <main class="bl-pay">
    <span class="eyebrow">Secure checkout</span>
    <h1 class="display">Upgrade your studio.</h1>
    <p class="body">Pick a cycle, add a card, and keep the timeline moving.</p>
    <div class="bl-form"><anime-radio label="Billing cycle" value="monthly"><option value="monthly">Monthly — $19/mo</option><option value="yearly">Annual — $15/mo</option></anime-radio><anime-cardinput></anime-cardinput><anime-button>Start Pro plan</anime-button><p class="fine">Encrypted payment · No hidden fees</p></div>
  </main>
</div>`,
  },
  upload: {
    dependencies: ["file", "tags", "textarea", "button"],
    css: UPLOAD_CSS,
    html: `<div class="ptx pt-upload">
  <main class="up-main">
    <span class="eyebrow">Asset pipeline</span>
    <h1 class="display">Submit a keyframe.</h1>
    <p class="body">Drop the artwork, tag the motion, and leave a note for the editor.</p>
    <anime-file label="Drop keyframe or click"></anime-file>
    <anime-tags value="sakuga,impact,smear" placeholder="Add tag..."></anime-tags>
    <anime-textarea label="Notes" maxlength="120" placeholder="Frame timing notes..."></anime-textarea>
    <anime-button>Submit shot</anime-button>
  </main>
  <aside class="up-aside">
    <span class="brand"><span class="mark">A</span> Upload guide</span>
    <div class="up-meter"><b>24 MB</b><span>Maximum file size per shot. PNG, JPG, or WebP.</span></div>
    <div class="up-tips"><div class="up-tip"><b>1</b><span>Name the cut so editors can find it.</span></div><div class="up-tip"><b>2</b><span>Tag motion beats, not just colours.</span></div><div class="up-tip"><b>3</b><span>Notes should explain the in and out.</span></div></div>
    <div class="up-recent"><span>Recently uploaded</span><div class="up-file-row"><i></i>petal-drift-07.png</div><div class="up-file-row"><i></i>impact-frame-09.png</div></div>
  </aside>
</div>`,
  },
  empty: {
    dependencies: ["button"],
    css: EMPTY_CSS,
    html: `<div class="ptx pt-empty">
  <div class="em-top"><span class="brand"><span class="mark">A</span> Anime UI</span><span class="page-note">Workspace / Scenes</span></div>
  <div class="em-main">
    <div class="em-art" aria-hidden="true"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="12" width="34" height="24" rx="4"/><path d="M14 19h6M28 19h6M14 25h20M14 31h12"/></svg></div>
    <span class="eyebrow">0 shots</span>
    <h1 class="display">No shots in this scene.</h1>
    <p class="body">Drop a keyframe or start from a blank timeline. Nothing renders until you add the first shot.</p>
    <div class="em-actions"><anime-button>Import keyframe</anime-button><a class="em-quiet" href="/pages/upload">See upload template →</a></div>
    <p class="em-tip">Tip: keep one clear action and one quiet escape hatch.</p>
  </div>
</div>`,
  },
};
