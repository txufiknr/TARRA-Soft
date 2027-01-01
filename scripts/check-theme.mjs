import { existsSync, readFileSync } from "node:fs";

const read = (path) => readFileSync(path, "utf8");
const tokens = read("app/assets/css/tokens.css");
const base = read("app/assets/css/base.css");
const overrides = read("app/assets/css/theme-overrides.css");
const motion = read("app/assets/css/motion.css");
const nuxt = read("nuxt.config.ts");
const switcher = read("app/components/layout/ThemeSwitcher.vue");
const scene = read("app/components/scenes/HeroVisualScene.vue");
const english = JSON.parse(read("i18n/locales/en.json"));
const indonesian = JSON.parse(read("i18n/locales/id.json"));

const required = [
  "--color-canvas", "--color-canvas-raised", "--color-surface", "--color-surface-raised",
  "--color-text-primary", "--color-text-secondary", "--color-text-muted", "--color-border",
  "--color-border-strong", "--color-accent-primary", "--color-accent-secondary", "--color-focus",
  "--color-selection-background", "--color-selection-foreground", "--color-success",
  "--color-warning", "--color-danger", "--color-info", "--scene-particle", "--scene-grid"
];
const darkBlock = tokens.match(/:root\s*\{([\s\S]*?)\n\}/)?.[1] ?? "";
const lightBlock = tokens.match(/:root\[data-theme="light"\]\s*\{([\s\S]*?)\n\}/)?.[1] ?? "";
for (const [name, block] of [["dark", darkBlock], ["light", lightBlock]]) {
  const missing = required.filter((token) => !block.includes(token));
  if (missing.length) {
    console.error(`${name} theme is missing semantic tokens:`, missing.join(", "));
    process.exitCode = 1;
  }
}
const lightStickyHeader = overrides.match(/:root\[data-theme="light"\]\s+\.site-header-scrolled\s*\{([\s\S]*?)\}/)?.[1] ?? "";
const agentStyles = read("app/assets/css/agent.css");
const lightAgentFacts = overrides.match(/:root\[data-theme="light"\]\s+\.agent-facts>div\s*\{([^}]*)\}/)?.[1] ?? "";
if (!lightAgentFacts.includes("background:transparent") || !lightAgentFacts.includes("border-color:var(--color-border)")) {
  console.error("Agent facts must remain transparent with a semantic separator in light theme.");
  process.exitCode = 1;
}
if (!/\.site-header-agent\s*\{[^}]*background:\s*var\(--color-canvas\)/s.test(agentStyles)) {
  console.error("Agent header background must use the active canvas token in both themes.");
  process.exitCode = 1;
}
if (!lightStickyHeader.includes("var(--color-canvas)") || !lightStickyHeader.includes("var(--color-divider)")) {
  console.error("Scrolled header is missing light-theme surface and divider tokens.");
  process.exitCode = 1;
}
if (!tokens.includes(':root[data-theme="dark"]')) {
  console.error("Explicit dark theme selector is missing.");
  process.exitCode = 1;
}
if (!nuxt.includes("theme-preference-bootstrap") || !nuxt.includes("tarra-theme-preference")) {
  console.error("Pre-paint theme preference bootstrap is missing.");
  process.exitCode = 1;
}
if (!base.includes("prefers-reduced-motion") || !overrides.includes("prefers-reduced-motion")) {
  console.error("Reduced-motion theme transition fallback is missing.");
  process.exitCode = 1;
}
if (!switcher.includes("startViewTransition") || !switcher.includes("cyclePreference")) {
  console.error("Theme switcher transition or preference cycle is missing.");
  process.exitCode = 1;
}
if (!scene.includes('window.addEventListener("tarra-theme-change"') || !scene.includes('window.removeEventListener("tarra-theme-change"')) {
  console.error("Hero scene theme listener is missing or not cleaned up.");
  process.exitCode = 1;
}
const heroThemeStart = scene.indexOf("const onThemeChange = (event: Event) => {");
const heroThemeEnd = scene.indexOf(
  '    window.addEventListener("tarra-theme-change", onThemeChange);',
  heroThemeStart
);
const heroThemeBlock = heroThemeStart >= 0 && heroThemeEnd > heroThemeStart
  ? scene.slice(heroThemeStart, heroThemeEnd)
  : "";
