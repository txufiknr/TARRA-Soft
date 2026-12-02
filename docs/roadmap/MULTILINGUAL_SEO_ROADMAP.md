# TARRA Soft — Multilingual & International SEO Roadmap

> **Document type:** Internationalization and multilingual SEO implementation roadmap  
> **Project:** TARRA Soft company-profile website (SIGNAL)  
> **Framework:** Nuxt 4 + Vue 3 + Nitro static generation  
> **Target languages:** English (en) and Bahasa Indonesia (id-ID)  
> **Research date:** 2026-12-02  
> **Status:** Bilingual homepage implementation is merged into `main` via squash-merged PR #4. Code and generated-artifact checks passed. Native Indonesian editorial review, browser/accessibility QA, production-domain verification, and Search Console validation remain pending.

**Related document:** [Nuxt SEO Roadmap](./SEO_ROADMAP.md) — canonical site identity, general metadata, robots, sitemap, structured data, social cards, Search Console, and SEO CI. This document owns locale architecture, translation coverage, localized routes, hreflang, and language-switching behavior. The two roadmaps are complementary and should be implemented as one coordinated SEO release. The Human / Agent audience switch and localized Agent routes are specified in the [Human / Agent Experience Roadmap](./HUMAN_AGENT_EXPERIENCE_ROADMAP.md); this document remains authoritative for locale routing, translation parity, and hreflang.

---

## Current status at a glance

| Status | Work items |
|---|---|
| **Done** | `@nuxtjs/i18n` v10; `/` and `/id`; lazy bilingual catalogs; localized homepage copy and metadata; accessible `EN / ID` selector; locale-aware navigation; `lang`, self-canonical, hreflang and Open Graph locale metadata; reciprocal sitemap alternates; Afterimage exclusion; static generation and CI assertions. PR #4 is merged into `main`. |
| **In progress** | PR #5 implements `/agent` and `/id/agent`, including locale-preserving audience/language navigation and exclusion from the indexable hreflang set; CI is green and the PR awaits review/merge. |
| **Pending** | Native Indonesian copy review; real-device and accessibility QA (keyboard, screen reader, reduced motion, WebGL fallback); confirm production hostname; deploy and inspect both locales in Search Console; monitor locale indexing and search performance. |

## 1. Executive recommendation

Implement **@nuxtjs/i18n** as the single internationalization and localized-routing layer. Use the **prefix-except-default** URL strategy:

| Locale | Application code | Search language target | Public URL |
|---|---|---|---|
| English | en | en | / |
| Bahasa Indonesia | id | id-ID | /id |

This keeps the current English homepage URL stable, gives Indonesian its own crawlable URL, and avoids duplicating the default language under /en. The application locale code (id) is deliberately separate from the language/region tag emitted for search (id-ID).

The required outcomes are:

1. English and Indonesian are distinct, server-rendered/static HTML versions, not a single URL whose language changes based on a cookie or browser setting.
2. Every translated, equivalent page has a reciprocal hreflang cluster that includes itself and all real alternate versions.
3. Each locale has a self-referencing canonical URL. English and Indonesian pages must not canonicalize to each other.
4. Page titles, descriptions, Open Graph metadata, visible copy, navigation labels, accessibility labels, and structured page language are localized.
5. Visitors can switch language deliberately and remain on the equivalent page where one exists.
6. Crawlers can discover both language versions without an automatic language redirect.
7. The sitemap exposes only real, indexable localized routes and includes valid reciprocal locale alternates.
8. Missing translations, incorrect alternate links, duplicated canonicals, untranslated visible copy, and missing prerendered routes are release-blocking defects.

**Do not** solve this by duplicating the current homepage into a second manually maintained page, by placing translations side by side, by changing language only after hydration, or by writing hreflang tags by hand in every page component.

### Recommended implementation stack

- Nuxt 4 native SSR / Nitro prerendering remains responsible for delivering meaningful HTML.
- **@nuxtjs/i18n** handles locale state, translation loading, route localization, language switching, HTML lang, canonical localization, hreflang, and Open Graph locale metadata.
- The existing Nuxt SEO plan remains responsible for the verified production site identity and the overall robots / sitemap / structured-data system.
- The existing small Nitro sitemap endpoint remains the sitemap owner for the current two-route site and emits the same reciprocal `xhtml:link` locale relationships as the HTML head. Revisit the Nuxt Sitemap module when the site has a larger or content-driven route inventory; do not maintain two competing sitemap generators.
- Human-reviewed English and Bahasa Indonesia copy is the source of truth. Translation fallback is not a substitute for complete, equivalent public content.

---

## 2. Repository audit and current constraints

The audit is based on the current main branch and the current files, not on an assumed future implementation.

| Area | Current state | Consequence |
|---|---|---|
| Framework | Nuxt ^4.7.1, Vue 3, TypeScript | Compatible with the current Nuxt i18n v10 line; verify exact package compatibility at install time |
| Page structure | Nuxt pages under app/pages | Nuxt i18n can generate localized route variants from the existing pages |
| Homepage | app/pages/index.vue | Currently English-only; becomes the shared locale-aware homepage |
| Alternate concept | app/pages/concepts/afterimage.vue | English-only experimental concept with noindex,follow; preserve its non-indexable status |
| Global app shell | app/app.vue and app/layouts/default.vue | useLocaleHead() can be integrated globally without spreading hreflang logic across sections |
| Main navigation | app/components/layout/SiteHeader.vue | Contains hard-coded paths and English labels that must become locale-aware |
| Document language | nuxt.config.ts currently hard-codes htmlAttrs.lang = en | Remove the static value when locale-aware head generation takes ownership |
| SEO metadata | Homepage uses English useSeoMeta() values | Replace fixed strings with locale-reactive values |
| Static generation | Nitro prerenders / and /concepts/afterimage | Add and verify /id; review all generated locale routes |
| Site URL | Production domain is not confirmed in repository configuration | Do not publish guessed absolute alternate or canonical URLs |
| Translations | No locale message files or i18n module currently exist | All public copy requires extraction and translation |
| Hreflang | Not present | Must be generated and validated |
| Sitemap | Nitro `/sitemap.xml` endpoint | Extend it with both localized homepage URLs and reciprocal XHTML alternates |
| CI | Installs dependencies, typechecks, and generates the static site | Add locale coverage, output assertions, and alternate-link validation |

