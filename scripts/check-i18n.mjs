import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const [en, id] = await Promise.all([
  readFile("i18n/locales/en.json", "utf8").then(JSON.parse),
  readFile("i18n/locales/id.json", "utf8").then(JSON.parse)
]);

function flatten(value, prefix = "", result = new Map()) {
  for (const [key, child] of Object.entries(value)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (child && typeof child === "object" && !Array.isArray(child)) flatten(child, path, result);
    else if (Array.isArray(child)) {
      child.forEach((item, index) => flatten(item, `${path}.${index}`, result));
    } else result.set(path, child);
  }
  return result;
}

const enMessages = flatten(en);
const idMessages = flatten(id);
assert.deepEqual([...idMessages.keys()].sort(), [...enMessages.keys()].sort(), "Locale message keys must match exactly");
for (const [key, value] of idMessages) {
  assert.equal(typeof value, "string", `Indonesian message ${key} must be a string`);
  assert.ok(value.trim().length > 0, `Indonesian message ${key} must not be empty`);
}
assert.ok(idMessages.get("seo.home.title") !== enMessages.get("seo.home.title"), "Localized SEO titles must differ");

const englishHtml = await readFile(".output/public/index.html", "utf8");
const indonesianHtml = await readFile(".output/public/id/index.html", "utf8");
assert.ok(englishHtml.includes("We turn ambitious ideas into intelligent software"), "English copy must be server-rendered");
assert.ok(indonesianHtml.includes("Kami mengubah gagasan ambisius menjadi perangkat lunak cerdas"), "Indonesian copy must be server-rendered");
assert.ok(englishHtml.includes('href="/@txufiknr"'), "English homepage must link directly to the founder portfolio");
assert.ok(indonesianHtml.includes('href="/id/@txufiknr"'), "Indonesian homepage must link directly to the localized founder portfolio");
assert.ok(indonesianHtml.includes("Rekayasa perangkat lunak"), "Indonesian capability copy must be present");
assert.ok(indonesianHtml.includes("Kalkulator Zakat"), "Indonesian product copy must be present");
const profileHtml = await readFile(".output/public/@txufiknr/index.html", "utf8");
const profileIdHtml = await readFile(".output/public/id/@txufiknr/index.html", "utf8");
assert.ok(profileHtml.includes("I build digital products"), "English portfolio introduction must be server-rendered");
assert.ok(profileIdHtml.includes("Saya membangun produk digital"), "Indonesian portfolio introduction must be server-rendered");
assert.ok(profileHtml.includes("SvelteKit") && profileHtml.includes("Hono RPC"), "Modern web and API stack must be visible");


console.log(`i18n checks passed: ${enMessages.size} matching locale messages and both localized HTML pages.`);
