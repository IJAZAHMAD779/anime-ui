import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const ROOT = process.cwd();
const PUBLIC_UI = path.join(ROOT, "public", "anime-ui");
const PUBLIC_COMPS = path.join(PUBLIC_UI, "components");
const PUBLIC_REG = path.join(ROOT, "public", "registry");
const SRC_DATA = path.join(ROOT, "src", "data");

fs.mkdirSync(PUBLIC_COMPS, { recursive: true });
fs.mkdirSync(PUBLIC_REG, { recursive: true });
fs.mkdirSync(SRC_DATA, { recursive: true });

// 1. Copy core.js
const coreSrc = fs.readFileSync(path.join(ROOT, "core.js"), "utf8");
fs.writeFileSync(path.join(PUBLIC_UI, "core.js"), coreSrc, "utf8");

// 2. Clean & optimize all 100 component files into public/anime-ui/components/
const compFiles = fs.readdirSync(path.join(ROOT, "components")).filter((f) => f.endsWith(".js"));
let rawBytes = 0;
let optBytes = 0;

for (const file of compFiles) {
  let src = fs.readFileSync(path.join(ROOT, "components", file), "utf8");
  rawBytes += Buffer.byteLength(src, "utf8");

  // Strip embedded sakuga core block if present
  const coreRegex = /\/\/ >>> sakuga core[\s\S]*?\/\/ <<< sakuga core\r?\n?/g;
  if (coreRegex.test(src)) {
    src = src.replace(coreRegex, "");
    src = src.replace(/\r?\n?component\(window\.SakugaFX\);\r?\n?/g, "\n");
    src = src.replace(/\r?\n?if \(window\.SakugaFX\) component\(window\.SakugaFX\);\r?\n?/g, "\n");
    src = src.replace(/\}\)\(\);\s*$/, "if (window.SakugaFX) component(window.SakugaFX);\n})();\n");
  }

  // Extract toggle sprite sheet into a lazy external WebP asset
  if (file === "toggle.js") {
    const sheetMatch = src.match(/const SHEET = 'data:image\/webp;base64,([^']+)';/);
    if (sheetMatch) {
      const buf = Buffer.from(sheetMatch[1], "base64");
      fs.writeFileSync(path.join(PUBLIC_UI, "toggle-sheet.webp"), buf);
      src = src.replace(
        /\/\/ >>> frames[\s\S]*?const SHEET = 'data:image\/webp;base64,[^']+';\r?\n?/,
        "const SHEET = '/anime-ui/toggle-sheet.webp';\n"
      );
    }
  }

  optBytes += Buffer.byteLength(src, "utf8");
  fs.writeFileSync(path.join(PUBLIC_COMPS, file), src, "utf8");
}

// 3. Parse ITEMS from app.js safely via VM
const appSrc = fs.readFileSync(path.join(ROOT, "app.js"), "utf8");
const itemsMatch = appSrc.match(/const ITEMS = (\[[\s\S]*?\n\]);/);
if (!itemsMatch) {
  throw new Error("Could not locate ITEMS array in app.js");
}
const rawItems = vm.runInNewContext(itemsMatch[1]);

