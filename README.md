# Anime UI — 100 Zero-Dependency Spring-Physics Web Components

A free, open-source UI library of **100 Custom Elements** (`<anime-*>`) powered by damped harmonic springs and a single shared 2D `<canvas>` VFX engine, showcased on a Next.js + TypeScript + Tailwind CSS documentation site with the `npx anime-ui` CLI.

## Highlights

- **100 Components across 9 Categories:** Actions & Core Inputs, Pickers & Rich Forms, Navigation & Wayfinding, Overlays & Feedback, Layout & Interactive Surfaces, Data Display & Dev Utils, Data Visualization & Charts, Productivity & Pro Workflows, and Media, Effects & Micro-FX.
- **0% Idle CPU:** The shared `requestAnimationFrame` clock automatically sleeps when springs settle and wakes on interaction.
- **73.7% Smaller Component Payload:** Deduplicated `core.js` and externalized sprite assets (`1,211.9 KB -> 319.0 KB` across all 100 components).
- **`npx anime-ui` CLI:** Install `core.js` and copy any component directly into your project (`npx anime-ui init`, `npx anime-ui add button toggle`).
- **Dark Mode + 4 Anime Theme Presets:** Live Theme Studio (`Manga Pink`, `Matcha Ink`, `Sunset Gold`, `Cyber Violet`) with copyable `--sk-*` CSS variables.

## Development

```bash
npm install
npm run dev
# Open http://localhost:3000
```

## Production Build

```bash
npm run build
npm start
```
