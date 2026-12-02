export default defineEventHandler((event) => {
  const config = useRuntimeConfig(event);
  const lines = [
    "User-agent: *",
    "Allow: /"
  ];

  // Preview deployments stay crawlable so crawlers can see the page-level
  // noindex directive, but they are not advertised through a sitemap.
  if (String(config.public.siteIndexable) === "true") {
    lines.push("", `Sitemap: ${new URL("/sitemap.xml", String(config.public.siteUrl)).toString()}`);
  }

  setHeader(event, "content-type", "text/plain; charset=utf-8");
  return `${lines.join("\n")}\n`;
});
