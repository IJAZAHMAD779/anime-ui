#!/usr/bin/env node
/**
 * Build the runtime payload that ships inside the npm tarball.
 *
 * The CLI must work in an empty project with no clone and no network, so the
 * registry and the two runtime files are copied into the package before pack.
 * Run automatically by `prepack` (and therefore by `npm pack` / `npm publish`).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const packageDir = path.resolve(__dirname, "..");
const repoRoot = path.resolve(packageDir, "..", "..");
const assetsDir = path.join(packageDir, "assets");

const sources = {
  registry: path.join(repoRoot, "public", "registry"),
  core: path.join(repoRoot, "public", "anime-ui", "core.js"),
  toggleSheet: path.join(repoRoot, "public", "anime-ui", "toggle-sheet.webp"),
  license: path.join(repoRoot, "LICENSE"),
};

for (const [label, file] of Object.entries(sources)) {
  if (!fs.existsSync(file)) {
    throw new Error(`Cannot bundle CLI assets: missing ${label} at ${file}`);
  }
}

const index = JSON.parse(
  fs.readFileSync(path.join(sources.registry, "index.json"), "utf8")
);
if (!index.count || !Array.isArray(index.components)) {
  throw new Error("Cannot bundle CLI assets: public/registry/index.json is not a valid index");
}
if (index.count < 1) {
  throw new Error("Cannot bundle CLI assets: registry contains no components");
}

fs.rmSync(assetsDir, { recursive: true, force: true });
fs.mkdirSync(path.join(assetsDir, "anime-ui"), { recursive: true });

fs.cpSync(sources.registry, path.join(assetsDir, "registry"), {
  recursive: true,
});
fs.copyFileSync(sources.core, path.join(assetsDir, "anime-ui", "core.js"));
fs.copyFileSync(
  sources.toggleSheet,
  path.join(assetsDir, "anime-ui", "toggle-sheet.webp")
);
fs.copyFileSync(sources.license, path.join(packageDir, "LICENSE"));

const componentFiles = fs
  .readdirSync(path.join(assetsDir, "registry"))
  .filter((name) => name.endsWith(".json")).length;

console.log(
  `Bundled CLI assets: ${index.count} components (${componentFiles} registry files), core.js, toggle-sheet.webp`
);