### Important existing behavior to preserve

- / remains the primary, English company-profile page.
- /concepts/afterimage remains noindex,follow and excluded from all public sitemaps.
- WebGL, GSAP, and Three.js remain presentation layers. All language-specific content, headings, navigation, and metadata must exist in server-rendered HTML without waiting for the creative scene to initialize.
- The company website remains the parent-company brand site. Product-specific conversion and localization depth belongs on the product websites unless a page on this site has a real company-level purpose.

---

## 3. URL and locale architecture

### 3.1 Choose prefix_except_default

Use this routing model:

| Purpose | English | Bahasa Indonesia |
|---|---|---|
| Homepage | / | /id |
| Future about page | /about | /id/about or a localized slug |
| Future capabilities page | /capabilities | /id/kapabilitas, only if the translated slug is intentionally adopted |
| Alternate concept | /concepts/afterimage | No public Indonesian equivalent; keep it outside the localized/indexable page set |

The prefix_except_default strategy is a good fit because the current site is already English-first and the existing / URL should remain canonical. Do not switch to prefix merely for visual symmetry; that would unnecessarily move the current English homepage to /en. Avoid prefix_and_default, which creates two URL forms for the default locale and adds canonical/redirect complexity.

Do not use query parameters such as ?lang=id, cookies, or browser-only state as the public language URL. Separate locale URLs allow each version to be crawled, indexed, linked, shared, and inspected independently.

### 3.2 Locale configuration contract

Use locale objects with an application code, display name, translation file, and explicit language tag.

Recommended conceptual configuration:

~~~ts
i18n: {
  locales: [
    {
      code: "en",
      language: "en",
      name: "English",
      file: "en.json"
    },
    {
      code: "id",
      language: "id-ID",
      name: "Bahasa Indonesia",
      file: "id.json"
    }
  ],
  defaultLocale: "en",
  strategy: "prefix_except_default",
  baseUrl: process.env.NUXT_PUBLIC_SITE_URL,
  detectBrowserLanguage: false
}
~~~

The translation files should live under the Nuxt i18n locale directory, for example:

~~~text
i18n/
  locales/
    en.json
    id.json
~~~

The language property is the tag used by locale-aware SEO output. English uses generic en because this site is not currently publishing separate US, UK, or other English regional editions. Bahasa Indonesia uses id-ID to describe the Indonesian-language edition intended for the Indonesian market. Do not use ID alone: a hreflang tag starts with a valid language code, optionally followed by a region code.

If the target market changes, revisit the locale tags deliberately. Do not add en-US, en-GB, or other regional variants unless the site actually maintains region-specific content and user value.

The production domain must be confirmed before launch. NUXT_PUBLIC_SITE_URL is a placeholder for that one verified origin, not permission to ship the placeholder. The same origin must feed the existing Nuxt SEO site.url configuration and Nuxt i18n baseUrl. Keep the production canonical host consistent (apex or www) across page metadata, alternate links, sitemap entries, redirects, and Search Console.

### 3.3 Translation files and message organization

Use JSON message files, initially separated by locale, with stable semantic keys. Avoid using entire paragraphs as keys or making the English sentence itself the identifier.

Example structure:

~~~json
{
  "site": {
    "name": "TARRA Soft",
    "language": "Language",
    "navigation": {
      "capabilities": "Capabilities",
      "ecosystem": "Ecosystem",
      "beliefs": "Point of view",
      "contact": "Start a conversation"
    }
  },
  "home": {
    "hero": {
      "eyebrow": "Independent technology studio",
      "titleLineOne": "Engineering",
      "titleLineTwo": "what's next",
      "description": "..."
    }
  },
  "seo": {
    "home": {
      "title": "Engineering What's Next",
      "description": "..."
    }
  }
}
~~~

The Indonesian file must have the same key structure and equivalent, human-reviewed meaning. Do not leave English copy as silent fallback for a public Indonesian page.

Organize keys by reusable site chrome and page/section responsibility:

- site.*: site name, global navigation, footer, language selector, shared CTA and accessibility labels.
- home.hero.*: hero kicker, headline, description, CTA and supporting labels.
- home.signal.*, home.capabilities.*, home.ecosystem.*, home.beliefs.*, home.contact.*: individual section copy.
- seo.home.*: localized title, meta description, Open Graph title and description.
- accessibility.*: meaningful aria-labels, visually hidden text and image descriptions.
- errors.*: localized user-visible error or fallback text, only where actually needed.

Keep non-translatable brand/product names, technical names, company name, code, URLs, and registered marks intact. Preserve dynamic values as interpolation parameters rather than assembling sentences in components.

### 3.4 Lazy-load locale messages

Use the locale file property so the module can load the active language file rather than shipping every locale's messages in every page bundle. For this small site, two modest JSON files are sufficient; do not add a translation-management platform or remote translation service at this stage.

Keep the locale data statically available to the build so that / and /id can be prerendered with complete messages. Avoid depending on a runtime translation API or a network-only locale loader: this site is designed for static generation and should not require a live backend to render either language.

---

## 4. Hreflang, canonical, and localized metadata

### 4.1 Hreflang is a relationship between equivalent pages

For the homepage, the desired relationship is:

~~~html
<link rel="alternate" hreflang="en" href="https://PRODUCTION-HOST/" />
<link rel="alternate" hreflang="id-ID" href="https://PRODUCTION-HOST/id" />
~~~

The same set must appear on both homepage variants. Each page includes itself in the set:

- / identifies / as en and /id as id-ID.
- /id identifies / as en and /id as id-ID.

