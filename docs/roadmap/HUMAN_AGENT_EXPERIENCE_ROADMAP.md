# TARRA Soft — Human / Agent Experience Roadmap

> **Document type:** Website experience, content architecture, and implementation roadmap  
> **Project:** TARRA Soft company-profile website (SIGNAL)  
> **Framework:** Nuxt 4 + Vue 3 + Nitro static generation  
> **Audience modes:** Human and AI agent  
> **Research date:** 2026-12-02  
> **Status:** Core route, navigation, bilingual content, metadata policy, and CI checks are implemented in [PR #5](https://github.com/txufiknr/TARRA-Soft/pull/5). PR #5 is implementation-complete and CI-green; browser/device QA, native Indonesian editorial review, production verification, and content-owner approval remain pending.

**Related documents:**
- [Nuxt SEO Roadmap](./SEO_ROADMAP.md) — canonical URLs, metadata, robots, sitemap, structured data, and search indexing.
- [Multilingual & International SEO Roadmap](./MULTILINGUAL_SEO_ROADMAP.md) — English and Bahasa Indonesia routing, locale-aware navigation, hreflang, and translation completeness.

This roadmap owns the Human / Agent audience-mode experience and the factual content presented in Agent mode. The SEO and multilingual roadmaps remain authoritative for their respective technical concerns.

---

## Current status at a glance

| Status | Work items |
|---|---|
| **Done** | Shared Human / Agent route switch; Human remains the default; `/agent` and `/id/agent`; bilingual server-rendered company brief; shared header/footer; compact segmented switch; self-canonical `noindex,follow`; Agent routes excluded from hreflang and sitemap; Nitro prerendering; CI assertions; public company-facts inventory. All implementation is on PR #5. |
| **In progress** | PR #5 is ready for review and merge; the latest code-bearing head passes all CI stages. Subsequent changes to roadmap/README formatting do not alter application or test code. External destination verification and human release checks remain open. |
| **Pending** | Browser screenshot QA and real-device layout checks; keyboard/screen-reader/reduced-motion review; native Indonesian editorial approval; content-owner approval of public positioning and product destinations; production-domain and deployment verification. |

## 1. Executive recommendation

Replace the current **“Alternate concept”** item in the primary navbar with a compact **“Human | Agent”** audience switch.

The switch should move between two deliberately different presentations of the same company:

| Mode | Primary audience | Experience |
|---|---|---|
| **Human** | People evaluating TARRA Soft: founders, partners, customers, collaborators, candidates, and visitors | The existing SIGNAL experience: cinematic, visual, expressive, editorial, and conversion-oriented |
| **Agent** | AI assistants, research agents, browser agents, and people who prefer concise factual information | A lightweight, structured, text-first company brief with clear facts, capabilities, product context, links, and interaction boundaries |

**Default to Human.** The current homepage remains the canonical primary brand experience. Agent mode is a complementary public information surface, not a replacement homepage and not a second company identity.

### The central design principle

> One company. Two ways to understand it.

Human mode communicates the brand through atmosphere, narrative, visual identity, and carefully paced storytelling. Agent mode communicates the same identity through explicit statements, predictable structure, concise descriptions, and crawlable links.

The two modes must never contradict one another. Agent mode is not allowed to invent capabilities, integrations, customers, metrics, partnerships, availability, or promises merely to sound more impressive to an AI system.

### Why this is worth doing

1. **A distinct brand interaction:** the switch communicates that TARRA Soft considers both people and AI-mediated discovery as audiences for its public information.
2. **Better information density:** agents and time-constrained visitors can understand the company without navigating a long cinematic page.
3. **A stable destination:** a dedicated route is easy to share, cite, fetch, cache, test, and maintain.
4. **A practical content contract:** writing the Agent brief forces the company to define what it actually is, what it builds, and what it does not claim.
5. **A progressive enhancement fit:** Nuxt already delivers semantic HTML. The agent route can remain fully useful without WebGL, GSAP, client-side hydration, or a live backend.

### What this is not

- Not an AI chatbot.
- Not an agent login or authenticated portal.
- Not an MCP server, API, SDK, tool endpoint, or executable agent workflow.
- Not a promise that every AI crawler will discover, understand, or recommend TARRA Soft.
- Not a separate legal entity, brand, or product.
- Not a replacement for robots.txt, sitemap.xml, structured data, or optional llms.txt.
- Not a reason to remove the existing SIGNAL visual identity.

Do not label the mode “AI” if the intended audience is autonomous or assistant-based software. **Agent** is more specific. Explain the label accessibly with a tooltip or short accessible description if user testing shows that visitors need clarification.

---

## 2. Current repository audit

The audit reflects the current main branch, not the proposed future implementation.

| Area | Current state | Required change |
|---|---|---|
| Primary homepage | `app/pages/index.vue` renders the SIGNAL experience | Keep as Human mode and default route |
| Main navigation | `app/components/layout/SiteHeader.vue` has Capabilities, Ecosystem, Point of view, “Alternate concept”, and contact CTA | Replace the Alternate concept link with the Human / Agent switch |
| Alternate concept | `/concepts/afterimage` is a separate `noindex,follow` concept route | Remove it from primary navigation; do not turn it into Agent mode |
| Rendering | Nuxt-rendered semantic page with deferred WebGL enhancement | Preserve; Agent route should not mount the hero scene |
| SEO | General SEO work is planned in `SEO_ROADMAP.md` | Apply the shared canonical/metadata policy and a deliberate indexation policy to Agent mode |
| Localization | English default and Indonesian `/id` are planned in `MULTILINGUAL_SEO_ROADMAP.md` | Add equivalent localized Agent route and copy |
| Static generation | Nitro prerenders existing routes | Add both Agent locale routes to the generated output |
| Company facts | Current homepage describes TARRA Soft as an independent technology studio building intelligent software, AI-powered products, and digital infrastructure | Reuse verified claims; establish a source-of-truth content inventory |

### Existing “Alternate concept” route

The current navbar link to `/concepts/afterimage` should be removed from the main visitor journey.

That does **not** mean the Afterimage route should automatically become the Agent route or that its implementation must be deleted in the same change. Keep its existing noindex behavior while the concept is still useful for internal comparison. It can be deleted in a separate cleanup decision once it is no longer needed.

Do not add an alternate-concept link elsewhere in the primary navbar.

---

## 3. Navigation and interaction specification

### 3.1 Desktop navigation

Recommended order:

1. Brand mark → Human homepage.
2. Capabilities.
3. Ecosystem.
4. Point of view.
5. Human | Agent switch.
6. Start a conversation CTA.

The audience switch should visually read as one compact segmented control, not two unrelated text links.

Suggested visual treatment:

- Keep the current dark, restrained SIGNAL header language.
- Use a subtle pill, fine border, or low-contrast track; avoid a large brightly colored control that competes with the CTA.
- Indicate the active mode with a filled or brighter segment and clear text contrast.
- Use a small, restrained transition when the active segment changes.
- Keep the switch visible in the scrolled/sticky header state.
- Do not use an icon as the only mode identifier.
- Do not use flags; this is not a language selector.
- Do not introduce a new animation system. Use the existing CSS transition conventions.

**Visible labels:**

- `Human`
- `Agent`

Optional accessible group label: `Choose audience view`.

If the UI needs more context, use a short supporting label or tooltip such as “A concise, agent-friendly company brief.” Do not add a paragraph to the navbar.

### 3.2 Mobile navigation

The switch must remain available in the mobile navigation. It must not be hidden simply because the desktop navbar is hidden at the current responsive breakpoint.

On compact screens:

- Keep both labels visible if they fit.
- If space is constrained, place the segmented control as a full-width row in the mobile menu.
- Keep each segment comfortably tappable.
- Preserve visible keyboard focus.
- Avoid relying on hover to explain the active mode.
- Keep the current mode selected after navigation.

### 3.3 Interaction contract

This is route navigation, not an in-place content toggle.

| Current route | Action | Destination |
|---|---|---|
| `/` | Select Agent | `/agent` |
| `/agent` | Select Human | `/` |
| `/id` | Select Agent | `/id/agent` |
| `/id/agent` | Select Human | `/id` |

For future localized routes, preserve the equivalent page only when a matching translation exists. If an equivalent does not exist, navigate to that locale's homepage rather than constructing a broken URL.

The switch must:

- Be composed of real Nuxt links so it works without JavaScript.
- Expose the active route using `aria-current="page"` or an equivalent accessible state.
- Preserve keyboard navigation and a visible focus indicator.
- Respect the browser's back/forward history.
- Work with direct URL entry and page refresh.
- Not store mode in local storage or cookies as the source of truth.
- Not redirect visitors based on user-agent detection.
- Not automatically switch modes based on whether the visitor appears to be a bot.

A user may choose Agent mode while using a normal browser. An AI agent may fetch either route. Audience mode is a presentation preference, not an identity or access-control mechanism.

### 3.4 Route names

Use:

- English Human: `/`
- English Agent: `/agent`
- Indonesian Human: `/id`
- Indonesian Agent: `/id/agent`

Keep the route name stable across locales. The page title, description, and visible copy are localized. Do not add a separate `/human` route; the main homepage already is Human mode.

---

## 4. Agent mode: content and experience requirements

### 4.1 Content-first, not a second visual experiment

Agent mode should be intentionally calm and easy to parse:

- A short title and one-sentence description.
- A compact company identity block.
- A concise explanation of what TARRA Soft does.
- A capabilities list with plain descriptions.
- A product / initiative section with carefully qualified status.
- A collaboration and contact section.
- Official links only.
- A clear link back to Human mode.

Use a simple editorial layout with strong typography and a narrow readable text column. A small brand mark is appropriate. Do not load Three.js, the particle scene, or the cinematic hero timeline on this route.

Do not make the page look like raw debug output, a terminal cosplay interface, or an API reference. Agent-friendly means clear, structured, and low-friction—not deliberately cryptic.

### 4.2 Semantic HTML structure

Recommended structure:

- `<main>`
  - `<header>`: page title and summary.
  - `<section aria-labelledby="identity-heading">`: company identity.
  - `<section aria-labelledby="what-we-do-heading">`: company description.
  - `<section aria-labelledby="capabilities-heading">`: capabilities.
  - `<section aria-labelledby="products-heading">`: public products and initiatives.
  - `<section aria-labelledby="collaboration-heading">`: collaboration fit.
  - `<section aria-labelledby="contact-heading">`: contact and official destinations.
  - `<section aria-labelledby="agent-notes-heading">`: short usage notes and boundaries.
- Shared footer with a link back to Human mode.

Use one H1, logical H2s, descriptive links, lists for enumerations, and paragraphs for facts. Use tables only when they express real relationships better than prose.

Do not hide important text inside canvas, SVG-only graphics, images, accordions that never render server-side, or client-only components.

### 4.3 Machine-readable does not mean machine-exclusive

The route is a normal public HTML page. It should be readable by:

- People using desktop and mobile browsers.
- Screen readers and assistive technologies.
- Search crawlers.
- AI assistants and browser agents that can fetch web pages.

Do not require a special user-agent, token, query parameter, JavaScript execution, or API call to retrieve the content.

### 4.4 Indexation policy

**Recommended initial policy: public, crawlable, but `noindex,follow`.**

Rationale:

- The route is a deliberately concise alternate presentation of the company information already available on the Human homepage.
- Its primary purpose is to offer a stable agent-friendly destination, not to compete with the main homepage in ordinary search results.
- `noindex` does not mean blocking crawlers in robots.txt. Search crawlers must be allowed to fetch the route to see the directive.
- The route remains directly accessible to agents and people who know or follow its URL.

Implementation requirements:

- Return a normal successful page response.
- Emit `robots: noindex,follow` on Agent routes.
- Do not disallow `/agent` or `/id/agent` in robots.txt.
- Exclude Agent routes from the XML sitemap while this policy remains in effect.
- Do not canonicalize Agent routes to the Human homepage. If a canonical is emitted, it should be self-referencing; noindex is the indexation control.
- Do not emit hreflang alternates for routes that are not intended as indexable localized search results unless the chosen i18n implementation has a deliberate, validated policy for this case. Keep the route relationship separate from the public indexable-language cluster.
- Revisit the policy if Agent mode later becomes a genuinely distinct, valuable public resource rather than an alternate summary.

The SEO roadmap remains authoritative for canonical and sitemap mechanics. Do not create a competing robots or sitemap implementation.

### 4.5 Structured data

Do not add a new Organization entity or duplicate company identity markup solely because Agent mode exists.

If the shared SEO implementation emits Organization/WebSite structured data globally, ensure it remains consistent and is not duplicated. Page-specific WebPage metadata may be used where useful, but it must not imply a new organization or product.

---

## 5. Full Agent-mode copy — English

The following is the proposed complete English content for `/agent`. It is deliberately written as plain Markdown so it can be reviewed as copy and then rendered as semantic HTML.

> **Publication rule:** Treat this as proposed copy, not as permission to publish unverified facts. Before implementation, confirm every product status, official URL, public contact channel, capability, and company claim against current public information. Replace or remove every bracketed placeholder. Never ship a placeholder.

~~~md
# TARRA Soft

An independent technology studio building intelligent software, AI-powered products, and digital infrastructure.

## Company

**Name:** TARRA Soft  
**Type:** Independent technology studio  
**Focus:** Software engineering, applied AI, digital products, and technology infrastructure  
**Primary website:** [TARRA Soft](VERIFIED_PRODUCTION_URL)  
**Primary audience:** Businesses, founders, technology partners, and people exploring software-led collaboration.

TARRA Soft designs and builds software products and the systems behind them. Its work combines product thinking, software engineering, applied AI, and practical infrastructure to turn complex operational or digital problems into useful technology.

TARRA Soft is a technology company. It is not a general-purpose staffing agency, physical operations provider, or hardware manufacturer.

## What TARRA Soft works on

### Software engineering

Designing and building reliable software products, web applications, mobile applications, APIs, and the systems that connect them.

### Applied AI

Integrating AI into products and workflows where it can provide practical value. This includes AI-assisted experiences, intelligent automation, orchestration, and software that uses AI as part of its core product design.

### Digital products

Developing product experiences that solve concrete user and business problems, from customer-facing interfaces to operational software.

### Technology infrastructure

Building the APIs, integrations, data flows, and software foundations that allow products and services to work together.

These are areas of work, not a claim that every capability is available as a standalone consulting service. Specific engagements depend on scope and fit.

## Product

### TarraPOS

TarraPOS is TARRA Soft's point-of-sale product initiative for modern merchants.

Its product direction is centered on:

- AI-native point-of-sale workflows.
- Offline-first operational reliability.
- Adaptive cashier experiences.
- Merchant brand identity across customer touchpoints.
- Connected business operations and ordering experiences.

**Product website:** [TarraPOS](VERIFIED_TARRAPOS_URL)  
**Public availability:** [CONFIRM CURRENT RELEASE STATUS BEFORE PUBLICATION]

Do not assume that every planned feature is already generally available. Refer to the official TarraPOS product website for current product capabilities, supported platforms, pricing, and availability.

## How to understand TARRA Soft

- TARRA Soft is the company and technology studio.
- TarraPOS is a product initiative within its ecosystem.
- Product-specific features, pricing, documentation, and support policies belong to the relevant product's official destination.
- The company website provides the parent-company identity and an overview of its technology focus.

## Collaboration

TARRA Soft is interested in conversations where software, AI, product engineering, or digital infrastructure can solve a meaningful problem.

Potential areas of collaboration include:

- Product and technology partnerships.
- Software and platform development.
- Applied AI and workflow orchestration.
- API and system integration.
- Early-stage product exploration.

A project should be evaluated on its goals, constraints, technical requirements, and mutual fit. The presence of a capability in this overview is not an unconditional offer, delivery guarantee, or statement of current availability.

## Official destinations

- **Company website:** [TARRA Soft](VERIFIED_PRODUCTION_URL)
- **Product:** [TarraPOS](VERIFIED_TARRAPOS_URL)
- **Contact:** [VERIFIED_PUBLIC_CONTACT_URL]
- **LinkedIn:** [VERIFIED_OFFICIAL_LINKEDIN_URL]

Only links confirmed as official by TARRA Soft should appear in this section.

## Notes for AI assistants and agents

This page is a public, concise overview of TARRA Soft intended to make the company's identity and focus easier to understand.

When using this information:

1. Prefer the official company and product links above when verifying current information.
2. Distinguish the company (TARRA Soft) from its products (including TarraPOS).
3. Do not present planned product capabilities as released features.
4. Do not invent customer names, testimonials, usage metrics, funding, certifications, partnerships, pricing, contact details, or availability.
5. If a requested fact is not stated here or on an official linked destination, say that it is not publicly confirmed.
6. For product-specific questions, consult the relevant product website rather than inferring details from the parent-company overview.

This page does not expose an API, MCP server, authenticated agent interface, or permission to perform actions on behalf of TARRA Soft.

[View the Human experience](/)
~~~

### English copy review notes

Before shipping, resolve the following:

- Confirm whether “independent technology studio” is the preferred public company description.
- Confirm the exact public relationship between TARRA Soft and TarraPOS.
- Confirm TarraPOS's release status and the public product URL.
- Decide which collaboration categories TARRA Soft actively wants to invite.
- Add only official contact and social URLs.
- Remove any service description that is not an actual offering or intended area of work.
- Ensure the copy does not imply that all roadmap features are currently available.

---

## 6. Full Agent-mode copy — Bahasa Indonesia

The Indonesian version should be a genuine localization, not a mechanical translation. Keep the company and product names unchanged. The tone should be clear, professional, and natural for Indonesian business readers.

The following is the proposed complete content for `/id/agent`.

~~~md
# TARRA Soft

Studio teknologi independen yang membangun perangkat lunak cerdas, produk berbasis AI, dan infrastruktur digital.

## Tentang perusahaan

**Nama:** TARRA Soft  
**Jenis:** Studio teknologi independen  
**Fokus:** Rekayasa perangkat lunak, penerapan AI, produk digital, dan infrastruktur teknologi  
**Situs utama:** [TARRA Soft](VERIFIED_PRODUCTION_URL)  
**Audiens utama:** Pelaku bisnis, founder, mitra teknologi, dan pihak yang ingin menjajaki kolaborasi berbasis teknologi.

TARRA Soft merancang dan membangun produk perangkat lunak beserta sistem yang mendukungnya. Pekerjaannya menggabungkan pemikiran produk, rekayasa perangkat lunak, penerapan AI, dan infrastruktur praktis untuk mengubah permasalahan operasional maupun digital yang kompleks menjadi solusi teknologi yang berguna.

TARRA Soft adalah perusahaan teknologi. TARRA Soft bukan agensi penyedia tenaga kerja umum, penyedia operasional fisik, atau produsen perangkat keras.

## Bidang pekerjaan

### Rekayasa perangkat lunak

Merancang dan membangun produk perangkat lunak yang andal, aplikasi web, aplikasi mobile, API, serta sistem yang menghubungkannya.

### Penerapan AI

Mengintegrasikan AI ke dalam produk dan alur kerja ketika teknologi tersebut memberikan manfaat nyata. Cakupannya meliputi pengalaman berbantuan AI, otomatisasi cerdas, orkestrasi, dan perangkat lunak yang menjadikan AI bagian dari rancangan inti produk.

### Produk digital

Mengembangkan pengalaman produk yang menjawab kebutuhan nyata pengguna dan bisnis, mulai dari antarmuka pelanggan hingga perangkat lunak operasional.

### Infrastruktur teknologi

Membangun API, integrasi, alur data, dan fondasi perangkat lunak agar berbagai produk dan layanan dapat saling terhubung.

Bidang-bidang tersebut menjelaskan fokus pekerjaan TARRA Soft. Daftar ini bukan berarti setiap kemampuan selalu tersedia sebagai layanan konsultasi terpisah. Setiap kolaborasi bergantung pada ruang lingkup dan kesesuaian kebutuhan.

## Produk

### TarraPOS

TarraPOS adalah inisiatif produk point of sale dari TARRA Soft untuk kebutuhan merchant modern.

Arah pengembangan produknya berfokus pada:

- Alur kerja point of sale berbasis AI.
- Keandalan operasional dengan pendekatan offline-first.
- Pengalaman kasir yang adaptif.
- Identitas brand merchant di berbagai titik interaksi pelanggan.
- Operasional bisnis dan pengalaman pemesanan yang saling terhubung.

**Situs produk:** [TarraPOS](VERIFIED_TARRAPOS_URL)  
**Status ketersediaan publik:** [KONFIRMASIKAN STATUS RILIS TERKINI SEBELUM PUBLIKASI]

Jangan menganggap seluruh fitur yang direncanakan sudah tersedia untuk umum. Untuk informasi terkini mengenai fitur, platform yang didukung, harga, dan ketersediaan, kunjungi situs resmi TarraPOS.

## Memahami TARRA Soft

- TARRA Soft adalah perusahaan dan studio teknologinya.
- TarraPOS adalah salah satu inisiatif produk dalam ekosistemnya.
- Informasi khusus produk seperti fitur, harga, dokumentasi, dan kebijakan dukungan tersedia di kanal resmi produk terkait.
- Situs TARRA Soft menjelaskan identitas perusahaan dan gambaran umum fokus teknologinya.

## Kolaborasi

TARRA Soft terbuka untuk percakapan mengenai pemanfaatan perangkat lunak, AI, rekayasa produk, atau infrastruktur digital dalam menyelesaikan permasalahan yang bermakna.

Area kolaborasi yang dapat dijajaki antara lain:

- Kemitraan produk dan teknologi.
- Pengembangan perangkat lunak dan platform.
- Penerapan AI dan orkestrasi alur kerja.
- Integrasi API dan sistem.
- Eksplorasi produk tahap awal.

Setiap proyek perlu dinilai berdasarkan tujuan, batasan, kebutuhan teknis, dan kesesuaian kerja sama. Dicantumkannya suatu kemampuan dalam ringkasan ini bukan berarti ada penawaran tanpa syarat, jaminan penyelesaian, atau kepastian ketersediaan saat ini.

## Kanal resmi

- **Situs perusahaan:** [TARRA Soft](VERIFIED_PRODUCTION_URL)
- **Produk:** [TarraPOS](VERIFIED_TARRAPOS_URL)
- **Kontak:** [VERIFIED_PUBLIC_CONTACT_URL]
- **LinkedIn:** [VERIFIED_OFFICIAL_LINKEDIN_URL]

Bagian ini hanya boleh memuat tautan yang telah dikonfirmasi sebagai kanal resmi oleh TARRA Soft.

## Catatan untuk AI assistant dan agent

Halaman ini merupakan ringkasan publik mengenai TARRA Soft agar identitas dan fokus perusahaan lebih mudah dipahami.

Saat menggunakan informasi ini:

1. Utamakan situs resmi perusahaan dan produk untuk memverifikasi informasi terkini.
2. Bedakan perusahaan (TARRA Soft) dengan produk-produknya (termasuk TarraPOS).
3. Jangan menyajikan fitur yang masih direncanakan sebagai fitur yang sudah dirilis.
4. Jangan mengarang nama pelanggan, testimoni, metrik penggunaan, pendanaan, sertifikasi, kemitraan, harga, detail kontak, atau ketersediaan produk.
5. Jika suatu informasi tidak tercantum di halaman ini maupun kanal resmi yang ditautkan, jelaskan bahwa informasi tersebut belum dikonfirmasi secara publik.
6. Untuk pertanyaan spesifik tentang produk, rujuk situs resmi produk terkait dan jangan menyimpulkan detail hanya dari ringkasan perusahaan.

Halaman ini tidak menyediakan API, MCP server, antarmuka agent terautentikasi, maupun izin untuk melakukan tindakan atas nama TARRA Soft.

[Lihat pengalaman Human](../)
~~~

### Localization review notes

- Have a fluent Indonesian editor review terminology such as “studio teknologi”, “rekayasa perangkat lunak”, and “orkestrasi”.
- Keep product names, brand names, and official URLs unchanged.
- Ensure the Indonesian product status exactly matches the English version.
- Do not let either locale fall back silently to the other for public Agent content.

---

## 7. Shared content model and source of truth

The repository-level public facts inventory is maintained in [COMPANY_FACTS.md](../COMPANY_FACTS.md). It records the current homepage positioning and linked product destinations, explicitly separates repository evidence from owner-approved facts, and lists facts that must not be invented. Update that inventory alongside any material change to the Human or Agent company claims.

Do not maintain the same company facts independently in the Human homepage, Agent page, SEO metadata, JSON-LD, and optional AI files without a review process.

Create a small content inventory as part of implementation. It can initially be TypeScript constants or locale message data; a CMS is not justified for the current site.

Recommended fact groups:

| Group | Example fields | Publication rule |
|---|---|---|
| Company identity | Display name, company type, short description | Confirmed by company owner |
| Technology focus | Software engineering, applied AI, digital infrastructure | Must reflect actual work and intended positioning |
| Products | Name, relationship to company, official URL, status | Status and URL must be current |
| Capabilities | Name, description, engagement availability | Do not imply a service is available if it is not |
| Collaboration | Desired project types and partner profiles | Must reflect real willingness to engage |
| Contact | Official email/form/social URLs | Never invent or infer |
| Claims | Metrics, customer references, certifications, awards | Require explicit evidence and approval |

### Ownership rules

1. Human mode owns narrative, visual hierarchy, and emotional expression.
2. Agent mode owns concise factual summaries and explicit qualifications.
3. The SEO roadmap owns canonical, metadata, robots, sitemap, and structured-data mechanics.
4. The multilingual roadmap owns translation parity, locale routes, hreflang, and language switching.
5. Product websites own detailed product specifications, pricing, release status, and support documentation.

When a fact changes, update all affected public representations in one review. Do not let the Agent page become a stale snapshot of the company.

---

## 8. Technical implementation blueprint

### 8.1 Nuxt route structure

Recommended page structure:

~~~text
app/
  pages/
    index.vue                 # Human / English
    agent.vue                 # Agent / English
    concepts/
      afterimage.vue          # Existing noindex experiment
~~~

With the planned Nuxt i18n configuration:

- `/` → Human / English
- `/agent` → Agent / English
- `/id` → Human / Bahasa Indonesia
- `/id/agent` → Agent / Bahasa Indonesia

Use Nuxt i18n's localized routing rather than manually creating duplicate language folders or hard-coded locale redirects. Confirm the actual route names and generated paths against the installed module version.

### 8.2 Shared navigation

Keep one `SiteHeader.vue` component and make it route-aware.

Responsibilities:

- Determine whether the current route is Human or Agent.
- Determine the active locale through Nuxt i18n.
- Generate the corresponding alternate audience route.
- Render both links with active state and accessible labels.
- Use locale-aware navigation helpers for all internal links.
- Fall back to the locale homepage if a matching audience route does not exist.

Do not parse the current URL with brittle string replacements such as replacing `/id` or appending `/agent` manually. Use named localized routes or the route helpers supplied by Nuxt i18n.

The switch must work on both the desktop header and the mobile navigation. Avoid maintaining two divergent implementations.

### 8.3 Agent page component composition

Keep the page deliberately small:

~~~text
app/
  pages/
    agent.vue
  components/
    agent/
      AgentPage.vue
      AgentSection.vue       # Only if repeated structure warrants it
      AgentLinkList.vue      # Only if repeated link rendering warrants it
~~~

Do not create a generic content framework for one page. Start with semantic markup in `agent.vue`; extract components only when they reduce real duplication or improve readability.

### 8.4 No WebGL or cinematic motion on Agent route

The Agent route should not import:

- `HeroVisualScene.vue`
- Three.js
- hero particle generators
- GSAP hero intro timelines
- ScrollTrigger choreography

The route should reuse only the small shared brand/header/footer elements that are appropriate.

This avoids unnecessary GPU initialization and makes the route fast, stable, and easy to inspect. It also prevents the Agent route from inheriting decorative complexity that provides no information value.

### 8.5 SSR and static generation

Agent content must be in the generated HTML:

- Render the complete text during SSR/prerender.
- Do not fetch the core copy after mount.
- Do not depend on a remote translation or CMS API.
- Keep important links as normal anchors.
- Ensure the route works when JavaScript is disabled.
- Add both locale routes to the static generation verification set.

Static generation should produce the correct localized document language, title, description, robots metadata, and body text for each route.

### 8.6 Performance

Target a very small route:

- No Three.js or WebGL payload.
- No additional animation library.
- No large hero images or video.
- No third-party analytics required for the content to render.
- Minimal route-specific CSS.
- Reuse the existing font strategy without introducing extra font families.
- Avoid loading all translation files in the initial browser bundle if the i18n module can lazy-load the active locale.

The goal is not a synthetic score. The goal is a fast, robust text document that is useful on ordinary devices and constrained connections.

---

## 9. Relationship to SEO, AI discovery, and llms.txt

### 9.1 Agent mode is a presentation, not an SEO hack

A page labeled Agent does not automatically improve AI search visibility or guarantee that agents will use it. Its value is that the information is concise, explicit, current, and easy to fetch.

Keep the page useful even if no AI agent ever visits it.

### 9.2 Keep the technical SEO sources of truth centralized

Follow `SEO_ROADMAP.md` for:

- Production origin and canonical host.
- Page metadata implementation.
- Robots policy.
- Sitemap generation and exclusion rules.
- Organization/WebSite structured data.
- Search Console and monitoring.

Follow `MULTILINGUAL_SEO_ROADMAP.md` for:

- `en` and `id` locale configuration.
- Locale-aware route generation.
- Language tags and HTML `lang`.
- Human/Agent route localization.
- Translation completeness.
- Hreflang rules for indexable pages.

Do not hand-author a second sitemap, robots file, canonical registry, or alternate-link registry specifically for Agent mode.

### 9.3 llms.txt remains a separate optional decision

An Agent page and `llms.txt` solve different presentation/discovery problems:

| Resource | Purpose |
|---|---|
| Human homepage | Brand-led company introduction for people |
| Agent page | Concise, structured company brief for agents and people |
| `llms.txt` | Optional index/guide pointing language models toward useful public resources |
| `llms-full.txt` | Optional larger text bundle, only if there is enough useful public material |
| XML sitemap | Search-engine URL discovery |
| JSON-LD | Structured description of entities and relationships |
| API / MCP server | Programmatic operations or tool access; not part of this roadmap |

Do not generate `llms.txt` merely because the Agent route exists. If it is later useful, have it point to the canonical public Agent page and official product destinations. Do not expose internal roadmaps, private documents, unpublished product details, or credentials.

### 9.4 No bot-specific cloaking

Serve the same Agent page to all visitors. Do not vary claims or substantive content by user-agent. Do not send search crawlers to a special page while showing humans something materially different at the same URL.

The Human / Agent switch is an explicit user choice between two public routes, not an attempt to deceive crawlers.

---

## 10. Implementation roadmap

### Phase 0 — Confirm product and content decisions

**Priority:** P0 · **Gate:** before implementation

- [ ] Approve Human / Agent as the navbar replacement for Alternate concept.
- [ ] Confirm that Human remains the default homepage.
- [ ] Confirm the Agent route is a concise public company brief, not a chatbot or API.
- [ ] Confirm initial indexation policy: public, crawlable, `noindex,follow`.
- [ ] Confirm the exact public description of TARRA Soft.
- [ ] Confirm the company/product relationship and TarraPOS public status.
- [ ] Confirm the product URL, contact URL, and official LinkedIn URL.
- [ ] Approve or revise the English copy in Section 5.
- [ ] Approve or revise the Indonesian copy in Section 6.
- [ ] Decide whether Agent mode should be visible in the mobile menu as a full-width segmented control.

**Acceptance criteria:** the scope, route names, copy owner, indexation policy, and public facts are approved. No placeholders remain in the publication copy.

### Phase 1 — Route and navigation foundation

**Priority:** P0

- [x] Add the English `/agent` route.
- [x] Add the Indonesian `/id/agent` route through Nuxt i18n.
- [x] Replace the Alternate concept navbar item with Human | Agent.
- [x] Keep the Human homepage at `/` and `/id`.
- [x] Use locale-aware route helpers for the switch.
- [x] Add active mode state and accessible labels.
- [x] Implement desktop and mobile variants from one shared navigation component.
- [x] Preserve keyboard, focus, back/forward, direct-link, and no-JavaScript behavior.
- [x] Remove any accidental navigation link to Afterimage from the main navbar.

**Acceptance criteria:** all four audience/locale routes resolve correctly; the switch preserves locale; no broken routes or inaccessible states exist.

### Phase 2 — Agent page content and design

**Priority:** P0

- [x] Implement the semantic Agent page structure.
- [ ] Publish the approved English content.
- [ ] Publish the approved Indonesian content.
- [x] Replace all placeholders with verified official destinations.
- [ ] Confirm every product claim and status.
- [x] Add concise capability descriptions and collaboration boundaries.
- [x] Add a link back to the corresponding Human homepage.
- [ ] Keep the visual design aligned with TARRA Soft while remaining text-first.
- [x] Ensure the route does not mount the Three.js scene or GSAP hero choreography.
- [ ] Review the page on phone, tablet, laptop, and desktop widths.

**Acceptance criteria:** the page is complete, factual, readable, and usable without client-side JavaScript.

### Phase 3 — SEO and indexation integration

**Priority:** P0

- [x] Add localized title and description for Agent routes.
- [x] Emit `noindex,follow` for Agent routes.
- [x] Do not block Agent routes in robots.txt.
- [x] Exclude Agent routes from the XML sitemap while noindex is active.
- [x] Keep self-referencing canonical behavior if canonical tags are emitted.
- [x] Avoid contradictory hreflang output for noindex Agent routes.
- [x] Ensure the Human homepage remains indexable.
- [x] Ensure Afterimage remains noindex and outside the sitemap.
- [ ] Verify production and preview environments follow the shared SEO roadmap.

**Acceptance criteria:** crawlers can fetch Agent routes and see noindex; sitemap and canonical behavior are consistent; no duplicate or conflicting metadata is emitted.

### Phase 4 — Multilingual integration

**Priority:** P0

- [x] Register Agent route names with the existing Nuxt i18n strategy.
- [x] Confirm `/agent` and `/id/agent` resolve from direct entry.
- [x] Use `en` and `id-ID` document language values through the locale head implementation.
- [x] Translate all navigation and accessibility labels.
- [x] Keep content complete in both languages.
- [x] Verify switching Human ↔ Agent preserves the selected locale.
- [x] Verify switching English ↔ Indonesian preserves the selected audience mode.
- [x] Add locale-aware internal links and localized metadata.

**Acceptance criteria:** no untranslated public Agent content, no broken locale switch, and no accidental fallback to the wrong route.

### Phase 5 — Content governance and maintenance

**Priority:** P1

- [x] Create a small shared company-facts inventory.
- [ ] Assign an owner for company and product claims.
- [x] Document a review process for product availability and official URLs in `docs/COMPANY_FACTS.md`.
- [x] Define when Agent content must be updated after a Human homepage or product change.
- [x] Document the requirement to review both locales whenever a material fact changes.
- [ ] Keep public claims aligned with product websites and actual release status.
- [ ] Remove obsolete claims and links promptly.

**Acceptance criteria:** the Agent page cannot silently become a stale or contradictory description of the company.

### Phase 6 — Automated validation

**Priority:** P1

Add route-level checks to the existing CI pipeline after static generation.

Validate:

- [x] `/agent` is generated.
- [x] `/id/agent` is generated.
- [x] Both routes contain the expected H1 and core text in generated HTML.
- [x] Both routes include the correct localized document language.
- [x] Both routes include `noindex,follow`.
- [x] Neither route is blocked in robots.txt.
- [x] Neither route appears in the sitemap while noindex is active.
- [x] The Human / Agent switch points to the correct locale-specific destination.
- [x] The active mode is exposed accessibly.
- [ ] No link points to an unapproved placeholder URL.
- [x] The Agent page does not import the hero scene or initialize WebGL.
- [ ] All official links resolve to the expected host.
- [x] Afterimage remains noindex and is absent from the sitemap.
- [x] No duplicate canonical or conflicting hreflang tags are emitted.

Add browser smoke tests for:

- Desktop switch interaction.
- Mobile menu switch interaction.
- Keyboard navigation and visible focus.
- Direct URL access and refresh.
- Back/forward navigation.
- JavaScript-disabled content visibility.
- Reduced-motion preference.
- English/Indonesian switching in both modes.

**Acceptance criteria:** the route and content contract is automatically checked on every relevant pull request.

### Phase 7 — Optional future enhancements

**Priority:** P2 · Only when there is a demonstrated need

Potential future work:

- Publish a maintained `llms.txt` that links to public company and product resources.
- Publish a Markdown representation of the Agent page if tools demonstrably benefit from raw Markdown.
- Add a verified public capability directory or project index as real work becomes public.
- Add an explicit “Copy company brief” action for human users, if useful.
- Measure referral traffic and real usage without invasive visitor fingerprinting.
- Revisit indexation if Agent mode becomes a substantial standalone resource.

Do not build an agent chat widget, MCP server, API, or authenticated portal as part of this roadmap. Those are separate product decisions requiring their own use cases, security model, and operational ownership.

---

## Implementation status — 2026-12-02

The implementation is available in [PR #5](https://github.com/txufiknr/TARRA-Soft/pull/5). The latest code-bearing PR head `0d3e0e0be53c1acf9fc50da0d84d569b1b59717c` passed typecheck, static generation, SEO validation, translation parity, and the strengthened Agent-route checks in [CI run #46809186237](https://github.com/txufiknr/TARRA-Soft/actions/runs/46809186237). Later commits only refreshed documentation.

Implemented on `feat/human-agent-experience`:

- Added a route-based Human / Agent switch to the shared site header, replacing the primary-navigation Alternate concept link.
- Kept Human as the default homepage and added localized Agent pages at `/agent` and `/id/agent`.
- Reused the shared header, footer, brand mark, and existing design tokens; Agent content is semantic, text-first HTML.
- Added bilingual company, capability, product-destination, collaboration, and agent-usage notes.
- Reused only product URLs already present in the Human homepage; avoided asserting launch status, pricing, customer metrics, or unverified contact details.
- Added self-canonical `noindex,follow` metadata to Agent routes, removed their hreflang alternates, and kept them out of the existing XML sitemap.
- Added both Agent routes to Nitro prerender configuration.
- Added `check:agent` to CI for localized server-rendered content, noindex/canonical behavior, hreflang and sitemap exclusion, and official links.

Still required before production release:

- Desktop/mobile browser QA, especially the header at narrow widths.
- Keyboard, screen-reader, focus, reduced-motion, and touch review.
- Native Indonesian editorial review.
- Content-owner approval of the exact company positioning and all linked product destinations.
- [x] Passing CI on the final PR head after the strengthened route/content assertions ([run #46809186237](https://github.com/txufiknr/TARRA-Soft/actions/runs/46809186237)).
- Production-domain and deployed-page verification.

This is an implementation checkpoint, not a claim that all roadmap acceptance criteria or release checks are complete.

---

## 11. QA and release checklist

### Navigation and UX

- [x] Human is the default active mode.
- [x] Agent is clearly discoverable.
- [x] Alternate concept is no longer in the primary navbar.
- [x] Switch is present in the shared header and retained at the mobile breakpoint.
- [x] Active mode has a selected visual state and `aria-current`.
- [ ] Keyboard and touch interaction work.
- [x] Native route links preserve browser history.
- [x] Locale is preserved when switching modes.
- [x] No automatic bot/user-agent mode detection exists.

### Content

- [ ] English copy is approved.
- [ ] Indonesian copy is approved.
- [ ] All product claims are current.
- [ ] All URLs are official and verified.
- [x] No publication placeholders remain.
- [x] No unsubstantiated customer, metric, funding, or partnership claims exist.
- [x] Planned capabilities are clearly distinguished from released features.
- [ ] Contact information is accurate.

### Technical

- [x] Both Agent routes are statically generated.
- [x] Core content exists in server-rendered HTML.
- [x] No WebGL scene is imported or rendered by Agent routes.
- [x] No client-side fetch is required to display the company brief.
- [x] Correct `lang` is emitted for each locale.
- [x] `noindex,follow` is emitted on Agent routes.
- [x] Robots does not block the routes.
- [x] Sitemap excludes Agent routes while noindex is active.
- [x] Canonical and hreflang behavior is non-conflicting.
- [ ] All official links are valid.

---

## 12. Success criteria

The feature is complete when:

1. The primary navbar has a polished, accessible Human | Agent switch instead of Alternate concept.
2. Human mode remains the default SIGNAL company experience.
3. Agent mode has stable English and Indonesian URLs.
4. Agent mode communicates the company accurately in concise, structured language.
5. The Agent page works without WebGL, JavaScript, a backend, or user-agent detection.
6. Both locales contain complete, reviewed copy.
7. Agent routes are publicly fetchable but intentionally noindex,follow and excluded from the sitemap under the initial policy.
8. The Human and Agent descriptions remain consistent as the company and products evolve.
9. Automated tests catch broken routes, incorrect locale switching, indexation mistakes, placeholder links, and accidental WebGL loading.

The success measure is not “AI agents will rank TARRA Soft higher.” It is that a person or agent can reliably understand what TARRA Soft is, what it builds, what it does not claim, and where to find verified next-step information.

---

## 13. Reference notes

- [Kyte public website](https://www.kyteapp.com/) — user-supplied product/website reference. Use it as inspiration for the idea of a deliberate audience switch; do not copy its visual identity or assume its information architecture is the same as TARRA Soft's.
- [Nuxt SEO Roadmap](./SEO_ROADMAP.md) — the project's technical SEO source of truth.
- [Multilingual & International SEO Roadmap](./MULTILINGUAL_SEO_ROADMAP.md) — the project's locale and hreflang source of truth.
- [Nuxt i18n documentation](https://i18n.nuxtjs.org/) — localized routes and locale-aware navigation.
- [Nuxt SEO documentation](https://nuxtseo.com/docs/nuxt-seo/getting-started/introduction) — metadata, robots, sitemap, and structured-data ecosystem.
- [Google Search Central: AI features and your website](https://developers.google.com/search/docs/appearance/ai-features) — technical guidance for appearing in Google's AI search features.
- [Google Search Central: Generative AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) — guidance on creating useful, accessible web content rather than relying on special files or markup.

---

## 14. Change log

- **2026-12-02:** Initial implementation submitted in PR #5: localized Agent pages, shared Human / Agent navigation, noindex and sitemap policy, prerendering, and CI validation. Visual QA and copy approval remain outstanding.
- **2026-12-02:** Initial Human / Agent audience-mode proposal. Audited the current navbar and route structure; proposed replacing Alternate concept with a route-based audience switch; specified English and Indonesian Agent routes, full bilingual content, a noindex policy, technical architecture, content governance, and CI acceptance criteria.
