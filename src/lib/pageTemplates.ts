import { PAGE_EXTRAS } from "./pageTemplatesExtra";

export type PageImplementation = {
  dependencies: string[];
  css: string;
  html: string;
};

export const PAGE_BASE_CSS = `
.ptx {
  width: 100%;
  max-width: 980px;
  min-height: 560px;
  position: relative;
  overflow: hidden;
  border: 1px solid var(--border);
  border-radius: 24px;
  background: var(--bg);
  color: var(--text);
  box-shadow: 0 30px 80px -44px rgba(17, 20, 24, .45);
  font-family: "Inter Tight", "Avenir Next", "Nunito", -apple-system, "Segoe UI", system-ui, sans-serif;
  line-height: 1.45;
  text-align: left;
}
.ptx *, .ptx *::before, .ptx *::after { box-sizing: border-box; }
.ptx h1, .ptx h2, .ptx h3, .ptx p { margin: 0; }
.ptx a { color: inherit; text-decoration: none; }
.ptx .eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: var(--acc);
  font-size: 10px;
  font-weight: 800;
  letter-spacing: .17em;
  text-transform: uppercase;
}
.ptx .eyebrow::before {
  content: "";
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--acc);
}
.ptx .display {
  font-family: var(--font-display), "Avenir Next", "Nunito", sans-serif;
  font-weight: 800;
  letter-spacing: -.045em;
  line-height: 1.02;
}
.ptx .body { color: var(--secondary); font-size: 13px; line-height: 1.6; }
.ptx .muted { color: var(--mute); }
.ptx .brand { display: flex; align-items: center; gap: 9px; font-size: 13px; font-weight: 800; }
.ptx .mark {
  display: inline-grid;
  place-items: center;
  width: 25px;
  height: 25px;
  flex: none;
  border-radius: 8px;
  background: var(--acc);
  color: #fff;
  font-size: 12px;
  font-weight: 900;
  box-shadow: 2px 2px 0 var(--border);
}
.ptx .form { display: flex; flex-direction: column; gap: 13px; }
.ptx .form-tight { display: flex; flex-direction: column; gap: 9px; }
.ptx .between { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
.ptx .link { color: var(--acc); font-size: 12px; font-weight: 700; }
.ptx .link:hover { text-decoration: underline; text-underline-offset: 3px; }
.ptx .fine { color: var(--mute); font-size: 11.5px; }
.ptx .fine a { color: var(--text); font-weight: 700; }
.ptx anime-input, .ptx anime-password, .ptx anime-select { width: 100%; }
.ptx anime-input { --sk-input-width: 100%; }
.ptx anime-password { --sk-password-width: 100%; }
.ptx anime-select { --sk-select-width: 100%; }
.ptx anime-button { width: 100%; }
.ptx anime-button::part(button) { width: 100%; }
.ptx anime-checkbox { display: inline-flex; }
.ptx .check-line { display: flex; align-items: center; gap: 8px; font-size: 11.5px; color: var(--secondary); }
.ptx .check-line input { accent-color: var(--acc); }
.ptx .page-note { font-size: 10px; letter-spacing: .08em; text-transform: uppercase; color: var(--mute); }
@keyframes pt-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
@keyframes pt-pulse { 0%, 100% { opacity: .5; transform: scale(1); } 50% { opacity: 1; transform: scale(1.06); } }
@media (prefers-reduced-motion: reduce) { .ptx * { animation: none !important; } }
`;