For a future translated page, generate the equivalent cluster only when both versions truly exist. For example, /about and /id/tentang-kami should point to each other only after the Indonesian page has complete, equivalent content and is ready to be indexed.

**Do not** emit hreflang to an untranslated page, a 404, a redirect, the alternate concept, a generic homepage fallback, or a page that does not provide the equivalent information. Hreflang is not a promise that all routes must be translated.

### 4.2 Use Nuxt i18n's locale head generation

Use useLocaleHead() once in a global layout/root head boundary. Nuxt i18n documents that it can generate:

- the current locale's HTML lang value;
- rel="alternate" hreflang links for configured localized routes;
- Open Graph og:locale and og:locale:alternate;
- locale-aware canonical links.

Conceptual integration in the default layout:

~~~vue
<script setup lang="ts">
const localeHead = useLocaleHead()
useHead(() => ({
  htmlAttrs: {
    lang: localeHead.value.htmlAttrs.lang
  },
  link: [...(localeHead.value.link || [])],
  meta: [...(localeHead.value.meta || [])]
}))
</script>
~~~

Use the exact API and types for the pinned @nuxtjs/i18n release during implementation. The example shows ownership and placement, not a substitute for typechecking the installed module.

Do not manually add a second hreflang collection in useHead(), useSeoMeta(), the page components, or a hand-written plugin. Duplicated alternates with slightly different URL forms are worse than having one correctly configured generator.

### 4.3 Canonical policy: each language version is its own canonical

For equivalent translations:

| Page | Canonical |
|---|---|
| English homepage | https://PRODUCTION-HOST/ |
| Indonesian homepage | https://PRODUCTION-HOST/id |
| English about page | Its own English URL |
| Indonesian about page | Its own Indonesian URL |

An English page must not canonicalize to the Indonesian page, and the Indonesian page must not canonicalize to English. They are localized equivalents, not duplicate copies in one language. Hreflang connects them; self-canonical URLs preserve each version as an independently indexable document.

Remove tracking parameters from canonical URLs unless a query parameter genuinely changes the indexable page content. Normalize trailing slashes, hostname, protocol, case, and redirects consistently. A locale switch must never create duplicate variants that compete with the selected canonical URL.

The general SEO roadmap remains the authority for the production domain, host normalization, and general canonical policy. This document defines the locale-specific relationship.

### 4.4 x-default and language catch-all behavior

Nuxt i18n v10 generates a catch-all language alternate for a locale with a regional tag, and its default SEO head also emits an `x-default` fallback pointing to the default English homepage. In the current configuration, the Indonesian route therefore has both `id` (language-wide catch-all) and `id-ID` (the configured regional language tag), both pointing to `/id`; `x-default` points to `/`.

This is acceptable for the current two-language site: English is the default fallback for visitors whose language is not represented. Do not create a separate language-picker route just to produce `x-default`. Keep the emitted HTML and sitemap alternate sets identical and verify that every alternate resolves to a real, indexable equivalent or fallback page.

### 4.5 Localize page metadata, not only visible copy

The locale version must have localized:

- document title and meta description;
- Open Graph title and description;
- social sharing image text/artwork when text is embedded in the image;
- page-level structured-data language (inLanguage) where applicable;
- image alt text and meaningful accessibility labels;
- visible navigation, CTA, footer, and section copy.

Page-level SEO content should be reactive to the current locale. Conceptual example:

~~~ts
const { t } = useI18n()

useSeoMeta({
  title: () => t("seo.home.title"),
  description: () => t("seo.home.description"),
  ogTitle: () => t("seo.home.ogTitle"),
  ogDescription: () => t("seo.home.ogDescription"),
  ogType: "website",
  twitterCard: "summary_large_image"
})
~~~

Use unique, natural Bahasa Indonesia titles and descriptions, not a literal translation that reads unnaturally. Maintain one meaningful H1 per locale. The page must be recognizably Indonesian from its substantive visible content; changing only the menu and footer is insufficient.

TARRA Soft remains the stable organization/site identity. The organization graph should describe one organization, not one organization per locale. Page-level WebPage metadata can identify the appropriate inLanguage and localized canonical URL.

### 4.6 Open Graph locale validation

Nuxt i18n can generate Open Graph locale metadata. Inspect the rendered tags and ensure their values follow the Open Graph locale format expected by consumers. Keep hreflang and Open Graph locale as distinct metadata conventions; do not assume that one tag can replace the other.

---

## 5. Route localization and language switching

### 5.1 Translate the existing page, do not fork it

The homepage should remain one Vue page composed of the existing sections. Move user-facing strings from the section components into locale messages and render them with useI18n() / $t().

Keep the two locales in the same component tree so that layout, motion, visual hierarchy, section IDs, responsive behavior, and interaction semantics remain consistent. Do not maintain separate index.en.vue and index.id.vue copies; they will drift in structure and behavior.

Do allow localized route slugs in the future where they improve comprehension and search intent. Nuxt i18n's custom route mapping should own those mappings rather than manually constructing locale URLs in navigation code.

### 5.2 Language selector behavior

Add a visible, keyboard-accessible language switcher to the global header or another persistent navigation area.

Requirements:

- Display native language names: **English** and **Bahasa Indonesia**.
- Use a real navigation link with a crawlable href; do not implement the selector as a client-only text toggle.
- Use Nuxt i18n's useSwitchLocalePath() / NuxtLinkLocale routing helpers rather than concatenating /id or stripping prefixes manually.
- When an equivalent translation exists, switch to that equivalent page, not always to the homepage.
- Preserve a relevant hash or route context when it remains valid in the destination locale.
- If an equivalent page does not exist, use a clearly defined fallback (normally the corresponding locale homepage) rather than linking to a nonexistent path.
- Indicate the active language accessibly (for example, aria-current="page" or an equivalent selected-state semantic).
- Use text labels, not national flags as language identifiers. English and Bahasa Indonesia are languages, not flags.
- Ensure the switcher remains usable with keyboard, screen readers, touch, and narrow layouts.

