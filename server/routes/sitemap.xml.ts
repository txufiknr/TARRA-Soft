const INDEXABLE_LOCALES = [
  { code: "en", path: "/" },
  { code: "id", path: "/id" }
] as const;

const ENGLISH_ONLY_LEGAL_PATHS = [
  "/privacy/dhikr-counter",
  "/terms/dhikr-counter",
  "/privacy/quran-recite",
  "/terms/quran-recite",
  "/privacy/qibla-locator",
  "/terms/qibla-locator",
  "/privacy/adhan-alarm",
  "/terms/adhan-alarm",
  "/privacy/zakat-calculator",
  "/terms/zakat-calculator"
] as const;

const ALTERNATE_LOCALES = [
  { language: "en", path: "/" },
  { language: "id", path: "/id" },
  { language: "id-ID", path: "/id" },
  { language: "x-default", path: "/" }
] as const;

const PERSONAL_PROFILE_PATHS = ["/@txufiknr", "/id/@txufiknr"] as const;
const PERSONAL_PROFILE_ALTERNATES = [
  { language: "en", path: "/@txufiknr" },
  { language: "id", path: "/id/@txufiknr" },
  { language: "id-ID", path: "/id/@txufiknr" },
  { language: "x-default", path: "/@txufiknr" }
] as const;

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export default defineEventHandler((event) => {
  const config = useRuntimeConfig(event);
  const siteUrl = String(config.public.siteUrl).replace(/\/+$/, "");
  const indexable = String(config.public.siteIndexable) === "true";
  const absoluteUrl = (path: string) => path === "/" ? siteUrl : `${siteUrl}${path}`;
  const localizedUrls = INDEXABLE_LOCALES.map(({ path }) => {
    const loc = escapeXml(absoluteUrl(path));
    const alternates = ALTERNATE_LOCALES.map(({ language, path: alternatePath }) => {
      const href = escapeXml(absoluteUrl(alternatePath));
      return `    <xhtml:link rel="alternate" hreflang="${language}" href="${href}" />`;
    });
    return [
      "  <url>",
      `    <loc>${loc}</loc>`,
      ...alternates,
      "  </url>"
    ].join("\n");
  });
  const profileUrls = PERSONAL_PROFILE_PATHS.map((path) => {
    const alternates = PERSONAL_PROFILE_ALTERNATES.map(({ language, path: alternatePath }) => {
      const href = escapeXml(absoluteUrl(alternatePath));
      return `    <xhtml:link rel="alternate" hreflang="${language}" href="${href}" />`;
    });
    return [
      "  <url>",
      `    <loc>${escapeXml(absoluteUrl(path))}</loc>`,
      ...alternates,
      "  </url>"
    ].join("\n");
  });
  const legalUrls = ENGLISH_ONLY_LEGAL_PATHS.map((path) => [
    "  <url>",
    `    <loc>${escapeXml(absoluteUrl(path))}</loc>`,
    "  </url>"
  ].join("\n"));
  const urls = indexable ? [...localizedUrls, ...profileUrls, ...legalUrls] : [];

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...urls,
    "</urlset>"
  ].join("\n");

  setHeader(event, "content-type", "application/xml; charset=utf-8");
  return xml;
});