const LOGIN_CSS = `
.pt-login { display: grid; grid-template-columns: minmax(0, .92fr) minmax(0, 1.08fr); }
.pt-login-art {
  position: relative;
  min-height: 560px;
  padding: 30px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  overflow: hidden;
  color: #fff7ef;
  background:
    radial-gradient(circle at 72% 28%, rgba(255, 212, 137, .94) 0 12%, rgba(255, 153, 95, .32) 12.5% 29%, transparent 29.5%),
    radial-gradient(circle at 68% 34%, rgba(255, 123, 59, .36), transparent 44%),
    linear-gradient(155deg, #19122f 0%, #3d1c48 49%, #b94148 100%);
}
.pt-login-art::after {
  content: "";
  position: absolute;
  inset: auto -20% -36% -20%;
  height: 72%;
  border-radius: 50% 50% 0 0;
  background: linear-gradient(180deg, rgba(21, 12, 40, .2), #171126 75%);
  transform: rotate(-4deg);
}
.pt-login-top { position: relative; z-index: 2; display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.pt-login-top .brand { color: #fff7ef; }
.pt-login-top .mark { background: #fff7ef; color: #20152f; box-shadow: 2px 2px 0 rgba(255, 214, 161, .45); }
.pt-live { display: inline-flex; align-items: center; gap: 5px; font-size: 9px; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; opacity: .78; }
.pt-live::before { content: ""; width: 5px; height: 5px; border-radius: 50%; background: #ffb37a; }
.pt-art-orb {
  position: absolute;
  top: 15%;
  right: -8%;
  width: 210px;
  height: 210px;
  border-radius: 50%;
  border: 1px solid rgba(255, 241, 220, .25);
  box-shadow: 0 0 0 22px rgba(255, 241, 220, .05), 0 0 0 45px rgba(255, 241, 220, .04);
  animation: pt-pulse 7s ease-in-out infinite;
}
.pt-art-lines { position: absolute; inset: 12% 0 auto; width: 100%; height: 44%; opacity: .45; }
.pt-art-copy { position: relative; z-index: 2; max-width: 315px; padding-top: 96px; }
.pt-jp { display: block; margin-bottom: 12px; font-size: 11px; font-weight: 700; letter-spacing: .35em; opacity: .62; writing-mode: vertical-rl; }
.pt-art-copy h2 { font-family: var(--font-display), "Avenir Next", sans-serif; font-size: 45px; line-height: .96; letter-spacing: -.055em; font-weight: 800; text-shadow: 0 4px 24px rgba(20, 8, 30, .18); }
.pt-art-copy p { margin-top: 16px; max-width: 245px; font-size: 12px; line-height: 1.6; color: rgba(255, 247, 239, .66); }
.pt-art-foot { position: relative; z-index: 2; display: flex; justify-content: space-between; padding-top: 20px; border-top: 1px solid rgba(255, 247, 239, .2); font-size: 9px; font-weight: 700; letter-spacing: .13em; text-transform: uppercase; color: rgba(255, 247, 239, .54); }
.pt-login-form { padding: 46px clamp(26px, 7%, 64px); display: flex; flex-direction: column; justify-content: center; background: var(--bg); }
.pt-login-form .brand { display: none; }
.pt-login-form h1 { margin: 12px 0 8px; font-size: clamp(32px, 4.2vw, 46px); }
.pt-login-form > .body { max-width: 330px; }
.pt-login-form .form { margin-top: 28px; }
.pt-login-form .fine { margin-top: 23px; text-align: center; }
.pt-login-form anime-checkbox { --sk-bw: 2px; }
@container (max-width: 680px) {
  .pt-login { grid-template-columns: 1fr; }
  .pt-login-art { min-height: 190px; padding: 20px; }
  .pt-login-art-copy { padding-top: 18px; }
  .pt-art-copy h2 { font-size: 30px; }
  .pt-art-copy p { display: none; }
  .pt-art-orb { width: 140px; height: 140px; top: -12%; right: -3%; }
  .pt-art-lines { top: 8%; height: 66%; }
  .pt-login-form { padding: 28px 22px 32px; }
  .pt-login-form h1 { font-size: 34px; margin-top: 9px; }
  .pt-login-form .form { margin-top: 20px; gap: 10px; }
  .pt-art-foot { display: none; }
}
`;

const SIGNUP_CSS = `
.pt-signup { display: grid; grid-template-columns: minmax(0, .78fr) minmax(0, 1.22fr); background: radial-gradient(circle at 86% 12%, var(--acc-soft), transparent 35%), var(--bg); }
.pt-signup-aside { display: flex; flex-direction: column; justify-content: space-between; padding: 32px; border-right: 1px solid var(--border); background: linear-gradient(160deg, var(--surface), transparent 80%); }
.pt-signup-aside .big-num { font-family: var(--font-display), sans-serif; font-size: 96px; line-height: .8; font-weight: 900; letter-spacing: -.08em; color: var(--acc); opacity: .16; }
.pt-signup-aside h2 { margin: 20px 0 10px; font-family: var(--font-display), sans-serif; font-size: 32px; line-height: 1.03; letter-spacing: -.05em; font-weight: 800; max-width: 210px; }
.pt-signup-aside p { max-width: 225px; color: var(--secondary); font-size: 12px; line-height: 1.6; }
.pt-signup-steps { display: grid; gap: 13px; margin-top: 28px; }
.pt-signup-step { display: flex; align-items: flex-start; gap: 10px; font-size: 11px; color: var(--secondary); }
.pt-signup-step b { display: grid; place-items: center; width: 19px; height: 19px; flex: none; border-radius: 50%; border: 1px solid var(--border); background: var(--bg); color: var(--acc); font: 800 9px/1 ui-monospace, monospace; }
.pt-signup-foot { padding-top: 22px; border-top: 1px solid var(--border); font-size: 10px; color: var(--mute); }
.pt-signup-panel { align-self: center; width: 100%; max-width: 545px; padding: 36px clamp(26px, 5vw, 48px); }
.pt-signup-panel .brand { margin-bottom: 18px; }
.pt-signup-panel h1 { margin: 10px 0 7px; font-size: clamp(29px, 3.3vw, 38px); }
.pt-signup-panel .form { margin-top: 23px; gap: 10px; }
.pt-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.pt-signup-panel .fine { margin-top: 18px; }
.pt-signup-panel anime-checkbox { --sk-bw: 2px; }
@container (max-width: 720px) {
  .pt-signup { grid-template-columns: 1fr; }
  .pt-signup-aside { padding: 20px 22px; border-right: 0; border-bottom: 1px solid var(--border); }
  .pt-signup-aside .big-num { display: none; }
  .pt-signup-aside h2 { margin: 4px 0 5px; font-size: 22px; }
  .pt-signup-aside p, .pt-signup-steps, .pt-signup-foot { display: none; }
  .pt-signup-panel { padding: 26px 22px 30px; }
  .pt-signup-panel .brand { display: none; }
  .pt-grid-2 { grid-template-columns: 1fr; gap: 9px; }
  .pt-signup-panel h1 { font-size: 30px; }
}
`;

