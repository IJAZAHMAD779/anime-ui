<div align="center">
  <img src="docs/assets/brand.webp" width="88" height="88" alt="Anime UI logo" />
  <h1>Anime UI</h1>
  <p><strong>Spring-driven web components for interfaces that feel alive.</strong></p>
  <p>112 framework-agnostic Custom Elements built on damped springs and a shared Canvas FX engine.<br />Zero dependencies. Shadow DOM. MIT licensed.</p>

  <p>
    <a href="https://animeui-kit.vercel.app"><img alt="Live demo" src="https://img.shields.io/badge/live-demo-ff5512?style=flat-square" /></a>
    <a href="https://github.com/IJAZAHMAD779/anime-ui/stargazers"><img alt="GitHub stars" src="https://img.shields.io/github/stars/IJAZAHMAD779/anime-ui?style=flat-square&amp;color=ff5512&amp;label=stars" /></a>
    <img alt="112 components" src="https://img.shields.io/badge/components-112-111418?style=flat-square" />
    <img alt="Zero dependencies" src="https://img.shields.io/badge/dependencies-0-ff5512?style=flat-square" />
    <img alt="MIT license" src="https://img.shields.io/badge/license-MIT-111418?style=flat-square" />
  </p>

  <p>
    <a href="https://animeui-kit.vercel.app">Live site</a> ·
    <a href="https://animeui-kit.vercel.app/components">Components</a> ·
    <a href="https://animeui-kit.vercel.app/docs">Docs</a> ·
    <a href="https://animeui-kit.vercel.app/docs/theming">Theme Studio</a> ·
    <a href="https://animeui-kit.vercel.app/docs/architecture">Architecture</a> ·
    <a href="https://animeui-kit.vercel.app/changelog">Changelog</a>
  </p>
</div>

<a href="https://animeui-kit.vercel.app">
  <img src="docs/assets/home.webp" alt="Anime UI homepage — Crafted for Motion" width="100%" />
</a>

## Why Anime UI

Most component libraries give you a box and an easing curve. Anime UI gives you weight, snap, and follow-through — then gets out of the way.

- **Motion with a reason.** Presses, drags, and scrolling feed damped harmonic springs. Each component settles and stops instead of looping forever.
- **Framework-agnostic by design.** Every component is a standard Custom Element. Use it in plain HTML, React, Next.js, Vue, Svelte, or any stack that renders the DOM. No wrapper, adapter, or runtime dependency.
- **A real design language.** Ink outlines, offset shadows, screentone details, and one coherent `--sk-*` token system across all 112 components. Light, dark, four presets, or any accent color you want.
- **Fast by construction.** One shared `requestAnimationFrame` loop drives every spring and canvas effect. When everything settles, it stops scheduling frames. Canvas FX are skipped entirely for `prefers-reduced-motion`.
- **Install only what you use.** Load `core.js` once and add just the component files you need. Registry deduplication cuts the full set from roughly 1.41 MB to 518 KB.
- **Responsive and accessible.** Layouts are tested from 320 px to 1440 px, controls stay touch-friendly, keyboard focus is visible, and dialogs/menus expose proper ARIA state.

## Quick start

### 1. Two script tags

The fastest way to try Anime UI is straight from the live site — no install, no build step:

```html
<script src="https://animeui-kit.vercel.app/anime-ui/core.js"></script>
<script src="https://animeui-kit.vercel.app/anime-ui/components/button.js"></script>

<anime-button>Trigger impact</anime-button>
```

That is a complete working setup. Components are plain Custom Elements, so they also work inside JSX, Vue templates, or any other DOM-rendering stack.

### 2. Self-host the files

For production, copy `core.js` plus the component files you need from [`public/anime-ui`](public/anime-ui) in this repository. Then serve them locally:

```html
<script src="/anime-ui/core.js"></script>
<script src="/anime-ui/components/button.js"></script>

<anime-button>Trigger impact</anime-button>
```

