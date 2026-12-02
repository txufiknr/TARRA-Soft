import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

const output = resolve(".output/public");
const [en, id, robots, sitemap, pageSource, switchSource, switchStyles] = await Promise.all([
  readFile(resolve(output, "agent/index.html"), "utf8"),
  readFile(resolve(output, "id/agent/index.html"), "utf8"),
  readFile(resolve(output, "robots.txt"), "utf8"),
  readFile(resolve(output, "sitemap.xml"), "utf8"),
  readFile("app/pages/agent.vue", "utf8"),
  readFile("app/components/layout/SiteHeader.vue", "utf8"),
  readFile("app/assets/css/agent.css", "utf8")
]);
const siteUrl = (process.env.NUXT_PUBLIC_SITE_URL || "https://tarra-soft.vercel.app").replace(/\/+$/, "");

function tags(html, selector) {
  return (html.match(/<link\b[^>]*>/gi) || []).filter(selector);
}
function attr(tag, name) {
  return tag.match(new RegExp("(?:^|\\s)" + name + '="([^"]*)"', "i"))?.[1] ?? "";
}
function assertAgent(html, { lang, path, bodyText, humanHref, agentHref, otherLocaleHref }) {
  assert.match(html, new RegExp('<html[^>]*\\blang="' + lang + '"', "i"));
  const robotsTags = html.match(/<meta\b[^>]*name="robots"[^>]*>/gi) || [];
  assert.equal(robotsTags.length, 1, "Agent page must emit exactly one robots directive");
  assert.match(robotsTags[0], /content="noindex,follow"/i);
  assert.match(html, /property="og:image"/i, "Agent page must use a branded social image");
  assert.match(html, /name="twitter:image"/i, "Agent page must include a Twitter image");
  const canonicalTags = tags(html, tag => /\brel="canonical"/i.test(tag));
  assert.equal(canonicalTags.length, 1, "Agent page must emit exactly one canonical");
  assert.equal(attr(canonicalTags[0], "href"), siteUrl + path, "Agent canonical must be self-referencing");
  const alternateTags = tags(html, tag => /\brel="alternate"/i.test(tag) && /\bhreflang=/i.test(tag));
  assert.equal(alternateTags.length, 0, "Noindex Agent pages must not join the indexable hreflang cluster");
  assert.ok(html.includes(bodyText), "Agent core content must be server-rendered");
  assert.equal((html.match(/<h1\b/gi) || []).length, 1, "Agent page must have one H1");
  assert.match(html, /aria-label="(?:Choose audience view|Pilih tampilan audiens)"/i);
  assert.match(html, /aria-current="page"/i);
  assert.ok(html.includes('hreflang="en"'), "English locale link must be present");
  assert.ok(html.includes('hreflang="id-ID"'), "Indonesian locale link must be present");
  assert.ok(html.includes(humanHref), "Human audience link must point to the same locale homepage");
  assert.ok(html.includes(agentHref), "Agent audience link must point to the same locale Agent route");
  assert.ok(html.includes(otherLocaleHref), "Language switch must preserve Agent mode across locales");
  assert.ok(html.includes("github.com/txufiknr/TARRA-Soft"), "Official company repository link must be present");
  assert.ok(html.includes("app.tarrapos.id/login"), "TarraPOS link must match the company homepage destination");
  for (const appId of ["com.tarra.tasbih", "com.tarra.muslimdigest", "com.tarra.alquran", "com.tarra.zakat"]) {
    assert.ok(html.includes(appId), "Product links must match the destinations published on the Human homepage");
  }
  assert.doesNotMatch(html, /VERIFIED_|CONFIRM CURRENT/i, "No draft placeholders may be published");
  assert.doesNotMatch(html, /<canvas\b/i, "Agent route must not render the WebGL scene");
}

assertAgent(en, { lang: "en", path: "/agent", bodyText: "An independent technology studio building intelligent software", humanHref: 'href="/"', agentHref: 'href="/agent"', otherLocaleHref: 'href="/id/agent"' });
assertAgent(id, { lang: "id-ID", path: "/id/agent", bodyText: "Studio teknologi independen yang membangun perangkat lunak cerdas", humanHref: 'href="/id"', agentHref: 'href="/id/agent"', otherLocaleHref: 'href="/agent"' });

assert.match(robots, /User-agent:\s*\*/i);
assert.match(robots, /Allow:\s*\//i);
assert.doesNotMatch(robots, /Disallow:\s*\/(?:id\/)?agent/i, "Agent routes must remain fetchable so crawlers can read noindex");
assert.ok(!sitemap.includes("/agent"), "Agent routes must remain outside the sitemap");
assert.ok(!sitemap.includes("/id/agent"), "Localized Agent routes must remain outside the sitemap");
assert.doesNotMatch(pageSource, /from ["'][^"']*(?:creative\/|HeroVisualScene|three|gsap)/i, "Agent page must not import the cinematic scene or animation runtime");
assert.match(switchSource, /data-audience-switch/);
assert.match(switchStyles, /\.audience-switch/);
assert.match(switchStyles, /@media\(max-width:760px\)/);
assert.doesNotMatch(switchStyles, /\.audience-switch[^{}]*\{[^}]*display:\s*none/i, "Audience switch must not be hidden on mobile");

console.log("Human / Agent checks passed: SSR, locale-preserving navigation, self-canonical, noindex, no hreflang, crawlability, sitemap exclusion, approved destinations, no WebGL imports, and mobile switch styling.");