// 4. 9-Category Taxonomy mapping
const CATEGORIES = [
  {
    id: "actions",
    name: "Actions & Core Inputs",
    description: "Tactile buttons, icon buttons, app store badges, social sign-in, switches, sliders, and core text inputs with spring squash-and-stretch.",
    ids: ["button", "iconbtn", "store", "social", "toggle", "checkbox", "radio", "input", "textarea", "number", "password", "slider", "range", "knob", "rating"],
  },
  {
    id: "pickers",
    name: "Pickers & Rich Forms",
    description: "Selects, comboboxes, OTP pins, date/time pickers, multi-step wizards, file dropzones, and signature pads.",
    ids: ["select", "combobox", "otp", "tags", "file", "color", "date", "daterange", "time", "cardinput", "signature", "mention", "wizard"],
  },
  {
    id: "navigation",
    name: "Navigation & Wayfinding",
    description: "Navbars, sidebars, animated tabs, command palettes, docks, and hierarchical trees.",
    ids: ["navbar", "sidebar", "tabs", "breadcrumb", "pagination", "stepper", "accordion", "command", "dock", "tree"],
  },
  {
    id: "overlays",
    name: "Overlays & Feedback",
    description: "Spring modals, drawers, toasts, notification centers, popovers, tooltips, alerts, spinners, and skeletons.",
    ids: ["modal", "drawer", "confirm", "popover", "tooltip", "context", "toast", "notifications", "alert", "banner", "tour", "lightbox", "spinner", "skeleton"],
  },
  {
    id: "surfaces",
    name: "Layout & Interactive Surfaces",
    description: "Cards, bento grids, 3D tilt, spotlight, magnetic pulls, flipcards, dividers, and sortable lists.",
    ids: ["card", "bento", "split", "carousel", "flipcard", "tilt", "spotlight", "magnetic", "marquee", "sortable", "divider"],
  },
  {
    id: "data-display",
    name: "Data Display & Dev Utils",
    description: "Tables, editable datagrids, badges, avatars, rating summaries, empty states, QR codes, stats, timelines, terminals, and JSON viewers.",
    ids: ["table", "datagrid", "badge", "avatar", "chip", "stat", "ratingsum", "timeline", "emptystate", "qr", "kbd", "copy", "hotkey", "json", "terminal"],
  },
  {
    id: "charts",
    name: "Data Visualization & Charts",
    description: "Area, candlestick, radar, gauge, pie and donut, heatmap, treemap, funnel, sankey, and waveform charts.",
    ids: ["chart", "candlestick", "radar", "gauge", "heatmap", "treemap", "funnel", "sankey", "radialbar", "pie", "meter", "waveform"],
  },
  {
    id: "workflows",
    name: "Productivity & Pro Workflows",
    description: "Kanban boards, spreadsheets, Gantt timelines, node flows, code diffs, and rich editors.",
    ids: ["kanban", "spreadsheet", "gantt", "scheduler", "flow", "diff", "editor", "transfer", "cron", "query", "mindmap"],
  },
  {
    id: "effects",
    name: "Media, Effects & Micro-FX",
    description: "Storm-cloud progress bars, confetti cannons, countdowns, reactions, cropper, audio and video playback, and TOTP.",
    ids: ["progress", "confetti", "countdown", "reactions", "compare", "cropper", "gradient", "scrubber", "totp", "audio", "video"],
  },
];

const catBySlug = new Map();
for (const c of CATEGORIES) {
  for (const id of c.ids) catBySlug.set(id, c.id);
}

// Merge button + button-alt into a single rich `button` entry
const byId = new Map();
for (const item of rawItems) {
  if (item.id === "button-alt") continue;
  const slug = item.id;
  const file = item.file || slug;
  const category = catBySlug.get(slug) || "effects";
  const jsSource = fs.readFileSync(path.join(PUBLIC_COMPS, `${file}.js`), "utf8");

  const entry = {
    slug,
    file,
    name: slug === "button" ? "Button" : item.name,
    tag: item.tag,
    category,
    tier: item.orig ? "core" : item.pro ? "pro" : "extended",
    wide: !!item.wide,
    description: (item.how || "").replace(/\.$/, "").trim(),
    html:
      slug === "button"
        ? `<div class="inline-row"><anime-button data-demo="primary">Confirm</anime-button><anime-button variant="secondary">Cancel</anime-button></div>`
        : item.html,
    attrs: item.attrs || "",
    events: item.events || "",
    sizeBytes: Buffer.byteLength(jsSource, "utf8"),
  };
  byId.set(slug, entry);

  // Write individual CLI registry JSON
  fs.writeFileSync(
    path.join(PUBLIC_REG, `${slug}.json`),
    JSON.stringify(
      {
        name: entry.name,
        slug: entry.slug,
        tag: entry.tag,
        category: entry.category,
        files: [
          {
            path: `components/${entry.file}.js`,
            content: jsSource,
          },
        ],
        html: entry.html,
        attrs: entry.attrs,
        events: entry.events,
      },
      null,
      2
    ),
    "utf8"
  );
}

const components = Array.from(byId.values());
const registry = {
  version: "2.0.0",
  count: components.length,
  categories: CATEGORIES.map((c) => ({
    id: c.id,
    name: c.name,
    description: c.description,
    count: components.filter((x) => x.category === c.id).length,
  })),
  components,
};

fs.writeFileSync(path.join(SRC_DATA, "registry.json"), JSON.stringify(registry, null, 2), "utf8");
// A tiny generated copy of the headline counts keeps UI copy, metadata, and the CLI-in-UI in sync
// with the registry without shipping the full component manifest to every client component.
fs.writeFileSync(
  path.join(SRC_DATA, "counts.json"),
  JSON.stringify({ components: components.length, categories: CATEGORIES.length }, null, 2) + "\n",
  "utf8"
);
fs.writeFileSync(
  path.join(PUBLIC_REG, "index.json"),
  JSON.stringify(
    {
      version: registry.version,
      count: registry.count,
      categories: registry.categories,
      components: components.map(({ slug, name, tag, category, tier, description }) => ({
        slug,
        name,
        tag,
        category,
        tier,
        description,
      })),
    },
    null,
    2
  ),
  "utf8"
);

console.log(`Built registry: ${components.length} components across ${CATEGORIES.length} categories`);
console.log(`Component JS optimized: ${(rawBytes / 1024).toFixed(1)} KB -> ${(optBytes / 1024).toFixed(1)} KB`);