The existing header currently contains hard-coded English navigation labels and absolute links such as /#capabilities. Replace these with translated labels and locale-aware routing. For anchors within the current homepage, use same-page fragment links such as #capabilities so /id does not accidentally navigate back to English /. Brand-home links must resolve to the current locale's home when that is the intended behavior.

### 5.3 Browser-language detection and redirects

Recommended initial setting: **disable automatic browser-language redirects**.

Nuxt i18n supports browser-language detection and can restrict redirects to the root path. However, the company site should make both language URLs independently accessible and avoid silently redirecting visitors or crawlers based on a cookie, IP address, or Accept-Language guess.

Behavior:

- / always serves the English version.
- /id always serves the Indonesian version.
- A visitor can change language using the visible selector.
- A direct link to /id must remain /id.
- Do not redirect every visitor in Indonesia to /id.
- Do not redirect every visitor whose browser reports Indonesian if they explicitly opened /.
- Do not use IP geolocation to choose the only renderable version.

A later, non-blocking language suggestion may be considered as a user-experience enhancement, but it must not prevent either URL from rendering, crawling, or being shared. Explicit user choice should win.

### 5.5 Keep Agent-mode routes outside the indexable hreflang cluster while noindex is active

The planned `/agent` and `/id/agent` routes are intentionally public and crawlable, but the [Human / Agent Experience Roadmap](./HUMAN_AGENT_EXPERIENCE_ROADMAP.md) initially assigns both routes `noindex,follow` because they are alternate, concise presentations of the same company information.

While that policy remains active:

- Keep both Agent routes directly fetchable; do not disallow them in robots.txt.
- Emit `noindex,follow` on each Agent route.
- Exclude both Agent routes from the XML sitemap.
- Do not add them to the indexable English / Indonesian hreflang clusters.
- Do not create a cross-language hreflang cluster for `/agent` and `/id/agent` while either destination is noindex.
- Keep the locale-aware Human / Agent navigation working independently of hreflang.
- If the Agent routes later become indexable, revisit this policy as a coordinated SEO decision: confirm unique value, self-canonicals, reciprocal hreflang, sitemap inclusion, and metadata before removing noindex.

This is an explicit exception to the general rule that equivalent **indexable** localized pages should have reciprocal hreflang. A language switch can preserve the visitor's selected mode without making a noindex page part of Google's language-alternate cluster.

### 5.4 Keep the experimental Afterimage route outside the translated indexable set

/concepts/afterimage is not a second company homepage. It is an alternate design concept, already marked noindex,follow, and should stay out of the public sitemap.

Recommended handling:

- Disable localized route generation for this page with the Nuxt i18n page-level route exclusion (definePageMeta({ i18n: false }) or the equivalent supported API for the pinned version).
- Preserve noindex,follow.
- Do not publish /id/concepts/afterimage as a falsely equivalent Indonesian page.
- Do not emit a hreflang alternate for it.
- Hide the ordinary language switcher on this experimental route, or define an explicit, tested route to the locale homepage.
- The page is currently written in English. Because an excluded localized route can retain the active locale when reached through client-side navigation, explicitly ensure the page's document language and rendered content remain English in that scenario. Do not allow an English-only page to inherit lang="id-ID" silently.
- Preserve its existing noindex behavior in both generated HTML and route tests.

If the concept is ever promoted into a real public page, translate it completely and then opt it into localized routing deliberately.

---

## 6. Content localization and editorial rules

### 6.1 Translate meaning and positioning, not strings in isolation

TARRA Soft is an independent technology studio. English and Indonesian versions should communicate the same positioning, capabilities, beliefs, and contact intent, but the writing should feel native to each language.

The Indonesian version should use clear, natural Indonesian for Indonesian business and technology readers. Keep English technical terms where they are the natural industry term or official name; do not force awkward translations merely to make every word Indonesian.

Preserve:
- product, company, framework, and technology names;
- claims, facts, and scope of capability;
- calls to action and contact destinations;
- legal and privacy meaning;
- section hierarchy and user intent.

Do not add new claims, market leadership assertions, client names, metrics, certifications, or legal details as part of translation.

### 6.2 Translation coverage matrix

Maintain a checklist or testable key inventory covering at least:

| Content area | English | Indonesian | SEO / QA impact |
|---|---|---|---|
| Header and primary navigation | Required | Required | User navigation and visible language |
| Hero kicker, H1, supporting copy, CTAs | Required | Required | Main topical and conversion content |
| Signal / brand explanation | Required | Required | Main company positioning |
| Capabilities section | Required | Required | Company topic relevance |
| Ecosystem section | Required | Required | Company/product context |
| Beliefs / point of view | Required | Required | Brand meaning and editorial quality |
| Contact section and CTA | Required | Required | Conversion clarity |
| Footer and copyright | Required | Required | Shared site chrome |
| Image alt text and aria labels | Required | Required | Accessibility and language consistency |
| Page title / description | Required | Required | Locale-specific search presentation |
| Open Graph title / description | Required | Required | Social sharing |
| JSON-LD page language | Required | Required | Structured page context |
| Error and fallback copy | Where shown | Where shown | Prevent mixed-language UI |

Missing a visible key in Indonesian is a content defect, not a valid way to save translation effort.

### 6.3 Avoid thin translated pages

Do not publish /id until the substantive homepage content has been translated and reviewed. A nearly empty Indonesian page with only translated navigation, or a page where most content remains English, is not a meaningful localized alternative.

If a future page is not ready in Bahasa Indonesia, either:
- keep that route English-only and out of the localized route set; or
- defer publishing/indexing that page in the Indonesian locale until its translation is complete.

Do not create an Indonesian URL that simply falls back to the English page while advertising itself as id-ID.

### 6.4 Language consistency

