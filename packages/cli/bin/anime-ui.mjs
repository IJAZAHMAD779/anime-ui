#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const pkg = JSON.parse(
  fs.readFileSync(path.resolve(__dirname, "..", "package.json"), "utf8")
);
const VERSION = pkg.version;

const DEFAULT_REGISTRY = (
  process.env.ANIME_UI_REGISTRY || "https://animeui-kit.vercel.app/registry"
).replace(/\/+$/, "");

// Installed npm package: <package>/assets/...
const PACKAGE_ASSETS = path.resolve(__dirname, "..", "assets");
const PACKAGE_REGISTRY = path.join(PACKAGE_ASSETS, "registry");
const PACKAGE_UI = path.join(PACKAGE_ASSETS, "anime-ui");

// Source checkout: <repo>/public/...
const REPO_ROOT = path.resolve(__dirname, "..", "..", "..");
const REPO_REGISTRY = path.join(REPO_ROOT, "public", "registry");
const REPO_UI = path.join(REPO_ROOT, "public", "anime-ui");

const useColor =
  Boolean(process.stdout.isTTY) &&
  !process.env.NO_COLOR &&
  process.env.TERM !== "dumb";
const colors = {
  reset: "\x1b[0m",
  bold: "\x1b[1m",
  dim: "\x1b[2m",
  pink: "\x1b[35m",
  cyan: "\x1b[36m",
  green: "\x1b[32m",
  yellow: "\x1b[33m",
  red: "\x1b[31m",
};
const c = Object.fromEntries(
  Object.entries(colors).map(([key, value]) => [key, useColor ? value : ""])
);

function detectOutDir(cwd) {
  const cfgPath = path.join(cwd, "anime-ui.json");
  if (fs.existsSync(cfgPath)) {
    try {
      const cfg = JSON.parse(fs.readFileSync(cfgPath, "utf8"));
      if (cfg.outDir) return cfg.outDir;
    } catch {
      // Fall through to framework detection.
    }
  }
  if (
    fs.existsSync(path.join(cwd, "next.config.ts")) ||
    fs.existsSync(path.join(cwd, "next.config.mjs")) ||
    fs.existsSync(path.join(cwd, "next.config.js"))
  ) {
    return "public/anime-ui";
  }
  if (fs.existsSync(path.join(cwd, "public"))) {
    return "public/anime-ui";
  }
  return "anime-ui";
}

function parseArgs(args) {
  let dir;
  const positionals = [];

  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === "--dir") {
      const value = args[i + 1];
      if (!value || value.startsWith("-")) {
        throw new Error("--dir requires a directory path");
      }
      dir = value;
      i += 1;
    } else if (!arg.startsWith("-")) {
      positionals.push(arg);
    }
  }

  return { dir, positionals };
}

function findFile(baseDir, ...parts) {
  const file = path.join(baseDir, ...parts);
  return fs.existsSync(file) && fs.statSync(file).isFile() ? file : null;
}

function localRegistryFile(relPath) {
  return (
    findFile(PACKAGE_REGISTRY, relPath) || findFile(REPO_REGISTRY, relPath)
  );
}

function localUiFile(fileName) {
  return findFile(PACKAGE_UI, fileName) || findFile(REPO_UI, fileName);
}

function remoteBase(registryUrl) {
  return registryUrl.replace(/\/+$/, "").replace(/\/registry$/, "");
}

async function request(url) {
  if (typeof fetch !== "function") {
    throw new Error(
      `This CLI needs the built-in fetch API. Use Node.js 18 or newer (current: ${process.version}).`
    );
  }

  let res;
  try {
    res = await fetch(url, { signal: AbortSignal.timeout(20_000) });
  } catch (err) {
    throw new Error(
      `Could not reach ${url}. Check your network, or run from a source checkout with the bundled registry. (${err.message})`
    );
  }

  if (!res.ok) {
    throw new Error(`Request failed: ${url} (HTTP ${res.status})`);
  }
  return res;
}

async function fetchJson(relPath, registryUrl) {
  const localFile = localRegistryFile(relPath);
  if (localFile) {
    return JSON.parse(fs.readFileSync(localFile, "utf8"));
  }

  const res = await request(`${registryUrl}/${relPath}`);
  return res.json();
}

async function fetchCore(registryUrl) {
  const localFile = localUiFile("core.js");
  if (localFile) {
    return fs.readFileSync(localFile, "utf8");
  }

  const res = await request(`${remoteBase(registryUrl)}/anime-ui/core.js`);
  return res.text();
}

async function fetchToggleSheet(registryUrl) {
  const localFile = localUiFile("toggle-sheet.webp");
  if (localFile) {
    return fs.readFileSync(localFile);
  }

  const res = await request(
    `${remoteBase(registryUrl)}/anime-ui/toggle-sheet.webp`
  );
  return Buffer.from(await res.arrayBuffer());
}