const VERIFY_EMAIL_CSS = `
.pt-verify { display: grid; grid-template-columns: 1fr 1.12fr; background: var(--bg); }
.pt-verify-art { position: relative; min-height: 560px; padding: 32px; display: flex; flex-direction: column; justify-content: space-between; overflow: hidden; background: radial-gradient(circle at 30% 20%, rgba(255, 201, 147, .2), transparent 35%), linear-gradient(150deg, #171426, #342045 55%, #7f3452); color: #fff4e9; }
.pt-verify-art::before { content: ""; position: absolute; inset: 17% -20% auto auto; width: 310px; height: 310px; border: 1px solid rgba(255, 245, 232, .16); border-radius: 50%; box-shadow: 0 0 0 28px rgba(255, 245, 232, .035), 0 0 0 58px rgba(255, 245, 232, .025); }
.pt-verify-art .brand { position: relative; z-index: 1; }
.pt-verify-art .mark { background: #fff4e9; color: #21142e; }
.pt-verify-art h2 { position: relative; z-index: 1; max-width: 265px; margin-top: auto; font-family: var(--font-display), sans-serif; font-size: 36px; line-height: 1; letter-spacing: -.05em; font-weight: 800; }
.pt-verify-art p { position: relative; z-index: 1; max-width: 230px; margin-top: 13px; color: rgba(255, 244, 233, .62); font-size: 11.5px; line-height: 1.65; }
.pt-mail-art { width: 150px; height: 106px; margin-top: 36px; position: relative; z-index: 1; filter: drop-shadow(0 18px 28px rgba(0, 0, 0, .2)); }
.pt-mail-art svg { width: 100%; height: 100%; overflow: visible; }
.pt-verify-panel { display: flex; flex-direction: column; justify-content: center; padding: 42px clamp(25px, 6%, 58px); }
.pt-verify-panel .brand { display: none; }
.pt-verify-panel h1 { margin: 10px 0 8px; font-size: clamp(30px, 3.4vw, 40px); }
.pt-verify-panel .body { max-width: 340px; }
.pt-verify-panel .body strong { color: var(--text); font-weight: 750; }
.pt-verify-panel anime-otp { display: block; margin: 25px 0 18px; }
.pt-verify-panel .form { margin-top: 20px; }
.pt-resend { display: flex; align-items: center; gap: 7px; flex-wrap: wrap; margin-top: 16px; color: var(--mute); font-size: 11px; }
.pt-resend a { color: var(--text); font-weight: 700; }
.pt-resend span { margin-left: auto; font: 700 10px/1 ui-monospace, monospace; color: var(--acc); }
.pt-verify-back { display: inline-flex; align-items: center; gap: 5px; margin-top: 26px; color: var(--mute); font-size: 11px; }
@container (max-width: 680px) {
  .pt-verify { grid-template-columns: 1fr; }
  .pt-verify-art { min-height: 150px; padding: 20px; }
  .pt-verify-art h2, .pt-verify-art p { display: none; }
  .pt-mail-art { width: 100px; height: 70px; margin: 12px 0 0; }
  .pt-verify-art .brand { font-size: 12px; }
  .pt-verify-panel { padding: 26px 22px 30px; }
  .pt-verify-panel h1 { font-size: 32px; }
  .pt-verify-panel anime-otp { margin: 20px 0 15px; }
}
`;