No bundler, framework adapter, or runtime dependency is involved. Add only the components you actually use.

### 3. React / Next.js

<details>
<summary><strong>Show the Next.js example</strong></summary>

<br />

```tsx
"use client";

import Script from "next/script";

export default function Demo() {
  return (
    <>
      <Script src="/anime-ui/core.js" strategy="afterInteractive" />
      <Script
        src="/anime-ui/components/button.js"
        strategy="afterInteractive"
      />
      <anime-button>Trigger impact</anime-button>
    </>
  );
}
```

Because the elements are registered by the browser, they work directly in JSX with no TypeScript wrapper.

</details>

### CLI

The official installer is the [`anime-ui-kit`](packages/cli) npm package. `init` writes `anime-ui.json` and copies `core.js`; `add` copies only the components you name:

```bash
npx --yes anime-ui-kit init
npx --yes anime-ui-kit add button slider kanban
npx --yes anime-ui-kit list
```

`--yes` skips npm's interactive install prompt, which makes the same commands safe in CI and coding agents. The registry, `core.js`, and the toggle sprite sheet are bundled into the tarball, so these commands work without network access after the package is installed. Node.js 18 or newer is required.

> **Use `anime-ui-kit`, not `anime-ui`.** The `anime-ui` name on npm belongs to an unrelated package with no executable, so `npx anime-ui init` fails with `could not determine executable to run`.

<details>
<summary><strong>Running the CLI from a source checkout</strong></summary>

<br />

```bash
git clone https://github.com/IJAZAHMAD779/anime-ui.git /path/to/anime-ui
cd /path/to/your-project

node /path/to/anime-ui/packages/cli/bin/anime-ui.mjs init
node /path/to/anime-ui/packages/cli/bin/anime-ui.mjs add button slider kanban
node /path/to/anime-ui/packages/cli/bin/anime-ui.mjs list
```

The source checkout path needs no npm publish; it reads the registry from `public/` in the clone.

</details>

## What's inside

| Category | Count | A few highlights |
| :--- | ---: | :--- |
| Actions & Core Inputs | 15 | button, icon button, app store, social, toggle, slider, rating |
| Pickers & Rich Forms | 13 | select, combobox, OTP, tags, file drop, date pickers |
| Navigation & Wayfinding | 10 | tabs, accordion, breadcrumb, pagination, sidebar |
| Overlays & Feedback | 14 | modal, drawer, toast, notification center, tooltip, alert |
| Layout & Interactive Surfaces | 11 | card, bento, split, carousel, tilt, spotlight, divider |
| Data Display & Dev Utils | 15 | table, datagrid, badge, rating summary, empty state, QR, JSON viewer |
| Data Visualization & Charts | 12 | chart, candlestick, radar, gauge, pie/donut, heatmap, sankey |
| Productivity & Pro Workflows | 11 | kanban, spreadsheet, gantt, scheduler, code diff |
| Media, Effects & Micro-FX | 11 | audio, video player, progress, countdown, confetti, cropper |
| **Total** | **112** | **9 categories** |

