#!/usr/bin/env node
/**
 * End-to-end smoke test for the published CLI artifact.
 *
 * Packs packages/cli, installs the tarball into an empty project, then runs
 * init/add/list with an intentionally unreachable registry URL. That proves
 * the bundled assets — not the network — make the CLI work.
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");
const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), "anime-ui-cli-"));

function run(command, args, options = {}) {
  return execFileSync(command, args, {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
    ...options,
  });
}

function assertFile(file) {
  if (!fs.existsSync(file)) {
    throw new Error(`Expected generated file is missing: ${file}`);
  }
}

try {
  const packDir = path.join(tempRoot, "pack");
  fs.mkdirSync(packDir, { recursive: true });

  const packOutput = run("npm", [
    "pack",
    path.join(repoRoot, "packages", "cli"),
    "--pack-destination",
    packDir,
  ]);
  const tarball = fs
    .readdirSync(packDir)
    .find((name) => name.endsWith(".tgz"));
  if (!tarball) {
    throw new Error(`npm pack did not produce a tarball:\n${packOutput}`);
  }

  const project = path.join(tempRoot, "project");
  fs.mkdirSync(project, { recursive: true });
  run("npm", ["init", "-y"], { cwd: project });
  run(
    "npm",
    [
      "install",
      "--no-audit",
      "--no-fund",
      "--ignore-scripts",
      path.join(packDir, tarball),
    ],
    { cwd: project }
  );

  const cli = path.join(
    project,
    "node_modules",
    "anime-ui-kit",
    "bin",
    "anime-ui.mjs"
  );
  const installedBin = path.join(
    project,
    "node_modules",
    ".bin",
    "anime-ui-kit"
  );
  assertFile(installedBin);
  const assets = path.join(
    project,
    "node_modules",
    "anime-ui-kit",
    "assets"
  );
  assertFile(path.join(assets, "registry", "index.json"));
  assertFile(path.join(assets, "anime-ui", "core.js"));
  assertFile(path.join(assets, "anime-ui", "toggle-sheet.webp"));

  const env = {
    ...process.env,
    ANIME_UI_REGISTRY: "https://127.0.0.1:9/registry",
    NO_COLOR: "1",
  };

  const version = run(installedBin, ["--version"], {
    cwd: project,
    env,
  }).trim();
  if (!/^\d+\.\d+\.\d+$/.test(version)) {
    throw new Error(`Unexpected CLI version output: ${version}`);
  }

  const help = run(process.execPath, [cli, "--help"], { cwd: project, env });
  if (!help.includes("npx anime-ui-kit init")) {
    throw new Error("CLI help does not advertise the anime-ui-kit command");
  }

  run(process.execPath, [cli, "init"], { cwd: project, env });
  run(process.execPath, [cli, "add", "button", "toggle"], {
    cwd: project,
    env,
  });
  const list = run(process.execPath, [cli, "list"], { cwd: project, env });
  const expectedCount = JSON.parse(
    fs.readFileSync(path.join(repoRoot, "public", "registry", "index.json"), "utf8")
  ).count;
  if (!list.includes(`${expectedCount} Components`)) {
    throw new Error("CLI list did not read the bundled registry");
  }

  assertFile(path.join(project, "anime-ui.json"));
  assertFile(path.join(project, "anime-ui", "core.js"));
  assertFile(path.join(project, "anime-ui", "components", "button.js"));
  assertFile(path.join(project, "anime-ui", "components", "toggle.js"));
  assertFile(path.join(project, "anime-ui", "toggle-sheet.webp"));

  const config = JSON.parse(
    fs.readFileSync(path.join(project, "anime-ui.json"), "utf8")
  );
  if (config.outDir !== "anime-ui") {
    throw new Error(`Unexpected outDir in anime-ui.json: ${config.outDir}`);
  }
  if (!config.registry.startsWith("https://")) {
    throw new Error(`Invalid registry in anime-ui.json: ${config.registry}`);
  }

  console.log(
    `CLI smoke test passed: anime-ui-kit@${version}, offline init/add/list, ${expectedCount} components.`
  );
} finally {
  fs.rmSync(tempRoot, { recursive: true, force: true });
}
