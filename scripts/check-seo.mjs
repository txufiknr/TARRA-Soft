import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";
import { resolve } from "node:path";

const output = resolve(".output/public");
const siteUrl = (process.env.NUXT_PUBLIC_SITE_URL || "https://tarra-soft.vercel.app").replace(/\/+$/, "");
const englishHtml = await readFile(resolve(output, "index.html"), "utf8");
const indonesianHtml = await readFile(resolve(output, "id/index.html"), "utf8");
const afterimageHtml = await readFile(resolve(output, "concepts/afterimage/index.html"), "utf8");
const profileHtml = await readFile(resolve(output, "@txufiknr/index.html"), "utf8");
const profileIdHtml = await readFile(resolve(output, "id/@txufiknr/index.html"), "utf8");
const privacyHtml = await readFile(resolve(output, "privacy/dhikr-counter/index.html"), "utf8");
const termsHtml = await readFile(resolve(output, "terms/dhikr-counter/index.html"), "utf8");
const quranPrivacyHtml = await readFile(resolve(output, "privacy/quran-recite/index.html"), "utf8");
const quranTermsHtml = await readFile(resolve(output, "terms/quran-recite/index.html"), "utf8");
const qiblaPrivacyHtml = await readFile(resolve(output, "privacy/qibla-locator/index.html"), "utf8");
const qiblaTermsHtml = await readFile(resolve(output, "terms/qibla-locator/index.html"), "utf8");
const adhanPrivacyHtml = await readFile(resolve(output, "privacy/adhan-alarm/index.html"), "utf8");
const adhanTermsHtml = await readFile(resolve(output, "terms/adhan-alarm/index.html"), "utf8");
const zakatPrivacyHtml = await readFile(resolve(output, "privacy/zakat-calculator/index.html"), "utf8");
const zakatTermsHtml = await readFile(resolve(output, "terms/zakat-calculator/index.html"), "utf8");
const robots = await readFile(resolve(output, "robots.txt"), "utf8");
const sitemap = await readFile(resolve(output, "sitemap.xml"), "utf8");

function tags(html, selector) {
  return (html.match(/<link\b[^>]*>/gi) || []).filter((tag) => selector(tag));
}
function attribute(tag, name) {
  return tag.match(new RegExp(`(?:^|\\s)${name}="([^"]*)"`, "i"))?.[1] ?? "";
}
function assertLocaleHead(html, { locale, canonicalPath }) {
  assert.match(html, new RegExp(`<html[^>]*\\blang="${locale}"`, "i"), `HTML lang must be ${locale}`);
  const canonicalTags = tags(html, (tag) => /\brel="canonical"/i.test(tag));
  assert.equal(canonicalTags.length, 1, "Each localized homepage must have exactly one canonical");
  const expectedCanonical = canonicalPath === "/" ? siteUrl : `${siteUrl}${canonicalPath}`;
  assert.equal(attribute(canonicalTags[0], "href"), expectedCanonical);

  const alternates = tags(html, (tag) => /\brel="alternate"/i.test(tag) && /\bhreflang=/i.test(tag));
  const actual = alternates.map((tag) => [attribute(tag, "hreflang"), attribute(tag, "href")]).sort();
  const expected = [["en", siteUrl], ["id", `${siteUrl}/id`], ["id-ID", `${siteUrl}/id`], ["x-default", siteUrl]].sort();
  assert.deepEqual(actual, expected, "Localized pages must emit the same reciprocal hreflang set");

  assert.match(html, /name="description"/i, "Localized homepage must have a meta description");
  assert.match(html, /property="og:image"/i, "Localized homepage must have an Open Graph image");
  assert.match(html, /name="twitter:image"/i, "Localized homepage must have a Twitter image");
  assert.match(html, /application\/ld\+json/i, "Localized homepage must render JSON-LD");
}

assertLocaleHead(englishHtml, { locale: "en", canonicalPath: "/" });
assertLocaleHead(indonesianHtml, { locale: "id-ID", canonicalPath: "/id" });

