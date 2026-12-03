import { readFileSync } from "node:fs";

const tokens = readFileSync("app/assets/css/tokens.css", "utf8");
const english = JSON.parse(readFileSync("i18n/locales/en.json", "utf8"));
const indonesian = JSON.parse(readFileSync("i18n/locales/id.json", "utf8"));

const required = [
  "--color-canvas", "--color-canvas-raised", "--color-surface", "--color-surface-raised",
  "--color-text-primary", "--color-text-secondary", "--color-text-muted", "--color-border",
  "--color-border-strong", "--color-accent-primary", "--color-accent-secondary", "--color-focus",
  "--color-selection-background", "--color-selection-foreground", "--color-success",
  "--color-warning", "--color-danger", "--color-info", "--scene-particle", "--scene-grid"
];

const lightBlock = tokens.match(/:root\[data-theme="light"\]\s*\{([\s\S]*?)\n\}/)?.[1] ?? "";
const missing = required.filter((token) => !lightBlock.includes(token));
if (missing.length) {
  console.error("Light theme is missing semantic tokens:", missing.join(", "));
  process.exitCode = 1;
}
if (!tokens.includes(':root[data-theme="dark"]')) {
  console.error("Explicit dark theme selector is missing.");
  process.exitCode = 1;
}
if (!english.site?.theme || !indonesian.site?.theme) {
  console.error("Theme preference translations are missing.");
  process.exitCode = 1;
}
for (const key of ["system", "light", "dark", "nextSystem", "nextLight", "nextDark"]) {
  if (!english.site.theme[key] || !indonesian.site.theme[key]) {
    console.error(`Theme translation "${key}" is missing in one locale.`);
    process.exitCode = 1;
  }
}
if (!process.exitCode) console.log(`Theme contract verified: ${required.length} semantic tokens and EN/ID labels.`);