Each page should have one clear primary language. Do not put full English and Indonesian versions side by side in one document to satisfy keywords. Brand names and conventional technical terms may remain in their original form, but the surrounding sentences, navigation, headings, and descriptions should consistently follow the selected locale.

---

## 7. Sitemap, robots, structured data, and canonical integration

### 7.1 Coordinate with the Nuxt SEO roadmap

The [Nuxt SEO Roadmap](./SEO_ROADMAP.md) owns the choice and configuration of the Nuxt SEO bundle or individual modules. Do not add a second sitemap package or static sitemap by habit.

The Nuxt Sitemap module documents automatic integration with @nuxtjs/i18n. With a prefixed locale strategy, it can generate per-locale sitemap files and locale alternate information based on the Nuxt page source. Use that integration rather than writing custom XML for the current static site.

### 7.2 Sitemap policy

Expected indexable route inventory at the initial bilingual launch:

| Locale | URL | Sitemap |
|---|---|---|
| English | / | Include |
| Indonesian | /id | Include |
| English-only concept | /concepts/afterimage | Exclude (noindex,follow) |

When new translated pages are added, include only routes that:
- return a successful response;
- contain complete, language-consistent content;
- have a self-canonical URL;
- are indexable;
- have a valid locale relationship if an alternate language version exists.

For every equivalent pair, the sitemap alternate entries must identify every language version, including the URL itself. Verify the generated XML and its alternate elements; do not assume the module's integration is correct merely because the build succeeds.

No sitemap entry should point to the concept page, a redirect, an alternate host, a placeholder domain, or a route whose translation is incomplete.

### 7.3 Robots policy

Robots.txt is crawler access policy, not the place to declare language relationships. Keep the robots configuration owned by the selected Nuxt Robots module or by one intentional static file, as defined in the general SEO roadmap.

Do not block /id or its assets in robots.txt. Do not use a robots disallow rule to keep Afterimage out of search; preserve its page-level noindex directive and omit it from the sitemap.

### 7.4 Structured data

Keep one stable Organization entity for TARRA Soft. Do not create separate organization identities for English and Indonesian content.

For page-level structured data:
- identify the localized page's canonical URL;
- include inLanguage with the matching language tag where applicable;
- keep WebPage identity distinct for / and /id;
- preserve a shared organization reference;
- use localized page names/descriptions where those properties are included.

Only use factual values already approved for the company. Do not invent legal names, public addresses, contact details, social profiles, ratings, or regional offices.

### 7.5 Canonical / hreflang / sitemap must agree

For each translated pair, all three surfaces must describe the same mapping:

1. HTML canonical points to the current localized URL.
2. HTML hreflang set points to the current and equivalent alternate localized URLs.
3. Sitemap alternate set expresses the same locale relationship.

The following are release-blocking inconsistencies:
- English canonical points to /id or Indonesian canonical points to /.
- Hreflang targets a redirect or a 404.
- HTML alternates and sitemap alternates disagree.
- A page links to an alternate that does not link back.
- A noindex page is listed in the sitemap.
- A localized route has the wrong HTML language.
- One version contains a different host or HTTP protocol.

---

## 8. Static generation, performance, and rendering

### 8.1 Prerender every indexable locale route

The current project uses Nitro prerendering and static generation. Add /id to the intended route set and confirm that the final output contains both language pages as HTML.

Do not rely only on a client-side navigation path to make the Indonesian page exist. It must be directly addressable and return its own pre-rendered HTML on a fresh request.

Review the existing nitro.prerender.routes and crawlLinks configuration after adding the module. The route inventory should be explicit enough that production generation cannot silently omit /id, while future localized routes should have a clear mechanism to enter the prerender set.

Verify:
- / contains English content in the generated HTML;
- /id contains Indonesian content in the generated HTML;
- both pages have their locale metadata before hydration;
- the language switcher resolves to valid locale routes;
- internal locale links do not accidentally switch back to /;
- the concept route is generated only as intended and remains noindex.

### 8.2 Do not let the language layer delay the creative experience

Translation is content, not a new animation runtime. Keep the existing single Three.js scene, shader animation, GSAP choreography, and reduced-motion behavior. Avoid duplicating the scene per locale or introducing an additional renderer.

Locale messages should be small static assets. The server-rendered page must already have the correct text before the browser initializes WebGL. Changing locale should update translated DOM and metadata; it should not rebuild or remount the hero renderer unnecessarily.

### 8.3 Text expansion and layout QA

Indonesian copy may be shorter or longer than English. Do not assume translated strings fit fixed-width buttons, nav items, hero lines, or section labels.

Test:
- narrow phones and small tablets;
- wide desktop and ultrawide layouts;
- header navigation when both language labels are present;
- headline wrapping and section rhythm;
- buttons, focus outlines, and text truncation;
- text within animated or masked hero elements;
- reduced motion and WebGL fallback states.

Do not hard-code English line breaks into translated text. Let the localized copy and responsive CSS establish appropriate wrapping. If the hero's visual composition requires different line breaks, provide locale-specific line structure deliberately rather than inserting brittle spacing characters.

---

## 9. Implementation roadmap

### Phase 0 — Confirm language and URL policy

**Goal:** Approve one durable locale and origin model before writing route or canonical logic.

Tasks:
1. Confirm the production domain and canonical host with the general SEO roadmap.
2. Confirm English as the default locale at /.
3. Confirm Bahasa Indonesia as the second locale at /id.
4. Confirm the en and id-ID SEO language targets.
5. Confirm Afterimage remains a single-language, noindex concept route.
6. Define the initial content inventory and translation reviewer.

Acceptance criteria:
- No unresolved production hostname placeholder in production configuration.
- Locale codes, language tags, URL paths, and page inventory are documented.
- The English homepage URL remains unchanged.

### Phase 1 — Install and configure Nuxt i18n

**Goal:** Make the application locale-aware without changing visual design or SEO ownership.