const VERIFY_OTP_CSS = `
.pt-otp { display: grid; grid-template-columns: 1fr 1.06fr; background: radial-gradient(circle at 90% 10%, var(--acc-soft), transparent 32%), var(--bg); }
.pt-otp-art { position: relative; min-height: 560px; padding: 32px; display: flex; flex-direction: column; justify-content: space-between; overflow: hidden; background: linear-gradient(155deg, #171426, #2b1b3b 62%, #51304f); color: #fff4e9; }
.pt-otp-art .brand { position: relative; z-index: 1; }
.pt-otp-art .mark { background: #fff4e9; color: #21142e; }
.pt-otp-art h2 { position: relative; z-index: 1; margin-top: auto; max-width: 235px; font-family: var(--font-display), sans-serif; font-size: 34px; line-height: 1; letter-spacing: -.05em; font-weight: 800; }
.pt-otp-art p { position: relative; z-index: 1; max-width: 225px; margin-top: 12px; color: rgba(255, 244, 233, .6); font-size: 11.5px; line-height: 1.65; }
.pt-otp-rings { position: absolute; top: 22%; left: 50%; width: 220px; height: 220px; transform: translateX(-50%); border-radius: 50%; border: 1px solid rgba(255, 244, 233, .18); box-shadow: 0 0 0 28px rgba(255, 244, 233, .04), 0 0 0 56px rgba(255, 244, 233, .03); }
.pt-otp-rings::before, .pt-otp-rings::after { content: ""; position: absolute; border-radius: 50%; }
.pt-otp-rings::before { inset: 34%; background: var(--acc); opacity: .82; }
.pt-otp-rings::after { inset: 42%; border: 1px solid rgba(255, 244, 233, .8); }
.pt-otp-steps { position: relative; z-index: 1; display: grid; gap: 10px; margin-top: 24px; }
.pt-otp-step { display: flex; align-items: center; gap: 9px; color: rgba(255, 244, 233, .54); font-size: 10.5px; }
.pt-otp-step b { display: grid; place-items: center; width: 18px; height: 18px; flex: none; border: 1px solid rgba(255, 244, 233, .28); border-radius: 50%; font: 800 8px/1 ui-monospace, monospace; color: #fff4e9; }
.pt-otp-step.on { color: #fff4e9; }
.pt-otp-step.on b { background: var(--acc); border-color: var(--acc); color: #fff; }
.pt-otp-panel { display: flex; flex-direction: column; justify-content: center; padding: 42px clamp(25px, 6%, 58px); }
.pt-otp-panel .brand { display: none; }
.pt-otp-panel h1 { margin: 10px 0 8px; font-size: clamp(30px, 3.4vw, 40px); }
.pt-otp-panel .body { max-width: 340px; }
.pt-otp-panel anime-otp { display: block; margin: 25px 0 18px; }
.pt-otp-panel .form { margin-top: 20px; gap: 14px; }
.pt-otp-panel .fine { margin-top: 18px; }
@container (max-width: 680px) {
  .pt-otp { grid-template-columns: 1fr; }
  .pt-otp-art { min-height: 158px; padding: 20px; }
  .pt-otp-art h2, .pt-otp-art p { display: none; }
  .pt-otp-rings { top: 22%; left: auto; right: 26px; width: 95px; height: 95px; transform: none; }
  .pt-otp-steps { display: none; }
  .pt-otp-panel { padding: 26px 22px 30px; }
  .pt-otp-panel h1 { font-size: 32px; }
  .pt-otp-panel anime-otp { margin: 20px 0 15px; }
}
`;

const FORGOT_CSS = `
.pt-forgot { display: grid; place-items: center; padding: 36px; background: radial-gradient(circle at 14% 18%, var(--acc-soft), transparent 30%), radial-gradient(circle at 86% 82%, var(--acc-soft), transparent 28%), var(--bg); }
.pt-forgot-card { width: min(100%, 430px); padding: 31px; border: 1px solid var(--border); border-radius: 20px; background: var(--surface); box-shadow: 0 24px 50px -36px rgba(17, 20, 24, .5); }
.pt-forgot-card .brand { margin-bottom: 22px; }
.pt-forgot-icon { display: grid; place-items: center; width: 48px; height: 48px; margin-bottom: 18px; border: 1px solid var(--border); border-radius: 14px; background: var(--acc-soft); color: var(--acc); }
.pt-forgot-icon svg { width: 24px; height: 24px; }
.pt-forgot-card h1 { margin: 10px 0 8px; font-size: 34px; }
.pt-forgot-card .body { max-width: 330px; }
.pt-forgot-card .form { margin-top: 23px; gap: 12px; }
.pt-forgot-card .fine { margin-top: 17px; text-align: center; }
.pt-forgot-card .fine a { margin-left: 3px; }
@container (max-width: 520px) {
  .pt-forgot { padding: 20px; }
  .pt-forgot-card { padding: 24px 20px; }
  .pt-forgot-card h1 { font-size: 30px; }
}
`;

