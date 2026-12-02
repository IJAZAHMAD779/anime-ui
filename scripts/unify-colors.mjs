import fs from "node:fs";
import path from "node:path";

const DIR = path.join(process.cwd(), "components");
const files = fs.readdirSync(DIR).filter((f) => f.endsWith(".js"));

let changedCount = 0;

for (const file of files) {
  const fullPath = path.join(DIR, file);
  const raw = fs.readFileSync(fullPath, "utf8");

  // Preserve embedded core block untouched
  const coreMatch = raw.match(/\/\/ >>> sakuga core[\s\S]*?\/\/ <<< sakuga core\r?\n?/);
  const coreBlock = coreMatch ? coreMatch[0] : "";
  const placeholder = "___SAKUGA_CORE_PLACEHOLDER___";
  let code = coreBlock ? raw.replace(coreBlock, placeholder) : raw;

  const before = code;

  // 1. JS canvas/option string replacements (outside CSS)
  if (file !== "color.js" && file !== "gradient.js") {
    code = code
      .replace(/(['"])#ff5fa8\1/gi, "fx.P.accent")
      .replace(/(['"])#8f8df7\1/gi, "fx.P.accent")
      .replace(/(['"])#b8b3ff\1/gi, "fx.P.shade")
      .replace(/(['"])#5a4fd8\1/gi, "fx.P.line")
      .replace(/(['"])#1d1a4a\1/gi, "fx.P.ink");
  }

  // 2. CSS / SVG attribute hex replacements
  code = code
    .replace(/#f4f3fc\b/gi, "var(--sk-surf, #f4f6fa)")
    .replace(/#f9f8ff\b/gi, "var(--sk-surf, #f4f6fa)")
    .replace(/#eceaf9\b/gi, "var(--sk-surf-2, #eaeef5)")
    .replace(/#ece9ff\b/gi, "var(--sk-surf-2, #eaeef5)")
    .replace(/#dcdaf0\b/gi, "var(--sk-track, #d0d7e3)")
    .replace(/#c9cbe0\b/gi, "var(--sk-track, #d0d7e3)")
    .replace(/#ffe8f3\b/gi, "var(--sk-acc-soft, rgba(255, 85, 18, 0.14))")
    .replace(/#fff6fa\b/gi, "var(--sk-acc-soft, rgba(255, 85, 18, 0.1))");

  if (file !== "alert.js" && file !== "diff.js") {
    code = code.replace(/#ffe0ec\b/gi, "var(--sk-acc-soft, rgba(255, 85, 18, 0.14))");
  }

  if (file !== "color.js" && file !== "gradient.js") {
    code = code
      .replace(/#1d1a4a\b/gi, "var(--sk-ink, #111418)")
      .replace(/#ff5fa8\b/gi, "var(--sk-acc, #ff5512)")
      .replace(/#8f8df7\b/gi, "var(--sk-pri, #ff5512)")
      .replace(/#b8b3ff\b/gi, "var(--sk-soft, #b8c7e0)")
      .replace(/#5a4fd8\b/gi, "var(--sk-ink, #111418)");
  }

  if (code !== before) {
    changedCount++;
    const final = coreBlock ? code.replace(placeholder, coreBlock) : code;
    fs.writeFileSync(fullPath, final, "utf8");
  }
}

console.log(`Updated ${changedCount} component files with unified CSS/FX theme tokens.`);