Tasks:
1. Add the current compatible @nuxtjs/i18n release (the module registry showed v10.7.0 on 2026-12-02; pin/lock the exact resolved version at implementation).
2. Register the module in nuxt.config.ts.
3. Configure locales, language tags, translation files, default locale, and prefix_except_default.
4. Set baseUrl to the same verified origin used by the Nuxt SEO site identity.
5. Disable browser-language redirects for the initial release.
6. Remove the hard-coded global HTML language value that would conflict with locale-derived head metadata.
7. Keep the existing static routes and verify default English behavior before translating components.
8. Align package-lock, CI, Node engine and deployment runtime using the general SEO roadmap's dependency compatibility gate.

Acceptance criteria:
- / resolves to English.
- /id resolves to Indonesian locale state.
- /en is not introduced as a duplicate default route.
- No redirect changes locale based on IP or browser preference.
- Typecheck and static generation succeed.

### Phase 2 — Extract and translate page content

**Goal:** Render a complete and meaningful homepage in each language using the same component architecture.

Tasks:
1. Create i18n/locales/en.json and i18n/locales/id.json.
2. Extract all visible strings from the hero, sections, header, footer, and contact area into semantic keys.
3. Extract relevant aria-labels, image alt text, and screen-reader strings.
4. Add localized page title, description, Open Graph title, and Open Graph description.
5. Translate the full Indonesian homepage; review the copy for natural Indonesian and factual consistency.
6. Add a missing-key / message-shape check so both locale files share required keys.
7. Keep the Afterimage concept page outside the localized indexable content set.

Acceptance criteria:
- No unintended hard-coded English user-facing copy remains on /id.
- No visible key falls back silently to English.
- The Indonesian page is a complete equivalent company profile.
- The same component and animation architecture serves both locales.

### Phase 3 — Implement locale-aware route head metadata

**Goal:** Generate correct HTML language, canonical, hreflang, and Open Graph locale tags.

Tasks:
1. Add useLocaleHead() at the global layout/root boundary as documented by the installed module version.
2. Ensure the generated htmlAttrs.lang matches the active locale.
3. Ensure baseUrl is set so alternate URLs are absolute production URLs.
4. Ensure canonical URLs are self-referencing per locale.
5. Ensure equivalent pages emit reciprocal hreflang including self.
6. Ensure non-equivalent and excluded pages do not get false alternate links.
7. Make page-level useSeoMeta() values reactive to the current locale.
8. Validate Open Graph locale values and check for duplicate canonical or alternate tags.
9. Do not create x-default unless a real language selector/fallback landing page is designed.

Acceptance criteria:
- / and /id have distinct self-canonicals.
- Both homepage variants have the same two-entry reciprocal hreflang set.
- HTML lang is correct on first response, not only after hydration.
- Metadata uses the correct production host and protocol.
- No duplicate or contradictory canonical/hreflang entries exist.

### Phase 4 — Add language switching and locale-aware navigation

**Goal:** Make the two languages discoverable and easy to switch between.

Tasks:
1. Add English / Bahasa Indonesia labels to the site header or persistent navigation.
2. Use useSwitchLocalePath() or NuxtLinkLocale, not manually concatenated paths.
3. Make the brand-home link remain within the selected locale.
4. Replace hard-coded /#section links with same-page hash links where appropriate.
5. For future pages, switch to the equivalent translated route.
6. Define and test fallback behavior for pages that have no translated equivalent.
7. Hide or specially handle the language switcher on Afterimage.
8. Check keyboard, screen-reader, touch, mobile, and focus behavior.

Acceptance criteria:
- Switching from / reaches /id; switching back reaches /.
- The active locale is announced accessibly.
- No internal navigation unexpectedly drops the locale.
- No language-switcher link points to a missing route.

### Phase 5 — Integrate localized sitemap and structured data

**Goal:** Keep the HTML metadata and sitemap as one coherent multilingual indexation model.

Tasks:
1. Coordinate with [Nuxt SEO Roadmap](./SEO_ROADMAP.md) before selecting the final SEO module bundle or individual modules.
2. Enable the existing Nuxt Sitemap / @nuxtjs/i18n integration.
3. Verify automatic locale sitemap generation for the selected route strategy.
4. Confirm both / and /id are included and their alternate URL relationships are emitted.
5. Exclude Afterimage from the sitemap.
6. Add/verify page-level inLanguage in relevant structured data.
7. Keep one shared Organization identity.
8. Confirm robots.txt allows public locale routes and references the intended sitemap.

Acceptance criteria:
- The published sitemap contains every indexable locale page exactly as intended.
- Sitemap alternate relationships match the HTML hreflang clusters.
- No noindex, redirecting, missing-translation, or placeholder-host URL appears.
- Organization identity is shared across locales.

### Phase 6 — Expand localized routes deliberately

**Goal:** Add future translated pages without weakening content quality or alternate-link accuracy.

Tasks:
1. Add a new page in English first with a genuine company-level purpose.
2. Decide whether the Indonesian equivalent is ready before exposing the alternate.
3. Use Nuxt i18n route mapping for translated slugs where useful.
4. Add localized route metadata and copy.
5. Add the page to the prerender route inventory.
6. Verify switcher mapping, self-canonical, reciprocal hreflang, and sitemap alternates.
7. Keep any English-only page out of the Indonesian alternate cluster until translated.

Acceptance criteria:
- Every new hreflang entry resolves to a complete, equivalent, indexable page.
- A route is never added to a locale sitemap before it is ready.
- Localized slugs and route mappings remain centralized and testable.

### Phase 7 — Search engine validation and monitoring

**Goal:** Verify that search engines can fetch both versions and understand their relationship.

Tasks:
1. Deploy the bilingual site to the verified production origin.
2. Verify / and /id in Google Search Console URL Inspection.
3. Submit the sitemap index or sitemap endpoint generated by the selected module.
4. Inspect rendered HTML for canonical, hreflang, lang, title, description, and robots values.
5. Monitor indexing and crawl results for both locales separately.
6. Check for soft 404s, wrong-language indexing, duplicate canonical selection, and missing alternates.
7. Review Indonesian search queries and landing-page engagement independently from English.
8. Maintain translated content as the English page evolves; update both versions in the same release when content remains equivalent.