const NOT_FOUND_CSS = `
.pt-404 { min-height: 580px; display: flex; align-items: center; justify-content: center; padding: 42px 30px; overflow: hidden; background: radial-gradient(circle at 74% 22%, rgba(255, 167, 106, .22), transparent 24%), var(--bg); }
.pt-404::before { content: "404"; position: absolute; inset: 50% auto auto 50%; transform: translate(-50%, -50%); font-family: var(--font-display), sans-serif; font-size: clamp(250px, 42vw, 470px); font-weight: 900; line-height: .7; letter-spacing: -.1em; color: var(--text); opacity: .035; pointer-events: none; }
.pt-404-inner { position: relative; z-index: 1; width: min(100%, 610px); text-align: center; }
.pt-404-art { position: relative; width: 250px; height: 190px; margin: 0 auto 19px; }
.pt-404-art .halo { position: absolute; inset: 25% 9%; border-radius: 50%; background: var(--acc-soft); filter: blur(2px); }
.pt-404-art svg { position: relative; z-index: 1; width: 100%; height: 100%; overflow: visible; }
.pt-404 h1 { margin: 10px 0 9px; font-size: clamp(42px, 7vw, 72px); }
.pt-404 .body { max-width: 380px; margin: 0 auto; }
.pt-404-actions { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 11px; margin-top: 25px; }
.pt-404-actions anime-button { width: auto; }
.pt-404-actions anime-button::part(button) { width: auto; }
.pt-404-actions .quiet { display: inline-flex; align-items: center; min-height: 40px; padding: 0 4px; color: var(--secondary); font-size: 11.5px; font-weight: 700; }
.pt-404-meta { display: flex; align-items: center; justify-content: center; gap: 12px; margin-top: 28px; color: var(--mute); font: 700 9px/1 ui-monospace, monospace; letter-spacing: .1em; text-transform: uppercase; }
.pt-404-meta i { width: 4px; height: 4px; border-radius: 50%; background: var(--acc); }
@container (max-width: 520px) {
  .pt-404 { min-height: 510px; padding: 28px 20px; }
  .pt-404-art { width: 190px; height: 145px; }
  .pt-404 h1 { font-size: 46px; }
}
`;

