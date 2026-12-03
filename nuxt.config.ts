const siteUrl = process.env.NUXT_PUBLIC_SITE_URL || "https://tarra-soft.vercel.app";
const siteIndexable = process.env.NUXT_PUBLIC_SITE_INDEXABLE ?? (process.env.VERCEL_ENV === "production" ? "true" : "false");

export default defineNuxtConfig({
  compatibilityDate: "2026-12-01",
  devtools: { enabled: false },
  modules: ["@nuxtjs/i18n"],
  i18n: {
    locales: [
      { code: "en", language: "en", name: "English", file: "en.json" },
      { code: "id", language: "id-ID", name: "Bahasa Indonesia", file: "id.json" }
    ],
    defaultLocale: "en",
    strategy: "prefix_except_default",
    langDir: "locales",
    baseUrl: siteUrl,
    detectBrowserLanguage: false
  },
  runtimeConfig: {
    public: {
      siteUrl,
      siteIndexable
    }
  },
  css: ["~/assets/css/main.css", "~/assets/css/motion.css"],
  app: {
    head: {
      title: "Engineering What's Next — TARRA Soft",
      meta: [
        { name: "theme-color", content: "#07070a", id: "theme-color-meta" },
        { name: "color-scheme", content: "light dark" }
      ],
      script: [{
        key: "theme-preference-bootstrap",
        innerHTML: `(function(){try{var k="tarra-theme-preference";var p=localStorage.getItem(k);if(p!=="light"&&p!=="dark"&&p!=="system")p="system";var d=window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches;var t=p==="system"?(d?"dark":"light"):p;document.documentElement.dataset.theme=t;document.documentElement.dataset.themePreference=p;}catch(e){document.documentElement.dataset.theme="dark";document.documentElement.dataset.themePreference="system";}})();`
      }],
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
      routes: ["/", "/id", "/agent", "/id/agent", "/concepts/afterimage", "/privacy/dhikr-counter", "/terms/dhikr-counter", "/robots.txt", "/sitemap.xml"]
    }
  },
  typescript: { strict: true, typeCheck: true }
});