function assertEnglishOnlyLegalPage(html, { path, heading }) {
  assert.match(html, /<html[^>]*\blang="en"/i, "English-only legal pages must declare English");
  const canonicalTags = tags(html, (tag) => /\brel="canonical"/i.test(tag));
  assert.equal(canonicalTags.length, 1, "Each legal page must have exactly one canonical");
  assert.equal(attribute(canonicalTags[0], "href"), `${siteUrl}${path}`);
  assert.match(html, /index,follow/i, "Production legal pages must be indexable");
  assert.doesNotMatch(html, /hreflang=/i, "English-only legal pages must not claim unavailable translations");
  assert.ok(html.includes(heading), `Legal page must render its heading: ${heading}`);
}

assertEnglishOnlyLegalPage(privacyHtml, { path: "/privacy/dhikr-counter", heading: "Privacy Policy" });
assertEnglishOnlyLegalPage(termsHtml, { path: "/terms/dhikr-counter", heading: "Terms of Service" });
assertEnglishOnlyLegalPage(quranPrivacyHtml, { path: "/privacy/quran-recite", heading: "Privacy Policy" });
assertEnglishOnlyLegalPage(quranTermsHtml, { path: "/terms/quran-recite", heading: "Terms of Use" });
assertEnglishOnlyLegalPage(qiblaPrivacyHtml, { path: "/privacy/qibla-locator", heading: "Privacy Policy" });
assertEnglishOnlyLegalPage(qiblaTermsHtml, { path: "/terms/qibla-locator", heading: "Terms of Use" });
assert.match(qiblaPrivacyHtml, /Camera Mode/i, "Qibla privacy page must describe optional Camera Mode");
assert.match(qiblaPrivacyHtml, /Google Play Billing/i, "Qibla privacy page must describe Google Play purchase processing");
assert.match(qiblaPrivacyHtml, /never recorded, stored, analyzed or sent/i, "Qibla privacy page must state that Camera Mode is not recorded or uploaded");
assert.match(qiblaTermsHtml, /Qibla Locator Plus/i, "Qibla terms must describe the optional Plus purchase");
assert.match(qiblaTermsHtml, /Guided Proximity Haptics/i, "Qibla terms must describe the complete Plus feature set");
assert.match(qiblaTermsHtml, /limited to the amount you paid for Qibla Locator Plus, or USD 10/i, "Qibla terms must retain the supplied liability cap");
assertEnglishOnlyLegalPage(adhanPrivacyHtml, { path: "/privacy/adhan-alarm", heading: "Privacy Policy" });
assertEnglishOnlyLegalPage(adhanTermsHtml, { path: "/terms/adhan-alarm", heading: "Terms of Use" });
assert.match(adhanPrivacyHtml, /Prayer times: no third party/i, "Prayer times must be described as locally calculated without a third-party service");
const adhanLegacyService = "Versions before 1.2.1 sent your coordinates and the date to the Aladhan prayer-times service (<code>api.aladhan.com</code>). The App no longer contacts it.";
assert.ok(adhanPrivacyHtml.includes(adhanLegacyService), "The privacy policy must clarify that legacy prayer-time service access has ended");
assert.doesNotMatch(adhanPrivacyHtml.replace(adhanLegacyService, ""), /fetch(?:ing)? daily and monthly|optional online sync|api\.aladhan\.com/i, "Current prayer-time calculations must not be described as API-based");
assert.match(adhanPrivacyHtml, /photon\.komoot\.io/i, "Adhan privacy page must name the map search service");
assert.doesNotMatch(adhanPrivacyHtml + adhanTermsHtml, /Nominatim/i, "Adhan legal pages must not name the former map search service");
assert.match(adhanTermsHtml, /calculated offline on your device/i, "Terms must describe prayer times as offline calculations");
assert.doesNotMatch(adhanTermsHtml, /Aladhan API|api\.aladhan\.com|optionally sync/i, "Terms must not describe current prayer-time API access");
assertEnglishOnlyLegalPage(zakatPrivacyHtml, { path: "/privacy/zakat-calculator", heading: "Privacy Policy" });
assertEnglishOnlyLegalPage(zakatTermsHtml, { path: "/terms/zakat-calculator", heading: "Terms of Use" });
assert.match(zakatPrivacyHtml, /have the Android permission for internet access/i, "Zakat privacy page must state that the App has no internet permission");
assert.match(zakatPrivacyHtml, /in your own Android backup if you have that turned on/i, "Zakat privacy page must disclose Android backup");
assert.match(zakatTermsHtml, /never pays zakat for you/i, "Zakat terms must state that the App never pays zakat");
assert.match(zakatTermsHtml, /limited to USD 10/i, "Zakat terms must retain the supplied liability cap");
assert.match(englishHtml, /index,follow/i, "Production English homepage must be indexable");
assert.match(indonesianHtml, /index,follow/i, "Production Indonesian homepage must be indexable");
assert.match(afterimageHtml, /noindex,follow/i, "Afterimage must remain noindex");