const EMAIL_CSS = `
.pt-email { min-height: 580px; padding: 30px; background: radial-gradient(circle at 82% 12%, var(--acc-soft), transparent 30%), var(--surface); }
.pt-email-chrome { max-width: 680px; margin: 0 auto; border: 1px solid var(--border); border-radius: 17px; overflow: hidden; background: var(--bg); box-shadow: 0 22px 55px -34px rgba(17, 20, 24, .5); }
.pt-email-bar { display: flex; align-items: center; gap: 7px; padding: 11px 15px; border-bottom: 1px solid var(--border); background: var(--surface); color: var(--mute); font: 700 9px/1 ui-monospace, monospace; letter-spacing: .08em; text-transform: uppercase; }
.pt-email-bar i { width: 6px; height: 6px; border-radius: 50%; background: var(--border); }
.pt-email-bar i:first-child { background: var(--acc); }
.pt-email-bar span { margin-left: 6px; }
.pt-email-sheet { padding: 0; background: #fffaf5; color: #1a1724; }
.pt-email-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 18px 26px; border-bottom: 1px solid #e9ddd3; }
.pt-email-head .brand { color: #1a1724; font-size: 12px; }
.pt-email-head .mark { background: #ff5512; color: #fff; box-shadow: 2px 2px 0 #1a1724; }
.pt-email-head .page-note { color: #8b8078; }
.pt-email-hero { padding: 28px 26px 24px; background: linear-gradient(135deg, #251b36, #4c2845 62%, #a94346); color: #fff7ef; }
.pt-email-hero .eyebrow { color: #ffc09d; }
.pt-email-hero h1 { max-width: 420px; margin: 10px 0 10px; font-family: var(--font-display), sans-serif; font-size: 34px; line-height: 1; letter-spacing: -.045em; font-weight: 800; }
.pt-email-hero p { max-width: 380px; color: rgba(255, 247, 239, .7); font-size: 11.5px; line-height: 1.6; }
.pt-email-body { padding: 22px 26px 26px; }
.pt-email-intro { display: flex; gap: 13px; align-items: flex-start; padding-bottom: 19px; border-bottom: 1px solid #eadfd5; }
.pt-email-avatar { display: grid; place-items: center; width: 38px; height: 38px; flex: none; border-radius: 11px; background: #ffefe2; color: #d34812; font-size: 17px; }
.pt-email-intro h2 { margin-bottom: 4px; font-family: var(--font-display), sans-serif; font-size: 18px; letter-spacing: -.02em; }
.pt-email-intro p { color: #796e67; font-size: 11px; line-height: 1.55; }
.pt-email-rows { display: grid; gap: 0; margin: 16px 0 20px; }
.pt-email-row { display: flex; align-items: center; gap: 11px; padding: 10px 0; border-bottom: 1px solid #eee3da; }
.pt-email-row:last-child { border-bottom: 0; }
.pt-email-row .num { font: 800 10px/1 ui-monospace, monospace; color: #d34812; }
.pt-email-row .txt { flex: 1; min-width: 0; }
.pt-email-row .txt b { display: block; font-size: 11.5px; }
.pt-email-row .txt span { display: block; margin-top: 2px; color: #847870; font-size: 10px; }
.pt-email-row .time { color: #a1948b; font: 700 9px/1 ui-monospace, monospace; }
.pt-email-cta { display: inline-flex; align-items: center; justify-content: center; min-height: 38px; padding: 0 16px; border: 2px solid #1a1724; border-radius: 9px; background: #ff5512; color: #fff; box-shadow: 3px 3px 0 #1a1724; font-size: 11px; font-weight: 800; text-decoration: none; }
.pt-email-foot { padding: 13px 26px 18px; color: #8d8179; font-size: 9px; line-height: 1.6; }
.pt-email-foot a { color: #d34812; text-decoration: underline; text-underline-offset: 2px; }
@container (max-width: 620px) {
  .pt-email { padding: 18px; }
  .pt-email-head { padding: 14px 17px; }
  .pt-email-hero { padding: 22px 17px 20px; }
  .pt-email-hero h1 { font-size: 27px; }
  .pt-email-body { padding: 18px 17px 22px; }
  .pt-email-head .page-note { display: none; }
  .pt-email-foot { padding: 12px 17px 16px; }
}
`;