function printHelp() {
  console.log(`
${c.pink}${c.bold}Anime UI CLI${c.reset} ${c.dim}v${VERSION} — zero-dependency spring-physics Web Components${c.reset}

${c.bold}Usage:${c.reset}
  npx anime-ui-kit init [--dir <path>]   Initialize Anime UI & install core.js
  npx anime-ui-kit add <name...>         Add one or more components
  npx anime-ui-kit list                  List all components by category
  npx anime-ui-kit --version             Show the CLI version
  npx anime-ui-kit --help                Show this help message

${c.bold}Examples:${c.reset}
  npx anime-ui-kit init
  npx anime-ui-kit add button toggle modal
  npx anime-ui-kit add kanban chart command

${c.dim}In CI or an agent, use npx --yes anime-ui-kit ... to skip npm's install prompt.${c.reset}
${c.dim}The old "npx anime-ui" command belongs to an unrelated npm package; use anime-ui-kit instead.${c.reset}
`);
}

async function cmdInit(args) {
  const { dir } = parseArgs(args);
  const cwd = process.cwd();
  const outDir = dir || detectOutDir(cwd);
  const absOut = path.resolve(cwd, outDir);

  fs.mkdirSync(path.join(absOut, "components"), { recursive: true });
  const coreSrc = await fetchCore(DEFAULT_REGISTRY);
  fs.writeFileSync(path.join(absOut, "core.js"), coreSrc, "utf8");

  const cfgPath = path.join(cwd, "anime-ui.json");
  fs.writeFileSync(
    cfgPath,
    `${JSON.stringify(
      { outDir, registry: DEFAULT_REGISTRY, theme: "manga" },
      null,
      2
    )}\n`,
    "utf8"
  );

  console.log(`${c.green}✔${c.reset} Initialized ${c.bold}anime-ui.json${c.reset}`);
  console.log(
    `${c.green}✔${c.reset} Installed ${c.cyan}${outDir}/core.js${c.reset}`
  );
  console.log(
    `\nNext: run ${c.pink}npx anime-ui-kit add button toggle${c.reset}`
  );
}

async function cmdAdd(args) {
  const { dir, positionals: slugs } = parseArgs(args);
  if (!slugs.length) {
    throw new Error(
      `Specify at least one component, e.g. ${c.cyan}npx anime-ui-kit add button${c.reset}`
    );
  }

  const cwd = process.cwd();
  const outDir = dir || detectOutDir(cwd);
  const absOut = path.resolve(cwd, outDir);
  const compDir = path.join(absOut, "components");
  fs.mkdirSync(compDir, { recursive: true });

  const coreDest = path.join(absOut, "core.js");
  if (!fs.existsSync(coreDest)) {
    const coreSrc = await fetchCore(DEFAULT_REGISTRY);
    fs.writeFileSync(coreDest, coreSrc, "utf8");
    console.log(
      `${c.green}✔${c.reset} Installed ${c.cyan}${outDir}/core.js${c.reset}`
    );
  }

  let failures = 0;

  for (const slug of slugs) {
    if (!/^[a-z0-9][a-z0-9-]*$/.test(slug)) {
      console.error(`${c.red}✖${c.reset} Invalid component name: ${slug}`);
      failures += 1;
      continue;
    }

    try {
      const data = await fetchJson(`${slug}.json`, DEFAULT_REGISTRY);
      if (!Array.isArray(data.files)) {
        throw new Error("registry entry has no files");
      }

      for (const file of data.files) {
        const dest = path.join(absOut, file.path);
        fs.mkdirSync(path.dirname(dest), { recursive: true });
        fs.writeFileSync(dest, file.content, "utf8");
        console.log(
          `${c.green}✔${c.reset} Added ${c.bold}${data.name}${c.reset} → ${c.cyan}${outDir}/${file.path}${c.reset}`
        );
      }

      if (slug === "toggle") {
        const sheet = await fetchToggleSheet(DEFAULT_REGISTRY);
        fs.writeFileSync(path.join(absOut, "toggle-sheet.webp"), sheet);
        console.log(
          `${c.green}✔${c.reset} Copied ${c.cyan}${outDir}/toggle-sheet.webp${c.reset}`
        );
      }

      console.log(`  ${c.dim}Usage:${c.reset} ${data.html}\n`);
    } catch (err) {
      console.error(`${c.red}✖${c.reset} Could not add "${slug}": ${err.message}`);
      failures += 1;
    }
  }

  if (failures > 0) {
    process.exitCode = 1;
  }
}

async function cmdList() {
  const index = await fetchJson("index.json", DEFAULT_REGISTRY);
  console.log(
    `\n${c.pink}${c.bold}Anime UI${c.reset} — ${index.count} Components across ${index.categories.length} Categories\n`
  );
  for (const cat of index.categories) {
    const items = index.components.filter((x) => x.category === cat.id);
    console.log(`${c.bold}${cat.name}${c.reset} ${c.dim}(${items.length})${c.reset}`);
    console.log(
      `  ${items.map((x) => c.cyan + x.slug + c.reset).join(c.dim + ", " + c.reset)}\n`
    );
  }
}

async function main() {
  const [, , cmd, ...rest] = process.argv;

  if (!cmd || cmd === "--help" || cmd === "-h") {
    printHelp();
  } else if (cmd === "--version" || cmd === "-v") {
    console.log(VERSION);
  } else if (cmd === "init") {
    await cmdInit(rest);
  } else if (cmd === "add") {
    await cmdAdd(rest);
  } else if (cmd === "list") {
    await cmdList();
  } else {
    console.error(`${c.red}Unknown command:${c.reset} ${cmd}`);
    printHelp();
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(`${c.red}Error:${c.reset} ${err.message}`);
  process.exitCode = 1;
});
