import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";
import { resolve } from "node:path";

const output = resolve(".output/public");
const siteUrl = (process.env.NUXT_PUBLIC_SITE_URL || "https://tarra-soft.vercel.app").replace(/\/+$/, "");
const indexHtml = await readFile(resolve(output, "index.html"), "utf8");
const robots = await readFile(resolve(output, "robots.txt"), "utf8");
const sitemap = await readFile(resolve(output, "sitemap.xml"), "utf8");
const afterimageHtml = await readFile(resolve(output, "concepts/afterimage/index.html"), "utf8");
const canonical = new URL("/", `${siteUrl}/`).toString();
const sitemapUrl = new URL("/sitemap.xml", `${siteUrl}/`).toString();

assert.match(indexHtml, /rel="canonical"/i, "Homepage must render a canonical link");
assert.match(indexHtml, /index,follow/i, "Production homepage must be indexable");
assert.match(afterimageHtml, /noindex,follow/i, "Afterimage must remain noindex");
assert.ok(indexHtml.includes(canonical), `Homepage canonical must be ${canonical}`);
assert.match(indexHtml, /property="og:image"/i, "Homepage must render an Open Graph image");
assert.match(indexHtml, /name="twitter:image"/i, "Homepage must render a Twitter image");
assert.match(indexHtml, /application\/ld\+json/i, "Homepage must render JSON-LD");

const jsonLdMatch = indexHtml.match(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/i);
assert.ok(jsonLdMatch, "A JSON-LD script must be present");
const structuredData = JSON.parse(jsonLdMatch[1]);
assert.ok(structuredData["@graph"]?.some((item) => item["@type"] === "Organization" && item.name === "TARRA Soft"));
assert.ok(structuredData["@graph"]?.some((item) => item["@type"] === "WebSite"));

assert.match(robots, /User-agent:\s*\*/);
assert.match(robots, /Allow:\s*\//);
assert.ok(robots.includes(sitemapUrl), "Production robots.txt must declare the sitemap");
assert.ok(sitemap.includes(canonical), "Production sitemap must contain the homepage canonical");
assert.ok(!sitemap.includes("/concepts/afterimage"), "Noindex concept routes must not appear in the sitemap");
await access(resolve(output, "og-image.svg"));

console.log("SEO artifact checks passed: canonical, social metadata, JSON-LD, robots, sitemap and OG image.");
