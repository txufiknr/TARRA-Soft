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
        innerHTML: `(function(){var p="system";try{var v=localStorage.getItem("tarra-theme-preference:v1");if(v==="light"||v==="dark"||v==="system")p=v;}catch(e){}var d=window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches;var t=p==="system"?(d?"dark":"light"):p;var r=document.documentElement;r.dataset.theme=t;r.dataset.themePreference=p;var m=document.querySelector("#theme-color-meta");if(m)m.setAttribute("content",t==="dark"?"#07070a":"#f6f7fb");})();`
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
  routeRules: {
    "/privacy/adhan-notifier": { redirect: { to: "/privacy/adhan-alarm", statusCode: 301 } },
    "/terms/adhan-notifier": { redirect: { to: "/terms/adhan-alarm", statusCode: 301 } }
  },
  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ["/", "/id", "/agent", "/id/agent", "/concepts/afterimage", "/privacy/dhikr-counter", "/terms/dhikr-counter", "/privacy/quran-recite", "/terms/quran-recite", "/privacy/qibla-locator", "/terms/qibla-locator", "/privacy/adhan-alarm", "/terms/adhan-alarm", "/privacy/zakat-calculator", "/terms/zakat-calculator", "/@txufiknr", "/id/@txufiknr", "/robots.txt", "/sitemap.xml"]
    }
  },
  typescript: { strict: true, typeCheck: true }
});
