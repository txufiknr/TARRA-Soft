const siteUrl = process.env.NUXT_PUBLIC_SITE_URL || "https://tarra-soft.vercel.app";
const siteIndexable = process.env.NUXT_PUBLIC_SITE_INDEXABLE ?? (process.env.VERCEL_ENV === "production" ? "true" : "false");

export default defineNuxtConfig({
  compatibilityDate: "2026-12-01",
  devtools: { enabled: false },
  runtimeConfig: {
    public: {
      siteUrl,
      siteIndexable
    }
  },
  css: ["~/assets/css/main.css", "~/assets/css/motion.css"],
  app: {
    head: {
      htmlAttrs: { lang: "en" },
      title: "Engineering What's Next — TARRA Soft",
      meta: [
        { name: "description", content: "TARRA Soft builds intelligent software, AI-powered products, and digital infrastructure for what comes next." },
        { name: "theme-color", content: "#07070a" },
        { name: "color-scheme", content: "dark" }
      ],
      link: [
        { rel: "icon", type: "image/svg+xml", href: "/icon.svg" },
        { rel: "icon", type: "image/x-icon", href: "/favicon.ico" },
        { rel: "icon", type: "image/png", sizes: "32x32", href: "/favicon-32x32.png" },
        { rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png" },
        { rel: "manifest", href: "/site.webmanifest" },
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        { rel: "preconnect", href: "https://fonts.gstatic.com", crossorigin: "" },
        { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Manrope:wght@400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700&display=swap" }
      ]
    },
    pageTransition: { name: "page", mode: "out-in" }
  },
  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ["/", "/concepts/afterimage", "/robots.txt", "/sitemap.xml"]
    }
  },
  typescript: { strict: true, typeCheck: true }
});
