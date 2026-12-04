import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

const output = resolve(".output/public");
const siteUrl = (process.env.NUXT_PUBLIC_SITE_URL || "https://tarra-soft.vercel.app").replace(/\/+$/, "");
const en = await readFile(resolve(output, "@txufiknr/index.html"), "utf8");
const id = await readFile(resolve(output, "id/@txufiknr/index.html"), "utf8");

function canonical(html) {
  const tags = html.match(/<link\b[^>]*rel="canonical"[^>]*>/gi) || [];
  assert.equal(tags.length, 1, "Portfolio page must have exactly one canonical");
  return tags[0].match(/\bhref="([^"]+)"/i)?.[1] ?? "";
}

assert.match(en, /<html[^>]*\blang="en"/i);
assert.match(id, /<html[^>]*\blang="id-ID"/i);
assert.equal(canonical(en), siteUrl + "/@txufiknr");
assert.equal(canonical(id), siteUrl + "/id/@txufiknr");
assert.match(en, /Taufik Nur Rahmanda/);
assert.match(id, /Taufik Nur Rahmanda/);
assert.match(en, /Software engineer/);
assert.match(id, /Saya membangun produk digital/);
assert.match(en, /SvelteKit/);
assert.match(en, /Hono RPC/);
assert.match(id, /Hono RPC/);
assert.match(en, /id="ecosystem"/);
assert.match(en, /id="capabilities"/);
assert.match(en, /id="beliefs"/);
assert.match(en, /id="contact"/);
const pageSource = await readFile("app/pages/profile.vue", "utf8");
const motionStyles = await readFile("app/assets/css/portfolio.css", "utf8");
assert.match(en, /portfolio-work-stage/);
assert.match(pageSource, /portfolio-work-stage--pinned/);
assert.ok(pageSource.includes("gsap.matchMedia("));
assert.match(pageSource, /prefers-reduced-motion/);
assert.ok(motionStyles.includes("@media(prefers-reduced-motion:reduce)"));
assert.match(en, /sameAs/);
assert.match(id, /ProfilePage/);
assert.match(en, /property="og:image"/i);
assert.ok(en.includes(siteUrl + "/portfolio-og.svg"));
assert.ok(id.includes(siteUrl + "/portfolio-og.svg"));
assert.match(en, /index,follow/i);
assert.match(id, /index,follow/i);
assert.doesNotMatch(en, /VERIFIED_|CONFIRM CURRENT|TODO:/i);
assert.doesNotMatch(id, /VERIFIED_|CONFIRM CURRENT|TODO:/i);

const sitemap = await readFile(resolve(output, "sitemap.xml"), "utf8");
assert.ok(sitemap.includes(siteUrl + "/@txufiknr"), "English profile must appear in the sitemap");
assert.ok(sitemap.includes(siteUrl + "/id/@txufiknr"), "Indonesian profile must appear in the sitemap");

console.log("Portfolio checks passed: bilingual route, localized SSR content, canonical URLs, SEO metadata, structured data, section anchors and sitemap.");