function assertProfileMetadata(html, { locale, path }) {
  assert.match(html, new RegExp('<html[^>]*lang="' + locale + '"', "i"));
  const canonicalTags = tags(html, (tag) => /\brel="canonical"/i.test(tag));
  assert.equal(canonicalTags.length, 1, "Portfolio page must have exactly one canonical");
  assert.equal(attribute(canonicalTags[0], "href"), `${siteUrl}${path}`);
  assert.match(html, /index,follow/i);
  assert.match(html, /property="og:image"/i);
  assert.match(html, /name="twitter:image"/i);
  assert.match(html, /application\/ld\+json/i);
  assert.match(html, /ProfilePage/);
  assert.match(html, /Taufik Nur Rahmanda/);
  const alternates = tags(html, (tag) => /\brel="alternate"/i.test(tag) && /\bhreflang=/i.test(tag));
  const actual = alternates.map((tag) => [attribute(tag, "hreflang"), attribute(tag, "href")]).sort();
  const expected = [
    ["en", `${siteUrl}/@txufiknr`],
    ["id", `${siteUrl}/id/@txufiknr`],
    ["id-ID", `${siteUrl}/id/@txufiknr`],
    ["x-default", `${siteUrl}/@txufiknr`]
  ].sort();
  assert.deepEqual(actual, expected, "Portfolio page must emit reciprocal localized alternates");
}
assertProfileMetadata(profileHtml, { locale: "en", path: "/@txufiknr" });
assertProfileMetadata(profileIdHtml, { locale: "id-ID", path: "/id/@txufiknr" });

for (const [html, expectedLanguage] of [[profileHtml, "en"], [profileIdHtml, "id-ID"]]) {
  const jsonLdMarker = 'type="application/ld+json"';
  const jsonLdMarkerIndex = html.indexOf(jsonLdMarker);
  const jsonLdBodyStart = html.indexOf(">", jsonLdMarkerIndex) + 1;
  const jsonLdBodyEnd = html.indexOf("</script>", jsonLdBodyStart);
  assert.ok(jsonLdMarkerIndex >= 0 && jsonLdBodyStart > 0 && jsonLdBodyEnd > jsonLdBodyStart, "Portfolio JSON-LD must be present");
  const graph = JSON.parse(html.slice(jsonLdBodyStart, jsonLdBodyEnd))["@graph"] || [];
  assert.ok(graph.some((item) => item["@type"] === "Person" && item.name === "Taufik Nur Rahmanda"));
  assert.ok(graph.some((item) => item["@type"] === "ProfilePage" && item.inLanguage === expectedLanguage));
}

assert.doesNotMatch(afterimageHtml, /hreflang="id-ID"/i, "Afterimage must not claim an Indonesian alternate");