Browse every component with live demos, attributes, events, and install commands at **[animeui-kit.vercel.app/components](https://animeui-kit.vercel.app/components)**.

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/assets/components.webp" alt="Anime UI component library" />
      <br /><sub><strong>Component library.</strong> Live previews, API tables, and copy-ready install commands.</sub>
    </td>
    <td width="50%" valign="top">
      <img src="docs/assets/theming.webp" alt="Anime UI Theme Studio" />
      <br /><sub><strong>Theme Studio.</strong> Pick a preset or any accent, then copy the generated CSS variables.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/assets/button.webp" alt="Anime UI button component page" />
      <br /><sub><strong>One component at a time.</strong> Preview, code, events, accessibility notes, and bundle size.</sub>
    </td>
    <td width="50%" valign="top" align="center">
      <img src="docs/assets/mobile.webp" alt="Anime UI on a narrow mobile screen" width="300" />
      <br /><sub><strong>Responsive by default.</strong> The entire library is usable down to 320 px.</sub>
    </td>
  </tr>
</table>

## Theming

Every component reads the same CSS custom properties. Change the accent and the shadows, outlines, focus rings, and canvas effects follow:

```css
:root {
  --sk-acc: #ff5512;
  --sk-soft: #ffaa89;
  --sk-ink: #321d17;
  --sk-card: #ffffff;
  --sk-on-pri: #111418;
  --sk-r: 15px;
  --sk-bw: 3.2px;
}
```

Theme Studio generates a complete palette from any 3- or 6-digit hex value, including light and dark variants:

```css
:root {
  --sk-acc: #0ea5e9;
  --sk-soft: #8ed4f4;
  --sk-ink: #162a33;
  --sk-acc-soft: color-mix(in srgb, var(--sk-acc) 14%, var(--sk-card));
  --sk-btn-line: #162a33;
  --sk-on-pri: #111418;
  --sk-card: #ffffff;
}
```

Open **[Theme Studio](https://animeui-kit.vercel.app/docs/theming)** to try it live.

## How it works

```
core.js ── one shared spring clock + one Canvas 2D renderer
   │
   ├── components/button.js      ── <anime-button>
   ├── components/slider.js      ── <anime-slider>
   ├── components/kanban.js      ── <anime-kanban>
   └── …                         112 independently loadable elements
```

- **Shadow DOM encapsulation.** Component styles and markup stay isolated; CSS variables are the intentional public API.
- **Sub-stepped springs.** Motion advances in steps of at most 8 ms, so it stays stable on slow frames and high-refresh displays.
- **One loop, zero idle spin.** When springs settle, timers drain, and particles expire, the shared loop stops. The next interaction wakes it.
- **Canvas, not DOM bloat.** Bursts, smoke, and lettering render to a pointer-transparent canvas overlay instead of hundreds of extra elements.
- **Accessibility is part of the component.** Reduced motion, keyboard operation, focus management, and ARIA state are handled in the element, not bolted on later.

Read the full **[VFX engine architecture](https://animeui-kit.vercel.app/docs/architecture)**.

## Project structure

```text
components/          Vanilla Web Component source (Shadow DOM)
core.js              Shared spring clock, canvas renderer, public SakugaFX API
packages/cli/        Publishable anime-ui-kit CLI (bundled registry + runtime assets)
scripts/             Registry builder and component de-duplication
public/anime-ui/     Built component files served by the docs site
src/                 Next.js 15 + TypeScript docs, demos, and Theme Studio
docs/assets/         README screenshots
```

## Development

```bash
npm install
npm run dev          # http://localhost:3000
```

When you change a component, regenerate the registry and built assets before building the site:

```bash
npm run build:registry
npm run build
npm start
```

Type-check the documentation site with:

```bash
npx tsc --noEmit
```

Verify the CLI tarball installs and works without network access:

```bash
npm run test:cli
```

The vanilla components themselves are dependency-free and can be tested directly in `components.html` or any blank HTML page.

## Contributing

Issues and pull requests are welcome. A few ground rules keep the library coherent:

- Keep components dependency-free and Shadow-DOM encapsulated.
- Preserve the `--sk-*` token contract and the ink/outline visual language.
- Respect `prefers-reduced-motion` and keyboard operation.
- Run `npm run build:registry`, `npx tsc --noEmit`, and `npm run build` before opening a PR.

If you are adding a component, include its live demo, API documentation, and registry entry.

## License

MIT licensed — see [LICENSE](LICENSE).

<div align="center">
  <br />
  <h3>If Anime UI feels different, give it a star.</h3>
  <p>It helps more developers find the project — and keeps the next component coming.</p>
  <a href="https://github.com/IJAZAHMAD779/anime-ui/stargazers">
    <img alt="Star Anime UI on GitHub" src="https://img.shields.io/badge/Star_Anime_UI-111418?style=for-the-badge&amp;logo=github&amp;logoColor=white" />
  </a>
</div>
