# TARRA Soft — Nuxt SEO Roadmap

> **Document type:** Technical SEO implementation roadmap  
> **Project:** TARRA Soft company-profile website (SIGNAL)  
> **Framework:** Nuxt 4 + Vue 3 + Nitro static generation  
> **Research date:** 2026-12-02  
> **Status:** SEO foundation merged to `main` (PR #3); bilingual SEO merged to `main` (PR #4); Agent-route SEO policy is implemented in PR #5. Production-domain and external verification remain pending.

---

## Current status at a glance

| Status | Work items |
|---|---|
| **Done** | Centralized site origin and indexability policy; canonical and social metadata; Organization/WebSite JSON-LD; Nitro robots and sitemap endpoints; bilingual homepage routes, localized metadata and hreflang; CI checks for generated SEO artifacts. SEO foundation and multilingual implementation are merged into `main`; Agent-mode technical SEO is awaiting PR #5 merge. |
| **In progress** | Agent routes' `noindex,follow`, self-canonical, hreflang exclusion and sitemap exclusion are implemented in [PR #5](https://github.com/txufiknr/TARRA-Soft/pull/5); the latest implementation is under CI validation in the PR. |
| **Pending** | Confirm the final production hostname and redirects; export/validate PNG or JPEG social cards; browser/device and accessibility QA; deploy and verify robots, sitemap, canonicals and hreflang; Search Console and Bing verification; social preview and Core Web Vitals monitoring. |

## Current status at a glance

| Status | Work items |
|---|---|
| **Done** | SEO foundation and environment-aware robots/sitemap implementation; canonical and social metadata; Organization/WebSite JSON-LD; bilingual homepage SEO and reciprocal locale alternates; generated-output checks; CI uses the committed lockfile. |
| **In progress** | Agent-route noindex/canonical/hreflang/sitemap rules and their generated-output assertions are included in PR #5, pending final CI and merge. |
| **Pending** | Confirm canonical production hostname and redirect policy; export and test PNG/JPEG social images; run browser/accessibility/performance QA; verify deployed endpoints and structured data; submit sitemap and verify Search Console/Bing; review analytics and Core Web Vitals after launch. |

## 1. Executive summary

Nuxt already gives this project a strong SEO foundation: server-rendered page output, static prerendering, and typed document-head composables. It does **not** automatically configure every technical SEO asset or publish structured data for the site.

The current repository has several important pieces in place, but is not yet launch-complete from a technical SEO perspective.

### Current implementation audit

| SEO concern | Current repository state | Assessment |
|---|---|---|
| SSR / prerendered HTML | Nuxt 4; Nitro prerenders / and /concepts/afterimage | **In place** |
| Global title and description | nuxt.config.ts → app.head | **In place** |
| Page title and description | Homepage uses useSeoMeta; Afterimage has its own metadata | **In place** |
| Open Graph basics | Homepage has OG title, description, type, URL, image and alt text | **In place** |
| X/Twitter card | summary_large_image with title, description and image | **In place** |
| Canonical URLs | Self-referencing homepage canonical derived from `NUXT_PUBLIC_SITE_URL` (default `https://tarra-soft.vercel.app`) | **In place** — verify deployment env |
| Internationalization / hreflang | English `/` and Indonesian `/id` with reciprocal locale alternates, self-canonicals, localized metadata and sitemap alternates | **Implemented** — see [Multilingual & International SEO Roadmap](./MULTILINGUAL_SEO_ROADMAP.md) |
| robots.txt | Nitro endpoint emits crawl policy and production sitemap declaration from centralized config | **In place** |
| XML sitemap | Nitro endpoint emits both indexable homepage locales with reciprocal XHTML alternates; Afterimage and noindex Agent routes excluded | **In place** |
| JSON-LD / Schema.org | Homepage emits Organization and WebSite JSON-LD graph | **In place** — verify facts remain accurate |
| Open Graph image | Branded 1200 × 630 SVG share asset configured | **In place** — convert to PNG/JPEG before relying on broad social-platform support |
| llms.txt | Not present | **Optional** — not a Google Search requirement |
| Alternate concept indexing | /concepts/afterimage uses noindex,follow | **Correct; preserve** |
| Search Console / Bing Webmaster Tools | No evidence of site verification in repository | **External launch task** |
| SEO checks in CI | `npm ci`, typecheck, static generation, SEO artifact, i18n and Agent-route assertions | **Passed** on current PR #5 implementation head; rerun is triggered by each follow-up commit |

### Milestone 1 implementation progress

Merged implementation on `main` (SEO foundation PR #3), with multilingual enhancements merged in PR #4:

- Centralized the canonical origin in Nuxt public runtime config. `NUXT_PUBLIC_SITE_URL` defaults to `https://tarra-soft.vercel.app`.
- Added an explicit indexability switch. Vercel production defaults to indexable; preview deployments default to `noindex,follow`. Override with `NUXT_PUBLIC_SITE_INDEXABLE=true|false`.
- Added a canonical URL composable and homepage canonical, Open Graph and X/Twitter metadata.
- Added Organization and WebSite JSON-LD based only on facts already stated on the homepage.
- Replaced the static robots file with an environment-aware Nitro endpoint and added a generated XML sitemap. The sitemap lists the indexable English and Indonesian homepages; noindex Agent and Afterimage routes are excluded.
- Added a branded 1200 × 630 SVG social image. SVG support varies across social platforms; a PNG/JPEG export remains a pre-launch compatibility task.
- Changed CI from `npm install` to `npm ci` and added generated-artifact assertions.

Verified: GitHub Actions passed dependency installation, typecheck, static generation and generated SEO artifact assertions for the production-indexable configuration. Not yet verified: the deployed production HTML/endpoints, social-platform preview rendering, Search Console ownership, and redirect behavior for alternate hostnames. These must be checked before treating the site as launch-complete.

### Recommended outcome

1. Keep Nuxt's native useSeoMeta() / useHead() composables for page-level metadata.
2. Establish one verified production site URL and canonical host before generating URLs.
3. Add controlled robots and sitemap generation.
4. Add accurate Organization and WebSite JSON-LD.
5. Create a deliberate Open Graph image and complete social metadata.
6. Keep Afterimage crawlable but non-indexable, and exclude it from the sitemap.
7. Add automated checks for rendered HTML, canonical URLs, robots, sitemap, structured data and broken links.
8. Treat llms.txt as an optional AI-agent convenience, not a Google ranking tactic.
9. Add English and Bahasa Indonesia as independent localized versions, with reciprocal hreflang, self-canonicals, and a localized sitemap. See the [Multilingual & International SEO Roadmap](./MULTILINGUAL_SEO_ROADMAP.md) for the dedicated implementation plan.

The site is a corporate brand experience, not the TarraPOS product website. The planned Human / Agent audience-mode switch and Agent-page content are specified in the [Human / Agent Experience Roadmap](./HUMAN_AGENT_EXPERIENCE_ROADMAP.md). SEO should build TARRA Soft's parent-company identity, explain its actual technology disciplines, and direct visitors to its products without duplicating each product's full marketing funnel.

---

## 2. Nuxt SEO 101: built-in versus explicit work

### 2.1 What Nuxt provides natively

Nuxt uses Unhead to manage the document head. The built-in tools include:

- app.head in nuxt.config.ts for global, static head defaults.
- useHead() for programmatic and reactive head configuration.
- useSeoMeta() for typed, SEO-focused metadata such as title, description, Open Graph and social-card fields.
- Server-side rendering and static prerendering, so crawlers can receive meaningful HTML without waiting for a client-only application shell.

Recommended pattern: keep global defaults in nuxt.config.ts, and declare each route's distinct metadata close to that route with useSeoMeta(). Use useHead() for tags not represented by the SEO-meta helper, such as canonical links and manually implemented JSON-LD script elements.

Nuxt's meta composables manage tags; they do not decide the business identity, write metadata, or invent the canonical URL. The values and per-route behavior still need to be authored and verified.

Official Nuxt references:
- [SEO and Meta](https://nuxt.com/docs/4.x/getting-started/seo-meta)
- [useSeoMeta](https://nuxt.com/docs/api/composables/use-seo-meta)
- [useHead](https://nuxt.com/docs/api/composables/use-head)

### 2.2 What Nuxt core does not automatically create

| Asset / feature | Nuxt core alone? | Implementation path |
|---|---|---|
| Title and meta description | Tags can be authored with built-in head APIs; content is not generated for you | app.head + page-level useSeoMeta |
| Open Graph / X metadata | Tags can be authored natively; image assets and values are ours to supply | useSeoMeta + public OG image |
| Canonical URL | Not inferred safely from an unknown production domain | useHead canonical link or Nuxt SEO utilities |
| robots.txt | No automatic crawler policy from core Nuxt | Static file in public/ or robots module |
| XML sitemap | Nitro prerender route configuration is not a sitemap generator | Sitemap module or maintained static sitemap |
| JSON-LD | Can be inserted with useHead; a Schema.org graph is not generated automatically | Typed Schema.org module or carefully serialized JSON-LD |
| llms.txt / Markdown mirrors | Not a core Nuxt feature | Optional Nuxt AI Ready module or maintained static files |
| Search Console | Not a framework feature | Verify the live domain in Google Search Console |
| Ranking guarantees | Never provided by a framework or module | Depends on content, discovery, quality and competition |

**Important distinction:** the existing nitro.prerender.routes array tells Nitro which routes to prerender. It does not, by itself, publish an XML sitemap.

Nuxt SEO is a separate community-maintained module ecosystem. Its @nuxtjs/seo bundle currently combines modules for robots, sitemap, Schema.org, OG images, site configuration, SEO utilities, link checking, AI-ready Markdown and deployment skew protection. These are additions to Nuxt, not hidden built-in Nuxt features.

References:
- [Nuxt SEO — introduction](https://nuxtseo.com/docs/nuxt-seo/getting-started/introduction)
- [Nuxt SEO — module setup](https://nuxtseo.com/docs/nuxt-seo/guides/using-the-modules)
- [Nuxt SEO — installation and compatibility](https://nuxtseo.com/docs/nuxt-seo/getting-started/installation)

### 2.3 Recommended module strategy for this repository

The site currently has two routes and no CMS, database or dynamic content source. Avoid adding an SEO abstraction for every possible future feature.

**Chosen implementation: Nuxt-native head APIs plus small Nitro endpoints.**

For this two-route, statically generated company site, the first milestone deliberately avoids installing `@nuxtjs/seo` or separate SEO modules. Nuxt already provides SSR, `useSeoMeta()`, `useHead()` and Nitro route handlers. A small amount of explicit code is sufficient for the current needs:

- Native `useSeoMeta()` and `useHead()` for canonical, Open Graph/X metadata and JSON-LD.
- One composable for absolute canonical URLs.
- Nitro endpoints for `/robots.txt` and `/sitemap.xml`, both reading the same configured site origin.
- A static social image and a CI artifact checker.

This avoids adding a nine-module bundle (or three individual modules) before the site has a CMS, dynamic content or enough routes to justify it. Reconsider Nuxt SEO modules when route count, content volume, localization, or structured-data complexity materially grows.

The module-based option remains valid. If adopted later, remove the custom Nitro endpoints and ensure only one implementation owns each of `/robots.txt` and `/sitemap.xml`.

#### Compatibility gate

The current project declares:

- Nuxt ^4.7.1
- Node engine >=20.19.0
- .npmrc has engine-strict=true
- GitHub Actions selects Node 22

Nuxt SEO v6 documentation states a minimum of Nuxt 4.6.1 and a Node runtime range beginning at Node 22.22.3 (or supported newer major versions). The current Nuxt version satisfies the Nuxt requirement, but the repository's declared Node engine range is broader than the module's documented runtime requirement.

Before adopting Nuxt SEO v6 or its current standalone module releases:

1. Confirm the Node version supported by the exact package versions being installed.
2. Align package.json engines.node, local development, CI and the production deployment runtime.
3. With engine-strict=true, treat dependency engine compatibility as a build gate.
4. Commit package-lock.json and use npm ci so CI and deployment install the same dependency graph.

Do not install the latest module first and discover the runtime mismatch in production.

---

## 3. Search-engine concepts and implementation rules

### 3.1 Crawling, indexing and ranking are different

- **Crawling:** a bot can fetch the URL and its resources.
- **Indexing:** a search engine decides whether the fetched content belongs in its index.
- **Ranking:** an indexed page is selected and ordered for a particular query.

A URL in a sitemap is a discovery hint, not an indexing command or ranking guarantee. A page returning HTTP 200 is not automatically guaranteed to be indexed.

### 3.2 robots.txt is not a noindex mechanism

robots.txt primarily controls crawler access. It is not a reliable way to keep a page out of Google Search. If Google is blocked from fetching a page, it may not see that page's noindex meta directive.

For a page that must not appear in search:

- allow the crawler to fetch it;
- return a normal response;
- publish meta name="robots" content="noindex,follow" or an equivalent X-Robots-Tag header;
- do not include it in the XML sitemap.

The current Afterimage route follows the correct core pattern: it has noindex,follow, and public/robots.txt does not block the route. Preserve this behavior.

For staging/preview deployments, use an explicit environment-aware noindex policy or an access-controlled deployment. Do not rely on robots disallow rules alone to hide a publicly reachable staging site.

Google references:
- [Introduction to robots.txt](https://developers.google.com/search/docs/crawling-indexing/robots/intro)
- [Robots meta tag and X-Robots-Tag](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag)
- [Control what you share on Search](https://developers.google.com/search/docs/crawling-indexing/control-what-you-share)

### 3.3 Canonical URLs

A canonical tag tells search engines which URL is preferred when the same or substantially similar content can be reached through multiple URLs.

Rules for TARRA Soft:

- choose one production hostname (apex or www) and use it consistently;
- redirect the alternate hostname and HTTP to the chosen HTTPS hostname;
- use absolute canonical URLs;
- use a self-referencing canonical on each indexable route;
- do not canonicalize Afterimage to the homepage merely to hide it; it is a distinct noindex concept page;
- strip tracking/query parameters from canonicals unless a query genuinely represents a separate indexable resource;
- include only canonical URLs in the sitemap.

Redirects, canonical annotations and sitemap inclusion are complementary canonicalization signals. Google may still select a different canonical if its systems judge another URL more appropriate.

Reference:
- [How to specify a canonical URL](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)

### 3.4 Title and description

Each indexable route should have:

- one descriptive, unique title;
- one useful, unique meta description;
- an obvious primary H1;
- section headings that explain the page's real content;
- meaningful anchor and link text.

Do not treat character counts as hard Google rules. Write concise, distinctive titles that identify the company and the page. Meta descriptions should summarize the visible page and help a human decide whether to click; Google may choose a different snippet for a query.

For the current homepage, “Engineering What's Next” is a strong brand line, but the title and visible page should also communicate what TARRA Soft actually is. The page description already mentions an independent technology studio, intelligent software, AI-powered products and digital infrastructure. Preserve that factual positioning while making the title more descriptive.

Do not keyword-stuff headings, repeat city names unnaturally, or create pages for phrases that do not match real products/services.

References:
- [Google SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- [Google title links](https://developers.google.com/search/docs/appearance/title-link)
- [Control snippets and descriptions](https://developers.google.com/search/docs/appearance/snippet)

### 3.5 Open Graph and social cards

Open Graph and X/Twitter metadata primarily improve the appearance of shared links. They are not a substitute for crawlable content, and should not be confused with canonical or structured-data markup.

Create a branded image asset:

- recommended canvas: 1200 × 630 pixels;
- keep the TARRA mark and text within safe margins;
- ensure readable contrast and legibility at small preview sizes;
- use an absolute, publicly accessible HTTPS image URL;
- provide og:image:alt where supported;
- use twitter:card=summary_large_image and a matching twitter:image;
- avoid using a live WebGL canvas as the social image.

The initial company-site share image can be static. A future OG-image template system is only justified when there are enough distinct pages that manual assets become repetitive.

### 3.6 Structured data / JSON-LD

JSON-LD gives search engines explicit, machine-readable context. It must describe facts that are visible on the page and true about the organization. It is not a mechanism to invent claims or force a rich result.

Recommended initial graph:

| Type | Placement | Purpose |
|---|---|---|
| Organization | Homepage | Identify TARRA Soft and its verified public identity |
| WebSite | Homepage / site graph | Identify the site and its publisher |
| WebPage | Per route, if generated by the chosen module | Associate a page with the site |
| BreadcrumbList | Only when meaningful breadcrumbs exist | Describe a real breadcrumb path |

Organization properties to consider once verified:

- name: TARRA Soft;
- url: verified production URL;
- logo: publicly crawlable official logo asset;
- description: concise, factual description matching the visible page;
- sameAs: official company social/profile URLs only;
- legalName: only if the public legal entity name is confirmed;
- contactPoint: only if a real public contact channel is published.

Do not add a physical address, phone number, founder identity, founding date, revenue, award, rating or review unless it is accurate and public. Do not mark TARRA Soft as a LocalBusiness without a real eligible local business presence.

Do not add Product, Offer, Review or AggregateRating markup to the corporate homepage merely because the ecosystem mentions TarraPOS. The product's own website should own its product-specific structured data.

Google recommends Organization data on the homepage or a page describing the organization. Valid markup can make a page eligible for certain search features; it does not guarantee a rich result or a Knowledge Panel.

References:
- [Google Organization structured data](https://developers.google.com/search/docs/appearance/structured-data/organization)
- [General structured data guidelines](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)
- [Schema.org Organization](https://schema.org/Organization)
- [Schema.org WebSite](https://schema.org/WebSite)

### 3.7 Sitemap

The sitemap should list canonical, indexable pages that we want search engines to discover.

Initial intended sitemap:

| Route | Include? | Reason |
|---|---|---|
| / | Yes | Primary company profile |
| /concepts/afterimage | No | Explicitly noindex; alternate design sandbox |
| Future public About / Contact / Capabilities pages | Yes, if created and indexable | Distinct useful landing pages |
| Staging, preview, test or internal routes | No | Not production search content |

Rules:

- absolute HTTPS URLs only;
- no redirected, noindex or canonicalized-away routes;
- use meaningful lastmod only when the page's content really changed;
- do not update lastmod on every deploy without content changes;
- publish the sitemap at the root and reference it from robots.txt;
- submit it in Search Console after the production domain is verified.

A sitemap helps discovery. It does not guarantee crawling, indexing or ranking.

References:
- [Google sitemap overview](https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview)
- [Build and submit a sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- [Nuxt Sitemap](https://nuxtseo.com/docs/sitemap/getting-started/introduction)

### 3.8 llms.txt, AI discovery and Google Search

Keep three different things separate:

1. **SEO / Google Search:** normal crawlable HTML, clear content, canonical URLs, sitemap, metadata, structured data where appropriate.
2. **Crawler policy:** robots.txt and the controls supported by each crawler.
3. **AI-agent convenience:** optional Markdown representations and an llms.txt index.

Nuxt AI Ready can publish /llms.txt, /llms-full.txt and Markdown versions of eligible pages. That may make a site easier for tools or agents that choose to consume the convention.

However, Google's current AI-search guidance explicitly says that Google Search does not use llms.txt as a special signal and that creating it is not required to appear in AI Overviews or AI Mode. It also says there is no special AI schema or machine-readable file required for those features.

**Recommendation:** defer llms.txt until the public site has accurate, useful content worth exposing to external agents. If it is later enabled, publish only intentionally public company material. Never expose private roadmap documents, internal architecture, credentials, unreleased product details or user data through generated Markdown.

References:
- [Nuxt AI Ready](https://nuxtseo.com/docs/ai-ready/getting-started/introduction)
- [Nuxt AI Ready configuration](https://nuxtseo.com/docs/ai-ready/api/config)
- [Google: AI features and your website](https://developers.google.com/search/docs/appearance/ai-features)
- [Google: AI optimization guide and LLMS.txt clarification](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)

### 3.9 Content, images and internal linking

Search optimization still depends on useful content. A visually spectacular one-page site with generic copy can be technically indexable but still have little relevance for a specific non-brand search.

For SIGNAL:

- keep the main headline and company description as real DOM text;
- explain what TARRA Soft builds, who it helps and what makes its approach credible;
- make the four capability areas specific enough to be meaningful, but avoid presenting speculative capabilities as delivered services;
- describe TarraPOS as a flagship product and link to its canonical product website;
- add project/case-study pages only when there is real work and substantiated detail to show;
- make contact information easy to discover;
- use descriptive link labels rather than “click here”;
- use descriptive filenames and useful alt text for meaningful images;
- use empty alt text or hide decorative images from assistive technology when they carry no additional information;
- keep the particle canvas and purely decorative ribbon out of the accessibility name/content model.

If the audience is primarily Indonesian, consider a genuine Indonesian-language experience rather than sprinkling Indonesian keywords into English pages. If localization is approved, use distinct localized URLs, translated content, correct lang, reciprocal hreflang annotations and self-canonicals. Do not add hreflang for translations that do not exist.

References:
- [Google Search Essentials](https://developers.google.com/search/docs/essentials)
- [Google image SEO](https://developers.google.com/search/docs/appearance/google-images)
- [Google multilingual and multi-regional sites](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites)

### 3.10 JavaScript, WebGL and SEO

The WebGL experience is not inherently an SEO problem. It becomes a problem if meaningful text, links or page metadata exist only inside the canvas or only after client-side animation.

Keep the existing architectural rule:

- page copy and navigation are rendered as HTML by Nuxt;
- the 3D scene is decorative and client-only;
- the scene must not gate the H1, key text or calls to action;
- never make important content appear only after a pointer interaction;
- ensure the prerendered HTML contains each route's title, description, main content and crawlable links;
- do not hide meaningful content with an initial animation state that leaves it invisible if JavaScript fails.

Google can process JavaScript, but server-side rendering and prerendering make content available earlier and help crawlers that do not execute JavaScript. Verify the generated HTML and Google's rendered view rather than relying only on how a fully hydrated browser looks.

References:
- [Google JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)
- [Nuxt prerendering](https://nuxt.com/docs/4.x/getting-started/prerendering)

### 3.11 Performance and Core Web Vitals

The SIGNAL site deliberately uses WebGL and intensive motion, but its first HTML response and primary content should remain independent of the GPU experience.

Use Google's current Core Web Vitals 'good' thresholds as targets at the 75th percentile:

| Metric | Good target | What it measures |
|---|---:|---|
| LCP | ≤ 2.5 s | Loading performance |
| INP | ≤ 200 ms | Responsiveness |
| CLS | ≤ 0.1 | Visual stability |

Practical priorities:

- reserve layout space for the hero and major visual assets;
- avoid font swaps that cause large text/layout shifts;
- preload only genuinely critical font files and avoid over-preloading all font weights;
- defer the Three.js scene until after meaningful page content is present;
- keep canvas DPR and particle count adaptive;
- pause offscreen rendering and respect reduced motion;
- do not run expensive continuous work when the tab is hidden;
- avoid long main-thread tasks during the initial interactive period;
- use real-user field data when available, not only one Lighthouse lab run.

A perfect Lighthouse score is not a ranking guarantee. Google recommends a good overall page experience and Core Web Vitals, but relevance and content quality remain important.

References:
- [Google Core Web Vitals](https://developers.google.com/search/docs/appearance/core-web-vitals)
- [Google page experience](https://developers.google.com/search/docs/appearance/page-experience)
- [PageSpeed Insights](https://pagespeed.web.dev/)

---

## 4. Recommended site identity and metadata model

### 4.1 One source of truth

Do not scatter the production hostname, organization name, logo URL and social accounts across page files.

Create one verified site identity configuration. If the selected Nuxt SEO module provides a typed site.url / site.name configuration, use that as the source of truth. Otherwise define a small typed public runtime/config value and pass it into canonical, sitemap and schema generation.

Required values before launch:

| Value | Status / action |
|---|---|
| Production domain | **Unconfirmed in repository** — owner must confirm exact public hostname |
| Preferred canonical host | Decide apex vs www |
| Site name | TARRA Soft |
| Default locale | English (lang="en" is currently configured) |
| Public logo URL | Use the official, production-hosted logo asset |
| Company legal name | Confirm before adding legalName |
| Company social URLs | Add only verified official accounts |
| Public contact | Add only a real public contact channel |

The roadmap deliberately does not invent a domain, email address, legal entity name or social URL.

### 4.2 Global head defaults

Keep global defaults in one place:

- default title / title template;
- default description;
- HTML language;
- favicon and theme color;
- default Open Graph image and social card;
- canonical policy (implemented via the selected module or route-level useHead).

Each route overrides title and description with its own unique content.

### 4.3 Route metadata contract

For every indexable route, require:

| Field | Required? | Rule |
|---|---|---|
| Title | Yes | Unique and descriptive |
| Meta description | Yes | Unique and faithful to visible content |
| Canonical | Yes | Absolute, preferred production host |
| Robots | Default index/follow | Explicit noindex only for intentionally excluded pages |
| Open Graph title | Yes | Usually mirrors or adapts page title |
| Open Graph description | Yes | Mirrors the page's main value proposition |
| Open Graph image | Yes | Valid absolute HTTPS URL |
| X/Twitter card | Yes | summary_large_image when using the wide image |
| H1 | Yes | One clear primary page heading |
| JSON-LD | Where relevant | Accurate and validated; Organization on homepage |
| Sitemap entry | Yes for indexable routes | Only canonical URLs intended for search |

For the current route set:

- /: index, follow; self-canonical; included in sitemap.
- /concepts/afterimage: noindex, follow; exclude from sitemap.
- Preview/staging host: noindex across all routes until production is live.

---

## 5. Related implementation roadmap

Internationalization has a separate, cross-linked plan because locale routing, translation completeness, hreflang, locale switching, and localized sitemap behavior require their own acceptance criteria. Follow [Multilingual & International SEO Roadmap](./MULTILINGUAL_SEO_ROADMAP.md) alongside this document; do not treat hreflang as a one-line metadata task.

## 6. Implementation roadmap

Priorities are ordered to prevent polishing optional AI files while core indexing information is still missing.

### Phase 0 — Confirm production identity and strategy

**Priority:** P0 · **Gate:** must complete before canonical/sitemap production configuration

- [ ] Confirm exact production domain and preferred hostname.
- [ ] Confirm HTTPS and redirect behavior for alternate hostnames.
- [ ] Confirm business/legal name to publish, if different from TARRA Soft.
- [ ] Confirm public social accounts and contact channel.
- [ ] Confirm whether English is the initial target language or whether a real Indonesian locale is also required.
- [ ] Confirm that Afterimage remains a private/noindex comparison route.
- [ ] Confirm hosting output mode: static .output/public or Nitro server output.
- [ ] Decide Nuxt SEO bundle versus individual modules.
- [ ] Align Node runtime compatibility before installing current Nuxt SEO module versions.

**Acceptance criteria:** all canonical identity values are confirmed; no placeholder domain or invented public company details are used.

### Phase 1 — Complete core metadata

**Priority:** P0

- [x] Keep app.head as the global default source.
- [x] Use route-level useSeoMeta() for unique title and description.
- [ ] Add a title template (for example, route title followed by TARRA Soft) without duplicating the brand name.
- [x] Add production canonical URLs.
- [x] Complete Open Graph values: og:url, og:image, og:image:alt, og:title, og:description, og:type.
- [x] Complete X/Twitter card metadata with twitter:image.
- [x] Create a branded static 1200×630 Open Graph image.
- [x] Keep Afterimage's noindex,follow directive.
- [x] Add an environment-aware noindex safeguard for non-production deployments.
- [x] Review the homepage title and visible H1/copy so the page quickly explains that TARRA Soft is a technology/software studio.

**Acceptance criteria:** every route has exactly one intended title, description, canonical and social preview; staging cannot accidentally become indexable.

### Phase 2 — Robots and XML sitemap

**Priority:** P0

- [x] Choose one robots implementation: Nuxt Robots module or static public/robots.txt.
- [ ] If using a module, remove the conflicting static file.
- [x] Keep public assets and Nuxt resources crawlable.
- [x] Add the absolute production sitemap URL to robots.txt.
- [x] Generate /sitemap.xml from the actual set of production routes.
- [x] Include only canonical, indexable routes.
- [x] Explicitly exclude Afterimage and all staging/preview routes.
- [ ] Ensure sitemap URLs use HTTPS and the preferred host.
- [ ] Validate that /robots.txt and /sitemap.xml both return HTTP 200 after deployment.

**Acceptance criteria:** a valid production sitemap exists; robots references it; Afterimage is crawlable enough for Google to see noindex but is not present in the sitemap.

### Phase 3 — Structured data / Organization identity

**Priority:** P1

- [x] Choose Schema.org JSON-LD implementation (prefer the typed Nuxt Schema.org module if Nuxt SEO is adopted).
- [x] Add an Organization entity to the homepage graph.
- [x] Add a WebSite entity and connect it to the organization as publisher.
- [ ] Use the official public logo with a crawlable absolute URL.
- [ ] Populate sameAs only with official company profiles.
- [ ] Add legalName, contactPoint, address or other optional properties only after verification.
- [x] Keep schema claims consistent with visible content.
- [x] Do not add fabricated ratings, reviews, local business address or product offers.
- [x] Validate JSON-LD syntax and test with Google's Rich Results Test / Search Console enhancements where applicable.

**Acceptance criteria:** valid JSON-LD is present in rendered HTML; all properties are grounded in verifiable public facts; no misleading markup is emitted.

### Phase 4 — Content relevance and social/image quality

**Priority:** P1

- [ ] Define the brand's actual search audience and markets.
- [ ] Map one primary intent to the homepage; do not expect one page to rank for every service, technology and product keyword.
- [x] Make the first screen communicate what TARRA Soft is, not only its aspirational slogan.
- [x] Improve capability descriptions with specific, truthful language.
- [x] Describe TarraPOS as a flagship product and link to its canonical product destination.
- [ ] Add project/case-study pages only when there is real work and substantiated detail to show.
- [x] Make contact information easy to discover.
- [ ] Use descriptive filenames and useful alt text for meaningful images; decorative graphics should remain decorative.
- [ ] Publish an About/Company page if visitors need deeper company identity and trust context.
- [ ] Add dedicated capability or case-study pages only when there is distinct, useful content to support them.
- [x] If Indonesian localization is approved, create real translated routes and implement reciprocal hreflang and self-canonicals.

**Acceptance criteria:** the site describes real capabilities clearly, the main search intent is obvious, and every new indexable route has meaningful unique content.

### Phase 5 — Search-engine registration and monitoring

**Priority:** P1 · **Gate:** production domain is live

- [ ] Verify a Google Search Console Domain property using DNS.
- [ ] Submit the XML sitemap.
- [ ] Inspect the homepage URL and confirm Google sees the expected rendered HTML.
- [ ] Inspect the Afterimage URL and verify that Google can crawl it and sees noindex.
- [ ] Review indexing status, crawl errors, canonical selection and manual/security issues.
- [ ] Verify the domain in Bing Webmaster Tools.
- [ ] Optionally import Search Console data into Bing Webmaster Tools and submit the sitemap there.
- [ ] Configure privacy-appropriate analytics if desired; analytics is measurement, not a substitute for Search Console.
- [ ] Establish a monthly review of indexed pages, impressions, clicks, branded queries, non-branded queries and Core Web Vitals.

**Acceptance criteria:** site ownership verified, sitemap submitted, important URLs inspected and monitoring owner established.

### Phase 6 — CI, automated SEO validation and release gates

**Priority:** P1

Extend .github/workflows/ci.yml after module installation and lockfile work.

Recommended pipeline:

1. npm ci
2. npm run typecheck
3. npm run build
4. npm run generate
5. SEO output assertions against generated HTML and public files.
6. Link checker.
7. Optional Playwright crawl/render smoke tests.

Automated assertions should verify:

- [x] Every indexable route has a non-empty title and description.
- [x] Every indexable route has one absolute canonical URL.
- [ ] No unintended duplicate title/description/canonical values.
- [x] Afterimage includes noindex.
- [x] Afterimage is absent from the sitemap.
- [ ] Sitemap URLs are absolute, use the production host and do not include staging.
- [x] Robots contains the sitemap declaration and does not block required assets.
- [x] The homepage emits valid JSON-LD.
- [x] JSON-LD does not contain placeholder URLs or unverified company facts.
- [x] Generated HTML contains the H1 and primary page copy without requiring WebGL or client-side interaction.
- [ ] Local links resolve and no important route returns an unintended 404.
- [ ] Social preview image paths return HTTP 200 in the deployed environment.

**Acceptance criteria:** the SEO contract is reproducibly checked on every PR and production push.

### Phase 7 — Optional AI-agent discoverability

**Priority:** P2 · **Not a Google SEO prerequisite**

Only proceed when the site has useful public content that would benefit from Markdown discovery.

- [ ] Decide whether publishing llms.txt and llms-full.txt serves a real audience/tooling need.
- [ ] Evaluate Nuxt AI Ready or a small manually maintained file.
- [ ] Expose only public company pages and public product links.
- [ ] Exclude noindex concepts, preview routes and internal documentation.
- [ ] Review generated Markdown for leaked private/internal content.
- [ ] Keep crawler/training policies separate from AI-ready Markdown.
- [ ] Measure usefulness through real agent referrals or support requests, not assumptions about Google rankings.

**Acceptance criteria:** optional AI files are accurate and intentionally public; nobody treats their presence as a ranking guarantee.

---

## 7. Target metadata blueprint

The examples below are templates. Replace https://<PRODUCTION-DOMAIN> only after the canonical hostname has been confirmed.

### Homepage

Suggested title direction:

**TARRA Soft — AI, Software Engineering & Digital Infrastructure**

Suggested description direction:

**TARRA Soft is an independent technology studio building intelligent software, AI-powered products and digital infrastructure.**

Suggested social values:

- og:type: website
- og:title: TARRA Soft — Engineering What's Next
- og:description: a concise, human-readable summary of the company
- og:url: canonical homepage URL
- og:image: absolute production URL for the 1200×630 share image
- twitter:card: summary_large_image
- twitter:image: same verified share image

### Afterimage

- Title: Afterimage — TARRA Soft Experimental Concept
- Robots: noindex,follow
- Canonical: its own URL if canonical metadata is emitted
- Sitemap: excluded
- No Organization/Product schema duplication required for this visual comparison route

### JSON-LD conceptual graph

Use the Nuxt Schema.org module's typed APIs or an equally safe implementation. This is a conceptual model, not a copy-paste payload with invented data:

~~~text
WebSite
  name: TARRA Soft
  url: verified production origin
  publisher -> Organization

Organization
  name: TARRA Soft
  url: verified production origin
  logo -> official public logo asset
  sameAs -> verified official social/profile URLs only
  legalName -> only if verified
~~~

---

## 8. Launch checklist

### Before DNS / production launch

- [ ] Production hostname and preferred canonical host are confirmed.
- [ ] TLS/HTTPS and alternate-host redirects work.
- [ ] Node runtime, package engines and CI are aligned.
- [ ] A lockfile is committed and CI uses npm ci.
- [ ] Global and route-level metadata are complete.
- [ ] Canonical URLs are absolute and point to the preferred host.
- [ ] Robots and sitemap have a single implementation owner.
- [ ] XML sitemap contains only indexable canonical production pages.
- [ ] Organization JSON-LD is validated and factually accurate.
- [ ] OG image and favicon assets are publicly accessible.
- [ ] Preview/staging sites are noindex or access controlled.
- [ ] Afterimage is noindex and omitted from the sitemap.
- [ ] Generated HTML has meaningful headings, copy and crawlable links.

### After launch

- [ ] Google Search Console verifies the Domain property.
- [ ] Sitemap is submitted and reports no errors.
- [ ] Homepage is inspected with URL Inspection.
- [ ] Afterimage is confirmed as excluded by noindex.
- [ ] Bing Webmaster Tools is verified.
- [ ] Social previews are checked in real share debuggers.
- [ ] Rich Results Test / Schema Validator reports no JSON-LD syntax errors.
- [ ] PageSpeed Insights and field Core Web Vitals are monitored.
- [ ] Important branded and non-branded queries are tracked over time.

---

## 9. Success criteria

The roadmap is complete when the site has:

1. A verified production identity and one canonical hostname.
2. Unique and accurate metadata on every intended public route.
3. A valid robots.txt and XML sitemap.
4. Correct noindex behavior for the Afterimage concept and non-production environments.
5. Valid Organization/WebSite JSON-LD based on verified public facts.
6. Complete Open Graph/X card previews.
7. Search Console and Bing Webmaster Tools monitoring.
8. CI coverage for the most important SEO invariants.
9. A useful, crawlable page that describes the actual company and its ecosystem.
10. No dependency on WebGL, animation, or client-only execution for core content discovery.

Success is not defined by a guaranteed ranking, a perfect Lighthouse score or the mere presence of every possible SEO file. It is defined by accurate company information, reliable crawl/index behavior, useful content, technically sound delivery and measurable improvement over time.

---

## 10. Recommended reference library

### Nuxt

- [Nuxt SEO and Meta](https://nuxt.com/docs/4.x/getting-started/seo-meta)
- [Nuxt useSeoMeta](https://nuxt.com/docs/api/composables/use-seo-meta)
- [Nuxt useHead](https://nuxt.com/docs/api/composables/use-head)
- [Nuxt prerendering](https://nuxt.com/docs/4.x/getting-started/prerendering)
- [Nuxt SEO module overview](https://nuxtseo.com/docs/nuxt-seo/getting-started/introduction)
- [Nuxt SEO installation and version requirements](https://nuxtseo.com/docs/nuxt-seo/getting-started/installation)
- [Nuxt SEO module configuration guide](https://nuxtseo.com/docs/nuxt-seo/guides/using-the-modules)
- [Nuxt Sitemap](https://nuxtseo.com/docs/sitemap/getting-started/introduction)
- [Nuxt Robots](https://nuxtseo.com/docs/robots/getting-started/introduction)
- [Nuxt AI Ready](https://nuxtseo.com/docs/ai-ready/getting-started/introduction)

### Google Search Central

- [SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- [Search Essentials](https://developers.google.com/search/docs/essentials)
- [JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)
- [Robots.txt introduction](https://developers.google.com/search/docs/crawling-indexing/robots/intro)
- [Robots meta tag and X-Robots-Tag](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag)
- [Canonicalization](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)
- [Sitemap overview](https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview)
- [Build and submit a sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- [Organization structured data](https://developers.google.com/search/docs/appearance/structured-data/organization)
- [Structured data policies](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)
- [Image SEO](https://developers.google.com/search/docs/appearance/google-images)
- [AI features and your website](https://developers.google.com/search/docs/appearance/ai-features)
- [Generative AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- [Core Web Vitals](https://developers.google.com/search/docs/appearance/core-web-vitals)
- [Page experience](https://developers.google.com/search/docs/appearance/page-experience)
- [Google Search Console](https://search.google.com/search-console)
- [PageSpeed Insights](https://pagespeed.web.dev/)

### Other validation tools

- [Schema.org](https://schema.org/)
- [Schema Markup Validator](https://validator.schema.org/)
- [Google Rich Results Test](https://search.google.com/test/rich-results)
- [Bing Webmaster Tools](https://www.bing.com/webmasters/)
- [Open Graph protocol](https://ogp.me/)

---

## 11. Change log

- **2026-12-02:** Initial repository audit and comprehensive Nuxt SEO roadmap. Audited current Nuxt metadata, prerender routes, static robots file, Afterimage noindex behavior, package engines and CI runtime. Distinguished Nuxt core functionality from optional Nuxt SEO modules and Google Search requirements.
- **2026-12-02:** Added a cross-link to [Multilingual & International SEO Roadmap](./MULTILINGUAL_SEO_ROADMAP.md), which defines the separate English / Bahasa Indonesia URL, hreflang, and locale sitemap implementation.\n- **2026-12-02:** Added a cross-link to [Human / Agent Experience Roadmap](./HUMAN_AGENT_EXPERIENCE_ROADMAP.md), which defines the public Agent route and its initial noindex,follow policy.