if (!heroThemeBlock) {
  console.error("Hero theme-change handler could not be isolated for validation.");
  process.exitCode = 1;
}
if (!heroThemeBlock.includes("applyGradient(geometry, colors.start, colors.end)") || !heroThemeBlock.includes("materials[0].color.setHex(colors.side)") || !heroThemeBlock.includes("materials[1].emissiveIntensity = lightMode ? 0.13 : 0.16")) {
  console.error("Hero ribbon must apply a complete theme-specific gradient, edge, and lighting palette.");
  process.exitCode = 1;
}
if (!scene.includes("backFold: { start: 0x8b5cf6, end: 0x818cf8, side: 0x6d28d9 }") || !scene.includes("frontFold: { start: 0xa855f7, end: 0x60a5fa, side: 0x4f46e5 }") || !scene.includes("top: { start: 0xc084fc, end: 0x60a5fa, side: 0x6b4bc6 }")) {
  console.error("Light theme must use a bright, saturated purple-blue ribbon palette.");
  process.exitCode = 1;
}
if (!heroThemeBlock.includes("materials[1].emissiveIntensity = lightMode ? 0.13 : 0.16") || !heroThemeBlock.includes("hemisphere.intensity = 1.05") || !heroThemeBlock.includes("violetLight.intensity = lightMode ? 1.9 : 2.1")) {
  console.error("Light-theme hero lighting must preserve colour saturation rather than dimming the mark.");
  process.exitCode = 1;
}
if (!scene.includes("vertexColors: true") || !scene.includes("start: 0x6420d8, end: 0x087cff") || !scene.includes("start: 0x7900df, end: 0x087cff")) {
  console.error("Dark theme must retain its original multi-colour purple-to-blue vertex gradients.");
  process.exitCode = 1;
}
if (!motion.includes('.ribbon-fallback {\n  overflow: visible;\n  opacity: 0;') || !motion.includes('.ribbon-stage[data-webgl="unavailable"] .ribbon-fallback') || !motion.includes('.ribbon-stage[data-webgl="context-lost"] .ribbon-fallback')) {
  console.error("The static hero mark must stay hidden until WebGL is unavailable.");
  process.exitCode = 1;
}
const reducedMotionFallback = motion.match(/@media \(prefers-reduced-motion: reduce\)[\s\S]*?\.ribbon-stage \.ribbon-fallback \{([^}]*)\}/)?.[1] ?? "";
if (!reducedMotionFallback.includes("opacity: .88 !important") || !reducedMotionFallback.includes("transform: scale(.96)") || !motion.includes('.ribbon-stage .ribbon-canvas {\n    opacity: 0 !important;')) {
  console.error("Reduced motion must show only the static SVG hero mark.");
  process.exitCode = 1;
}
if (overrides.includes('.hero-visual-scene[data-webgl="loading"] .ribbon-fallback')) {
  console.error("Hero fallback visibility must be theme-independent and live in shared motion styles.");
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

const generatedRoutes = [
  ".output/public/index.html",
  ".output/public/id/index.html",
  ".output/public/agent/index.html",
  ".output/public/id/agent/index.html",
  ".output/public/concepts/afterimage/index.html",
  ".output/public/privacy/dhikr-counter/index.html",
  ".output/public/terms/dhikr-counter/index.html",
  ".output/public/privacy/quran-recite/index.html",
  ".output/public/terms/quran-recite/index.html",
  ".output/public/privacy/qibla-locator/index.html",
  ".output/public/terms/qibla-locator/index.html",
  ".output/public/privacy/adhan-alarm/index.html",
  ".output/public/terms/adhan-alarm/index.html",
  ".output/public/privacy/zakat-calculator/index.html",
  ".output/public/terms/zakat-calculator/index.html",
  ".output/public/@txufiknr/index.html",
  ".output/public/id/@txufiknr/index.html"
];
for (const route of generatedRoutes) {
  if (!existsSync(route)) {
    console.error(`Expected prerendered route is missing: ${route}`);
    process.exitCode = 1;
    continue;
  }
  if (!read(route).includes("tarra-theme-preference")) {
    console.error(`Theme bootstrap is missing from generated route: ${route}`);
    process.exitCode = 1;
  }
}
if (!process.exitCode) console.log(`Theme contract verified: ${required.length} tokens in both palettes, preference bootstrap, scene lifecycle, reduced motion, EN/ID labels, and ${generatedRoutes.length} prerendered routes.`);