for (const [html, language] of [[englishHtml, "en"], [indonesianHtml, "id-ID"]]) {
  const jsonLdMatch = html.match(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/i);
  assert.ok(jsonLdMatch, "A JSON-LD script must be present");
  const graph = JSON.parse(jsonLdMatch[1])["@graph"] || [];
  assert.ok(graph.some((item) => item["@type"] === "Organization" && item.name === "TARRA Soft"));
  assert.ok(graph.some((item) => item["@type"] === "WebSite"));
  assert.ok(graph.some((item) => item["@type"] === "WebPage" && item.inLanguage === language));
}

assert.match(robots, /User-agent:\s*\*/);
assert.match(robots, /Allow:\s*\//);
assert.ok(robots.includes(new URL("/sitemap.xml", `${siteUrl}/`).toString()));
assert.match(sitemap, /xmlns:xhtml="http:\/\/www\.w3\.org\/1999\/xhtml"/);
assert.ok(sitemap.includes(`<loc>${siteUrl}</loc>`));
assert.ok(sitemap.includes(`<loc>${siteUrl}/id</loc>`));

assert.ok(sitemap.includes(`<loc>${siteUrl}/privacy/dhikr-counter</loc>`));
assert.ok(sitemap.includes(`<loc>${siteUrl}/terms/dhikr-counter</loc>`));
assert.ok(sitemap.includes(`<loc>${siteUrl}/privacy/quran-recite</loc>`));
assert.ok(sitemap.includes(`<loc>${siteUrl}/terms/quran-recite</loc>`));
assert.ok(sitemap.includes(`<loc>${siteUrl}/privacy/qibla-locator</loc>`));
assert.ok(sitemap.includes(`<loc>${siteUrl}/terms/qibla-locator</loc>`));
assert.ok(sitemap.includes(`<loc>${siteUrl}/privacy/adhan-alarm</loc>`));
assert.ok(sitemap.includes(`<loc>${siteUrl}/terms/adhan-alarm</loc>`));
assert.ok(sitemap.includes(`<loc>${siteUrl}/privacy/zakat-calculator</loc>`));
assert.ok(sitemap.includes(`<loc>${siteUrl}/terms/zakat-calculator</loc>`));

assert.ok(sitemap.includes(`<loc>${siteUrl}/@txufiknr</loc>`));
assert.ok(sitemap.includes(`<loc>${siteUrl}/id/@txufiknr</loc>`));
for (const legalPath of ["/privacy/dhikr-counter", "/terms/dhikr-counter", "/privacy/quran-recite", "/terms/quran-recite", "/privacy/qibla-locator", "/terms/qibla-locator", "/privacy/adhan-alarm", "/terms/adhan-alarm", "/privacy/zakat-calculator", "/terms/zakat-calculator"]) {
  const location = `<loc>${siteUrl}${legalPath}</loc>`;
  const start = sitemap.indexOf(location);
  const blockStart = sitemap.lastIndexOf("<url>", start);
  const blockEnd = sitemap.indexOf("</url>", start);
  assert.ok(start >= 0 && blockStart >= 0 && blockEnd >= 0, `Sitemap must contain ${legalPath}`);
  assert.doesNotMatch(sitemap.slice(blockStart, blockEnd), /xhtml:link/, "English-only legal pages must not have hreflang alternates");
}

assert.equal((sitemap.match(/hreflang="en"/g) || []).length, 4);
assert.equal((sitemap.match(/hreflang="id"/g) || []).length, 4);
assert.equal((sitemap.match(/hreflang="id-ID"/g) || []).length, 4);
assert.equal((sitemap.match(/hreflang="x-default"/g) || []).length, 4);
assert.ok(!sitemap.includes("/concepts/afterimage"), "Noindex concept routes must not appear in the sitemap");
await access(resolve(output, "og-image.svg"));
await access(resolve(output, "og-image-id.svg"));

console.log("SEO checks passed: localized canonicals, reciprocal hreflang, metadata, JSON-LD, robots and sitemap.");
