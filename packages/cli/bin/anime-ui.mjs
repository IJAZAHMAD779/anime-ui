#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DEFAULT_REGISTRY = process.env.ANIME_UI_REGISTRY || "https://anime-ui.dev/registry";
const LOCAL_PUBLIC_REG = path.resolve(__dirname, "../../../public/registry");
const LOCAL_PUBLIC_UI = path.resolve(__dirname, "../../../public/anime-ui");

const c = {
  reset: "\x1b[0m",
  bold: "\x1b[1m",
  dim: "\x1b[2m",
  pink: "\x1b[35m",
  cyan: "\x1b[36m",
  green: "\x1b[32m",
  yellow: "\x1b[33m",
  red: "\x1b[31m",
};

function detectOutDir(cwd) {
  const cfgPath = path.join(cwd, "anime-ui.json");
  if (fs.existsSync(cfgPath)) {
    try {
      const cfg = JSON.parse(fs.readFileSync(cfgPath, "utf8"));
      if (cfg.outDir) return cfg.outDir;
    } catch {}
  }
  if (fs.existsSync(path.join(cwd, "next.config.ts")) || fs.existsSync(path.join(cwd, "next.config.mjs")) || fs.existsSync(path.join(cwd, "next.config.js"))) {
    return "public/anime-ui";
  }
  if (fs.existsSync(path.join(cwd, "public"))) {
    return "public/anime-ui";
  }
  return "anime-ui";
}

async function fetchJson(relPath, registryUrl) {
  const localFile = path.join(LOCAL_PUBLIC_REG, relPath);
  if (fs.existsSync(localFile)) {
    return JSON.parse(fs.readFileSync(localFile, "utf8"));
  }
  const url = `${registryUrl.replace(/\/$/, "")}/${relPath}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to fetch ${url} (${res.status})`);
  return res.json();
}

async function fetchCore(registryUrl) {
  const localCore = path.join(LOCAL_PUBLIC_UI, "core.js");
  if (fs.existsSync(localCore)) {
    return fs.readFileSync(localCore, "utf8");
  }
  const base = registryUrl.replace(/\/registry\/?$/, "");
  const res = await fetch(`${base}/anime-ui/core.js`);
  if (!res.ok) throw new Error(`Failed to fetch core.js (${res.status})`);
  return res.text();
}

function printHelp() {
  console.log(`
${c.pink}${c.bold}Anime UI CLI${c.reset} ${c.dim}v2.0.0 — 100 zero-dependency spring-physics Web Components${c.reset}

${c.bold}Usage:${c.reset}
  npx anime-ui init [--dir <path>]       Initialize Anime UI & install core.js
  npx anime-ui add <name...>             Add one or more components
  npx anime-ui list                      List all 100 components by category
  npx anime-ui --help                    Show this help message

${c.bold}Examples:${c.reset}
  npx anime-ui init
  npx anime-ui add button toggle modal
  npx anime-ui add kanban chart command
`);
}

async function cmdInit(args) {
  const cwd = process.cwd();
  const dirIdx = args.indexOf("--dir");
  const outDir = dirIdx !== -1 && args[dirIdx + 1] ? args[dirIdx + 1] : detectOutDir(cwd);
  const absOut = path.resolve(cwd, outDir);

  fs.mkdirSync(path.join(absOut, "components"), { recursive: true });
  const coreSrc = await fetchCore(DEFAULT_REGISTRY);
  fs.writeFileSync(path.join(absOut, "core.js"), coreSrc, "utf8");

  const cfgPath = path.join(cwd, "anime-ui.json");
  fs.writeFileSync(
    cfgPath,
    JSON.stringify({ outDir, registry: DEFAULT_REGISTRY, theme: "manga" }, null, 2) + "\n",
    "utf8"
  );

  console.log(`${c.green}✔${c.reset} Initialized ${c.bold}anime-ui.json${c.reset}`);
  console.log(`${c.green}✔${c.reset} Installed ${c.cyan}${outDir}/core.js${c.reset}`);
  console.log(`\nNext: run ${c.pink}npx anime-ui add button toggle${c.reset}`);
}

async function cmdAdd(args) {
  const slugs = args.filter((a) => !a.startsWith("-"));
  if (!slugs.length) {
    console.error(`${c.red}Error:${c.reset} Specify at least one component, e.g. ${c.cyan}npx anime-ui add button${c.reset}`);
    process.exit(1);
  }

  const cwd = process.cwd();
  const outDir = detectOutDir(cwd);
  const absOut = path.resolve(cwd, outDir);
  const compDir = path.join(absOut, "components");
  fs.mkdirSync(compDir, { recursive: true });

  // Ensure core.js exists
  const coreDest = path.join(absOut, "core.js");
  if (!fs.existsSync(coreDest)) {
    const coreSrc = await fetchCore(DEFAULT_REGISTRY);
    fs.writeFileSync(coreDest, coreSrc, "utf8");
    console.log(`${c.green}✔${c.reset} Installed ${c.cyan}${outDir}/core.js${c.reset}`);
  }

  for (const slug of slugs) {
    try {
      const data = await fetchJson(`${slug}.json`, DEFAULT_REGISTRY);
      for (const file of data.files) {
        const dest = path.join(absOut, file.path);
        fs.mkdirSync(path.dirname(dest), { recursive: true });
        fs.writeFileSync(dest, file.content, "utf8");
        console.log(`${c.green}✔${c.reset} Added ${c.bold}${data.name}${c.reset} → ${c.cyan}${outDir}/${file.path}${c.reset}`);
      }
      if (slug === "toggle") {
        const localSheet = path.join(LOCAL_PUBLIC_UI, "toggle-sheet.webp");
        if (fs.existsSync(localSheet)) {
          fs.copyFileSync(localSheet, path.join(absOut, "toggle-sheet.webp"));
          console.log(`${c.green}✔${c.reset} Copied ${c.cyan}${outDir}/toggle-sheet.webp${c.reset}`);
        }
      }
      console.log(`  ${c.dim}Usage:${c.reset} ${data.html}\n`);
    } catch (err) {
      console.error(`${c.red}✖${c.reset} Could not add "${slug}": ${err.message}`);
    }
  }
}

async function cmdList() {
  const index = await fetchJson("index.json", DEFAULT_REGISTRY);
  console.log(`\n${c.pink}${c.bold}Anime UI${c.reset} — ${index.count} Components across ${index.categories.length} Categories\n`);
  for (const cat of index.categories) {
    const items = index.components.filter((x) => x.category === cat.id);
    console.log(`${c.bold}${cat.name}${c.reset} ${c.dim}(${items.length})${c.reset}`);
    console.log(`  ${items.map((x) => c.cyan + x.slug + c.reset).join(c.dim + ", " + c.reset)}\n`);
  }
}

const [, , cmd, ...rest] = process.argv;
if (!cmd || cmd === "--help" || cmd === "-h") {
  printHelp();
} else if (cmd === "init") {
  await cmdInit(rest);
} else if (cmd === "add") {
  await cmdAdd(rest);
} else if (cmd === "list") {
  await cmdList();
} else {
  console.error(`${c.red}Unknown command:${c.reset} ${cmd}`);
  printHelp();
  process.exit(1);
}
