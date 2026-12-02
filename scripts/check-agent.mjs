import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

const output = resolve(".output/public");
const en = await readFile(resolve(output, "agent/index.html"), "utf8");
const id = await readFile(resolve(output, "id/agent/index.html"), "utf8");
const robots = await readFile(resolve(output, "robots.txt"), "utf8");
const sitemap = await readFile(resolve(output, "sitemap.xml"), "utf8");

function assertAgent(html, { lang, title, bodyText }) {
  assert.match(html, new RegExp(`<html[^>]*\\blang="${lang}"`, "i"));
  assert.match(html, /<meta[^>]+name="robots"[^>]+content="noindex,follow"/i);
  assert.match(html, /<link[^>]+rel="canonical"/i, "Agent page must retain its own canonical URL");
  assert.match(html, new RegExp(`<title>[^<]*${title}[^<]*</title>`, "i"));
  assert.ok(html.includes(bodyText), "Agent core content must be server-rendered");
  assert.match(html, /Choose audience view|Pilih tampilan audiens/i);
  assert.match(html, /aria-current="page"/i);
  assert.match(html, /github.com\\/txufiknr\\/TARRA-Soft/i);
  assert.doesNotMatch(html, /VERIFIED_[A-Z_]+|\\[CONFIRM[^\\]]*\\]/i, "No publication placeholders may remain");
  assert.doesNotMatch(html, /<script[^>]+src="[^"]*(?:three|gsap)[^"]*"/i, "Agent route must not load WebGL or motion bundles");
  assert.doesNotMatch(html, /hreflang=/i, "Noindex Agent pages must not join the indexable hreflang cluster");
}

assertAgent(en, { lang: "en", title: "TARRA Soft", bodyText: "An independent technology studio building intelligent software" });
assertAgent(id, { lang: "id-ID", title: "TARRA Soft", bodyText: "Studio teknologi independen yang membangun perangkat lunak cerdas" });
assert.match(robots, /Allow:\\s*\\//);
assert.ok(!sitemap.includes("/agent"), "Agent routes must remain outside the sitemap");
assert.ok(!sitemap.includes("/id/agent"), "Localized Agent routes must remain outside the sitemap");

console.log("Human / Agent checks passed: localized SSR routes, noindex, canonical, no hreflang, sitemap exclusion, and factual links.");