Acceptance criteria:
- Search Console can fetch both locale URLs.
- Sitemap is processed without locale relationship errors.
- Canonical selection matches the intended localized pages.
- Hreflang clusters remain reciprocal as page count grows.

### Phase 8 — Automated i18n SEO CI

**Goal:** Prevent regressions when copy, routes, or SEO metadata change.

Add automated validation after static generation. The tests should inspect generated artifacts and fail loudly rather than relying on a manual browser check alone.

Required assertions:

| Check | Expected result |
|---|---|
| English homepage output | Exists and contains English page content |
| Indonesian homepage output | Exists and contains Indonesian page content |
| HTML language | en on /; id-ID on /id |
| Page title / description | Present, non-empty, locale-correct |
| Canonical | One absolute, self-referencing canonical per indexable locale page |
| Hreflang | Reciprocal set, includes self, uses en and id-ID |
| Hreflang destinations | Return 200 and are indexable |
| Alternate host | Same verified production origin |
| Duplicate tags | No duplicate canonical or contradictory hreflang entries |
| Sitemap | Both locale homepages included; Afterimage excluded |
| Sitemap alternates | Match the HTML locale relationships |
| Translation keys | Required key sets match; no missing public messages |
| Internal links | Locale-aware destinations exist |
| Afterimage | noindex,follow, no fake Indonesian alternate, no sitemap entry |
| Prerender coverage | Every indexable locale route has generated HTML |

A future test may parse generated sitemap XML and the head of each generated HTML file, then compare both against one route/locale expectation table. The expectation table should describe page equivalence; it must not become a second production metadata generator.

Browser-based checks remain necessary for translation fit, language-switcher behavior, and visual quality. CI validates structure and correctness, not editorial naturalness.

---

## 10. Target head metadata blueprint

The following is the expected conceptual output for the initial homepage pair. Replace the host placeholder only after the production origin is verified.

### English /

~~~html
<html lang="en">
<head>
  <title>Engineering What's Next | TARRA Soft</title>
  <link rel="canonical" href="https://PRODUCTION-HOST/" />
  <link rel="alternate" hreflang="en" href="https://PRODUCTION-HOST/" />
  <link rel="alternate" hreflang="id-ID" href="https://PRODUCTION-HOST/id" />
  <meta property="og:locale" content="en_US" />
  <!-- Localized description, OG title/description, and social image -->
</head>
~~~

### Indonesian /id

~~~html
<html lang="id-ID">
<head>
  <title>[Judul Bahasa Indonesia] | TARRA Soft</title>
  <link rel="canonical" href="https://PRODUCTION-HOST/id" />
  <link rel="alternate" hreflang="en" href="https://PRODUCTION-HOST/" />
  <link rel="alternate" hreflang="id-ID" href="https://PRODUCTION-HOST/id" />
  <meta property="og:locale" content="id_ID" />
  <!-- Deskripsi, OG title/description, and social image in Indonesian -->
</head>
~~~

The exact og:locale values must be validated against the Open Graph format produced by the chosen metadata configuration. The illustrative values above show the expected language/territory style; the hreflang values remain en and id-ID.

### Afterimage /concepts/afterimage

- noindex,follow.
- Not in the sitemap.
- No Indonesian alternate.
- Do not create /id/concepts/afterimage as a thin duplicate.
- Keep its actual rendered language consistent with its English copy.

---

## 11. Launch checklist

### Before enabling Indonesian indexation

- [ ] Confirm production hostname and canonical host.
- [ ] Confirm / remains English and /id is Bahasa Indonesia.
- [x] Install and lock a compatible @nuxtjs/i18n release.
- [x] Configure prefix_except_default, baseUrl, locale language tags, and translation files.
- [x] Disable automatic browser-language redirects.
- [x] Remove the hard-coded global lang="en" override.
- [x] Translate all homepage sections, metadata, navigation, accessibility labels, and footer.
- [ ] Review Indonesian copy for completeness and natural meaning.
- [x] Add the persistent, accessible language switcher.
- [x] Add useLocaleHead() once at the global head boundary.
- [x] Confirm one self-canonical per locale page in generated-output checks.
- [x] Confirm reciprocal hreflang with self-reference on every equivalent localized homepage in generated-output checks.
- [ ] Confirm the correct production origin is used everywhere.
- [x] Confirm sitemap locale alternates match HTML alternates.
- [x] Confirm Afterimage remains noindex and outside the locale sitemap.
- [x] Confirm /id is statically generated and directly accessible.
- [ ] Validate mobile, desktop, keyboard, reduced-motion, and WebGL fallback behavior in both languages.
- [x] Add i18n SEO assertions to CI.
- [ ] Inspect both URLs in Search Console after deployment.

### After launch

- [ ] Monitor indexing separately for English and Indonesian.
- [ ] Review Search Console page indexing and canonical reports by locale URL.
- [ ] Track Indonesian search impressions and queries independently.
- [ ] Keep both versions in sync whenever the underlying company facts or capabilities change.
- [ ] Revalidate hreflang and sitemap relationships whenever a route is renamed, added, removed, or translated.
- [ ] Do not add a new locale until there is a real content owner and a complete translation workflow.

---

## 12. Success criteria

The multilingual implementation is complete when:

1. English / and Indonesian /id are independently addressable and statically rendered.
2. Each page contains complete, natural-language content for its declared locale.
3. Every equivalent localized page has a reciprocal hreflang relationship that includes itself.
4. Each localized URL has a self-referencing canonical.
5. The generated HTML language and page metadata match the visible content.
6. Users can switch between languages and remain on the equivalent route when available.
7. Search engines can discover both locale versions without browser-dependent redirects.
8. Sitemap and HTML alternate relationships agree.
9. Afterimage remains a noindex experiment without a false translated alternate.
10. CI detects missing locale messages, invalid routes, and technical SEO regressions.