export const PAGE_IMPLEMENTATIONS: Record<string, PageImplementation> = {
  login: {
    dependencies: ["input", "password", "checkbox", "button"],
    css: LOGIN_CSS,
    html: `<div class="ptx pt-login">
  <aside class="pt-login-art">
    <div class="pt-login-top"><span class="brand"><span class="mark">A</span> Sakuga Studio</span><span class="pt-live">Open</span></div>
    <div class="pt-art-orb" aria-hidden="true"></div>
    <svg class="pt-art-lines" viewBox="0 0 400 260" fill="none" aria-hidden="true"><path d="M-20 172C80 120 142 138 205 104C276 66 337 50 420 70" stroke="#ffe0bc" stroke-width="1.2" opacity=".8"/><path d="M-10 198C74 160 144 174 212 138C286 99 340 90 414 106" stroke="#ffe0bc" stroke-width=".7" opacity=".55"/><path d="M252 30l7 18 18 7-18 7-7 18-7-18-18-7 18-7 7-18Z" fill="#ffdfae" opacity=".85"/></svg>
    <div class="pt-art-copy"><span class="pt-jp">SAKUGA / 01</span><h2>Make every<br/>frame feel<br/>alive.</h2><p>Spring physics, ink outlines, and a little beautiful chaos.</p></div>
    <div class="pt-art-foot"><span>01 / 12</span><span>Est. 2019</span></div>
  </aside>
  <section class="pt-login-form">
    <span class="eyebrow">Studio access</span>
    <h1 class="display">Welcome back.</h1>
    <p class="body">Sign in to pick up your sequences.</p>
    <div class="form">
      <anime-input label="Email" type="email" placeholder="animator@sakuga.dev"></anime-input>
      <anime-password label="Passcode" placeholder="Enter password"></anime-password>
      <div class="between"><anime-checkbox>Remember me</anime-checkbox><a class="link" href="#">Forgot?</a></div>
      <anime-button>Sign In</anime-button>
    </div>
    <p class="fine">New here? <a href="#">Create a studio account</a></p>
  </section>
</div>`,
  },
  signup: {
    dependencies: ["input", "password", "select", "checkbox", "button"],
    css: SIGNUP_CSS,
    html: `<div class="ptx pt-signup">
  <aside class="pt-signup-aside">
    <div><div class="big-num">02</div><span class="eyebrow">New crew</span><h2>Build your<br/>studio roster.</h2><p>One account unlocks every component, preset, and future page template.</p></div>
    <div class="pt-signup-steps"><div class="pt-signup-step"><b>1</b><span>Choose your role and studio name.</span></div><div class="pt-signup-step"><b>2</b><span>Invite your crew when you are ready.</span></div><div class="pt-signup-step"><b>3</b><span>Start with a blank timeline.</span></div></div>
    <div class="pt-signup-foot">NO CREDIT CARD · CANCEL ANYTIME</div>
  </aside>
  <section class="pt-signup-panel">
    <div class="brand"><span class="mark">A</span> Anime UI</div>
    <span class="eyebrow">Create account</span>
    <h1 class="display">Start your next sequence.</h1>
    <p class="body">A few details and the studio is yours.</p>
    <div class="form">
      <div class="pt-grid-2"><anime-input label="First name" placeholder="Yutaka"></anime-input><anime-input label="Last name" placeholder="Nakamura"></anime-input></div>
      <anime-input label="Work email" type="email" placeholder="team@studio.jp"></anime-input>
      <anime-select label="Role"><option>Key animator</option><option>Director</option><option>UI engineer</option></anime-select>
      <anime-password label="Password" placeholder="8+ characters"></anime-password>
      <anime-checkbox>I agree to the studio terms</anime-checkbox>
      <anime-button>Create Account</anime-button>
    </div>
    <p class="fine">Already a member? <a href="/pages/login">Sign in instead</a></p>
  </section>
</div>`,
  },
  "verify-email": {
    dependencies: ["otp", "button"],
    css: VERIFY_EMAIL_CSS,
    html: `<div class="ptx pt-verify">
  <aside class="pt-verify-art">
    <span class="brand"><span class="mark">A</span> Anime UI</span>
    <div class="pt-mail-art" aria-hidden="true"><svg viewBox="0 0 150 106" fill="none"><rect x="8" y="22" width="134" height="78" rx="10" fill="#fff4e9" stroke="#21142e" stroke-width="2"/><path d="M8 30l61 42c3.5 2.4 8.5 2.4 12 0l61-42" stroke="#21142e" stroke-width="2"/><path d="M23 8l7 13M127 8l-7 13" stroke="#ffae7d" stroke-width="3" stroke-linecap="round"/><circle cx="121" cy="23" r="3" fill="#ffae7d"/><path d="M94 48l3 8 8 3-8 3-3 8-3-8-8-3 8-3 3-8Z" fill="#21142e" opacity=".55"/></svg></div>
    <div><h2>Check your inbox,<br/>then get back to it.</h2><p>We sent a short code to the email on your account. It only takes a moment.</p></div>
  </aside>
  <section class="pt-verify-panel">
    <span class="eyebrow">One more step</span>
    <h1 class="display">Check your inbox.</h1>
    <p class="body">Enter the 4-digit code we sent to <strong>animator@sakuga.dev</strong>. It expires in 10 minutes.</p>
    <anime-otp length="4" label="Email verification code"></anime-otp>
    <div class="form"><anime-button>Verify email</anime-button></div>
    <div class="pt-resend">Didn't get it? <a href="#">Resend code</a><span>00:24</span></div>
    <a class="pt-verify-back" href="/pages/login">← Back to sign in</a>
  </section>
</div>`,
  },
  "verify-otp": {
    dependencies: ["otp", "checkbox", "button"],
    css: VERIFY_OTP_CSS,
    html: `<div class="ptx pt-otp">
  <aside class="pt-otp-art">
    <span class="brand"><span class="mark">A</span> Anime UI</span>
    <div class="pt-otp-rings" aria-hidden="true"></div>
    <h2>One last<br/>checkpoint.</h2>
    <p>Confirm it is really you before we unlock the good stuff.</p>
    <div class="pt-otp-steps"><div class="pt-otp-step on"><b>1</b><span>Password verified</span></div><div class="pt-otp-step on"><b>2</b><span>Confirm your device</span></div><div class="pt-otp-step"><b>3</b><span>Back to the timeline</span></div></div>
  </aside>
  <section class="pt-otp-panel">
    <span class="eyebrow">Security check</span>
    <h1 class="display">Confirm it's you.</h1>
    <p class="body">Enter the 4-digit passcode from your authenticator app for this device.</p>
    <anime-otp length="4" label="One-time passcode"></anime-otp>
    <div class="form"><anime-checkbox>Trust this device for 30 days</anime-checkbox><anime-button>Confirm code</anime-button></div>
    <p class="fine">Lost your device? <a href="#">Use a recovery code</a></p>
  </section>
</div>`,
  },
  "forgot-password": {
    dependencies: ["input", "button"],
    css: FORGOT_CSS,
    html: `<div class="ptx pt-forgot">
  <section class="pt-forgot-card">
    <div class="brand"><span class="mark">A</span> Anime UI</div>
    <div class="pt-forgot-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="8.5" cy="15.5" r="4.5"/><path d="M12 12l8-8M16 8l2 2M18 6l2 2"/></svg></div>
    <span class="eyebrow">Password recovery</span>
    <h1 class="display">Forgot your passcode?</h1>
    <p class="body">No drama. Enter the email tied to your studio and we will send a reset link.</p>
    <div class="form"><anime-input label="Account email" type="email" placeholder="animator@sakuga.dev"></anime-input><anime-button>Send reset link</anime-button></div>
    <p class="fine">Remembered it? <a href="/pages/login">Back to sign in</a></p>
  </section>
</div>`,
  },
  "404": {
    dependencies: ["button"],
    css: NOT_FOUND_CSS,
    html: `<div class="ptx pt-404">
  <div class="pt-404-inner">
    <div class="pt-404-art" aria-hidden="true"><div class="halo"></div><svg viewBox="0 0 250 190" fill="none"><path d="M55 165c-20-24-19-62 3-88 18-21 45-29 70-22 12 3 24 10 33 20 20 23 25 55 11 81-8 15-20 26-35 33" stroke="#111418" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 10"/><path d="M81 79c0-28 19-49 47-49s47 21 47 49v49c0 16-13 29-29 29H110c-16 0-29-13-29-29V79Z" fill="#fff" stroke="#111418" stroke-width="4"/><path d="M103 82c4-2 9-2 13 0M137 82c4-2 9-2 13 0" stroke="#111418" stroke-width="4" stroke-linecap="round"/><path d="M111 107c9 7 22 7 31 0" stroke="#111418" stroke-width="4" stroke-linecap="round"/><path d="M83 158l-14 22M167 158l14 22" stroke="#ff5512" stroke-width="5" stroke-linecap="round"/><path d="M192 43l5 14 14 5-14 5-5 14-5-14-14-5 14-5 5-14Z" fill="#ff5512"/><path d="M54 47l3 8 8 3-8 3-3 8-3-8-8-3 8-3 3-8Z" fill="#111418"/></svg></div>
    <span class="eyebrow">Frame not found</span>
    <h1 class="display">Off the timeline.</h1>
    <p class="body">The page you are looking for was cut from this sequence. Head back to a scene we know exists.</p>
    <div class="pt-404-actions"><anime-button>Back home</anime-button><a class="quiet" href="/pages">Browse pages →</a></div>
    <div class="pt-404-meta"><span>Error 404</span><i></i><span>Lost in the in-between</span></div>
  </div>
</div>`,
  },
  "email-template": {
    dependencies: [],
    css: EMAIL_CSS,
    html: `<div class="ptx pt-email">
  <div class="pt-email-chrome">
    <div class="pt-email-bar"><i></i><i></i><i></i><span>Inbox / Anime UI</span></div>
    <div class="pt-email-sheet">
      <div class="pt-email-head"><span class="brand"><span class="mark">A</span> Anime UI</span><span class="page-note">Weekly digest · No. 42</span></div>
      <div class="pt-email-hero"><span class="eyebrow">New this week</span><h1>A quieter way to make<br/>loud interfaces.</h1><p>Thirteen page templates, one shared design language. Pick a scene and make it yours.</p></div>
      <div class="pt-email-body">
        <div class="pt-email-intro"><div class="pt-email-avatar">✳</div><div><h2>Good morning, animator.</h2><p>We pulled the best of this week's studio work into one short read. Grab a coffee, then steal a layout.</p></div></div>
        <div class="pt-email-rows"><div class="pt-email-row"><span class="num">01</span><div class="txt"><b>Login, reimagined</b><span>Split-screen auth with an illustrated panel.</span></div><span class="time">4 min</span></div><div class="pt-email-row"><span class="num">02</span><div class="txt"><b>404, but make it charming</b><span>Error pages that keep people moving.</span></div><span class="time">3 min</span></div><div class="pt-email-row"><span class="num">03</span><div class="txt"><b>Email that feels like the site</b><span>Editorial layout, responsive by default.</span></div><span class="time">5 min</span></div></div>
        <a class="pt-email-cta" href="#">Open the pages →</a>
      </div>
      <div class="pt-email-foot">You are receiving this because you joined the Anime UI studio. <a href="#">Unsubscribe</a> · <a href="#">View in browser</a></div>
    </div>
  </div>
</div>`,
  },
  ...PAGE_EXTRAS,
};