The goal is not simply to add a language toggle. It is to create two credible, independently discoverable versions of the TARRA Soft company profile while preserving one coherent brand, one codebase, and one maintainable source of truth.

---

## 13. Reference library

### Nuxt i18n

- [Nuxt i18n module](https://nuxt.com/modules/i18n/)
- [Nuxt i18n v10 documentation](https://i18n.nuxtjs.org/docs/)
- [SEO and useLocaleHead()](https://i18n.nuxtjs.org/docs/guide/seo/)
- [Routing strategies](https://i18n.nuxtjs.org/docs/guide)
- [Lazy-load translations](https://i18n.nuxtjs.org/docs/guide/lazy-load-translations)
- [Language switcher](https://i18n.nuxtjs.org/docs/guide/lang-switcher)
- [Browser-language detection](https://i18n.nuxtjs.org/docs/guide/browser-language-detection)
- [Ignoring localized routes](https://i18n.nuxtjs.org/docs/guide/ignoring-localized-routes)

### Nuxt SEO / sitemap

- [Nuxt SEO roadmap in this repository](./SEO_ROADMAP.md)
- [Nuxt Sitemap — i18n integration](https://nuxtseo.com/docs/sitemap/guides/i18n)
- [Nuxt SEO modules](https://nuxtseo.com/docs/nuxt-seo/getting-started/installation)

### Google Search Central

- [Managing multi-regional and multilingual sites](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites)
- [Tell Google about localized versions of your page](https://developers.google.com/search/docs/specialty/international/localized-versions)
- [International and multilingual sites overview](https://developers.google.com/search/docs/specialty/international/)
- [Build and submit a sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- [Canonicalization](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)
- [Google Search Console](https://search.google.com/search-console)

---

## 14. Change log

- **2026-12-02:** Initial repository audit and comprehensive multilingual SEO roadmap. Defined English / and Bahasa Indonesia /id, prefix_except_default, Nuxt i18n locale-head ownership, reciprocal hreflang, self-canonical policy, localized content and metadata, manual language switching, Afterimage exclusion, sitemap integration, static generation, QA, and CI acceptance criteria.


---

## 15. Implementation progress — December 2, 2026

The bilingual implementation was delivered by [PR #4](https://github.com/txufiknr/TARRA-Soft/pull/4), squash-merged into `main`. Agent-mode locale routes are tracked separately in [PR #5](https://github.com/txufiknr/TARRA-Soft/pull/5).

### Implemented and merged in `main`

- [x] Added `@nuxtjs/i18n` v10 configuration with `prefix_except_default`, English default, lazy locale files, explicit `en` / `id-ID` language tags, shared `NUXT_PUBLIC_SITE_URL`, and browser-language redirects disabled.
- [x] Added semantic English and Bahasa Indonesia message catalogs under `i18n/locales/`.
- [x] Localized the homepage hero, signal, capabilities, ecosystem/product portfolio, principles, contact section, navigation, and footer using one shared component tree.
- [x] Added a compact `EN / ID` language switcher in the global header. It uses `useSwitchLocalePath()`, native language names in accessible labels, and an active-route indication.
- [x] Kept the switcher visible on mobile while preserving the existing compact header layout.
- [x] Changed brand-home and in-page navigation to remain in the current locale.
- [x] Kept the English-only Afterimage concept outside localized routing and without an Indonesian hreflang alternate.
- [x] Added global `useLocaleHead()` integration for HTML language, canonical, hreflang, and Open Graph locale metadata.
- [x] Localized homepage title, description, Open Graph/X metadata, and WebPage `inLanguage` structured data.
- [x] Added a separate Indonesian Open Graph image so the embedded share-card headline matches the selected locale.
- [x] Preserved same-section URL fragments when visitors switch between English and Indonesian.
- [x] Extended the existing Nitro sitemap with both homepage URLs and reciprocal `xhtml:link` alternates.
- [x] Added message-shape and generated-HTML checks for both locales, plus locale-aware canonical/hreflang/sitemap assertions.

### Deliberate implementation decisions

- Keep the existing Nitro sitemap endpoint rather than adding a second SEO/sitemap module for a two-entry static sitemap. It now emits the standard XHTML alternate relationships. Reconsider the Nuxt Sitemap integration when routes become dynamic or numerous.
- Keep the language switcher as a compact inline text control in the top-right header, immediately before the primary CTA. It does not use flags, a dropdown, or a new navigation row.
- Keep Afterimage English-only and excluded from i18n route generation. It remains a visual experiment, not a translated company page.
- Do not auto-redirect based on browser language or IP. The visitor chooses a language, and each locale has a stable crawlable URL.

### Remaining before production

- [x] Generated and committed the npm lockfile for `@nuxtjs/i18n` v10.7.0; restored deterministic `npm ci` in CI.
- [x] Pass typecheck, static generation, SEO artifact checks, and locale-message checks on the merged PR #4 implementation.
- [x] Inspect generated HTML for `/` and `/id` through CI assertions covering canonical, hreflang, `lang`, metadata and JSON-LD.
- [ ] Perform desktop/mobile visual QA, including narrow widths, keyboard focus, screen readers, reduced motion, and the WebGL fallback.
- [ ] Confirm production hostname before publishing absolute canonical/alternate URLs.
- [ ] Verify deployed routes, sitemap, and Search Console after merge/deployment.
- [ ] Have a native Indonesian reviewer approve the final copy before enabling indexation.

Nuxt i18n's generated alternate set includes `en`, `id`, `id-ID`, and `x-default`; the custom sitemap mirrors this exact set. The current Indonesian text is an editorial first pass, not a claim of native-language review. The committed lockfile pins the resolved Nuxt i18n module version and CI has been restored to `npm ci`. The implementation is merged and CI-validated. It is not production-launch complete until desktop/mobile visual QA, native-language editorial review, and production-domain/deployment verification are complete.
