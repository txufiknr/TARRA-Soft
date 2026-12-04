# Personal Portfolio — SIGNAL Experience Roadmap

> **Route:** /@txufiknr  
> **Owner:** Taufik Nur Rahmanda  
> **Repository:** TARRA Soft  
> **Status:** Implementation in progress — see the feature branch / implementation PR  
> **Design relationship:** Personal, human-led expression of TARRA Soft SIGNAL  
> **Primary language:** English  
> **Additional locale:** Bahasa Indonesia

This roadmap defines the content, visual direction, interaction model, route architecture, implementation sequence and release criteria for Taufik's personal portfolio inside the TARRA Soft website.

It is intentionally a **portfolio experience**, not a second corporate homepage, a generic résumé page, or a collection of animated technology badges. Its job is to make the person behind the products visible: what he builds, what he has learned, how he thinks about engineering, what he has shipped with teams, and how to contact him.

The ambition is an original, award-caliber web experience in the spirit of Awwwards-quality craft. No design or implementation plan can guarantee an award. The bar is a distinctive concept, excellent content, intuitive usability, careful mobile execution and technically disciplined motion—not animation volume.

## 1. North star and product goals

### 1.1 Experience thesis — THE BUILDER'S SIGNAL

**A human signal inside a technology studio.**

TARRA Soft's public identity is SIGNAL: cinematic, intelligent, experimental and precise. The personal portfolio should inherit its visual grammar—color, typography, grid, atmosphere, motion language and engineering discipline—while shifting the emotional center from a studio to an individual.

The company homepage says what TARRA Soft is building. The personal portfolio should answer:

1. Who is Taufik?
2. What kind of engineer and builder is he?
3. Which products and systems has he contributed to or led?
4. What evidence supports those claims?
5. What does he care about when designing and engineering software?
6. How can someone explore his work or start a conversation?

The experience should feel **editorial, authored and human**, not like a dashboard or an agency template. Use one recognizable visual idea throughout the page, then let project imagery and writing carry the proof.

### 1.2 Audiences

| Audience | What they need to understand quickly |
|---|---|
| Engineering leaders and recruiters | Technical depth, product ownership, engineering judgment, career history and evidence of delivery |
| Founders and product teams | Ability to turn ambiguous ideas into usable products and dependable systems |
| Potential collaborators | Interests, working style, current focus and a clear contact path |
| Developers and peers | Architecture choices, stack, engineering notes and public code |
| Existing TARRA Soft visitors | The person behind the studio, without confusing personal work with company positioning |

### 1.3 Success criteria

A visitor should be able to understand the following within the first screen and first scroll:

- The page belongs to Taufik Nur Rahmanda.
- He is a software engineer, founder and product builder.
- He works across web, mobile, backend/platform engineering and applied AI.
- TarraPOS and Twistloom are important current product stories.
- There are concrete ways to inspect work, professional history and public profiles.

The page should then reward deeper exploration with well-written case studies and purposeful motion.

### 1.4 Non-goals for the first release

Do not turn the first release into:

- A personal blog or CMS.
- A public project-management dashboard.
- A live GitHub activity feed or social-media wall.
- A full résumé builder.
- A generic freelance agency lead-generation page.
- An interactive 3D playground with no connection to the story.
- A separate design system that competes with SIGNAL.
- A collection of every technology ever touched or every project ever listed.

A small, curated, accurate portfolio is stronger than a large, noisy archive.

---

## 2. Route, localization and shared site shell

### 2.1 Canonical route contract

The primary English route must be:

- /@txufiknr

Because the current site uses Nuxt i18n with the prefix_except_default strategy, the recommended localized route is:

- English: /@txufiknr
- Bahasa Indonesia: /id/@txufiknr

Use identical readable slugs in both locales. The page copy, SEO metadata and structured data must still be localized.

**Important file-routing detail:** do not name the page component @txufiknr.vue. Vue Router's file-based routing conventions use @ as part of named-view filename syntax. Use a neutral page filename and map it to the requested public path through Nuxt i18n custom paths.

Recommended page file:

- app/pages/profile.vue

Recommended route metadata direction:

    definePageMeta({
      i18n: {
        paths: {
          en: "/@txufiknr",
          id: "/@txufiknr"
        }
      }
    })

The exact generated route name and locale links must be verified against the installed Nuxt 4 and @nuxtjs/i18n versions during implementation. Use the named route with localePath(), switchLocalePath() and the project's established locale composables. Do not hardcode language-prefixed URLs throughout the template.

References:
- [Nuxt file-based routing](https://nuxt.com/docs/4.x/getting-started/routing)
- [Vue Router file-based route conventions](https://router.vuejs.org/file-based-routing/file-based-routing.html)
- [Nuxt i18n custom route paths](https://i18n.nuxtjs.org/docs/guide/custom-paths)

### 2.2 Preserve the existing shell

The personal route must use the existing default layout and existing shared page chrome. Do not create a separate portfolio header, a second theme switcher, or a replacement footer.

**Keep intact:**

- app/layouts/default.vue and its .site-frame wrapper.
- app/components/layout/SiteHeader.vue.
- app/components/layout/ThemeSwitcher.vue.
- app/components/LanguageSwitcher.vue.
- app/components/sections/SiteFooter.vue.
- The existing sticky/scrolled header behavior, theme preference, focus treatment, language control and responsive geometry.
- The existing semantic color and typography tokens from app/assets/css/tokens.css and DESIGN.md.

The portfolio page should compose the shared header and footer explicitly, just as the homepage composes them through its sections:

    <SiteHeader />
    <main class="portfolio-page">
      <!-- Personal portfolio sections -->
    </main>
    <SiteFooter />

Do not reuse HeroSection.vue wholesale: that component includes TARRA's company-specific hero copy, ribbon scene and company positioning. Create a portfolio-specific hero while using the same shared shell.

### 2.3 Make existing header anchors meaningful on this route

The current shared header contains links for Capabilities, Ecosystem, Beliefs and Contact. The portfolio must provide useful matching targets instead of leaving the header links pointing to missing IDs.

Recommended mapping:

| Existing header target | Portfolio destination |
|---|---|
| #capabilities | Engineering disciplines / capabilities |
| #ecosystem | Selected work / project collection |
| #beliefs | Engineering principles / working approach |
| #contact | Portfolio contact section |

Preserve the header's existing labels and visual behavior. If a later navigation change is needed, make it route-aware in the shared component rather than forking the header for this page.

The Human / Agent switch must retain its current company-site meaning. Do not repurpose it as a personal/company toggle. The Human destination remains the TARRA Soft human-facing homepage and Agent remains the company brief.

### 2.4 Footer contract

Use the existing SiteFooter.vue without creating a portfolio-only footer. Keep its brand link, legal destinations, Agent/Human navigation and copyright treatment.

The portfolio's contact section appears before the shared footer. Avoid duplicating all footer links in the contact block; use a small set of direct contact actions, then let the footer remain the familiar site-level endpoint.

### 2.5 Themes

The portfolio must work in Dark, Light and System preferences. It is not a dark-only microsite.

- Use existing semantic tokens for canvas, surfaces, text, borders, accent, divider and focus.
- Preserve the same layout hierarchy and interaction states in both themes.
- Let photography and project artwork retain their natural color; do not apply blanket inversion or aggressive theme filters.
- Use atmosphere, gradient and glow as decoration behind readable content, never as a substitute for contrast.
- Recheck portrait treatment, project media, hairline dividers, labels and the sticky header in both themes.

---

## 3. Positioning, voice and hero content

### 3.1 Recommended positioning

The portfolio should present Taufik as a **software engineer, founder and product builder** with a broad engineering range and a bias toward products that solve real problems.

The narrative should emphasize:

- Product ownership, from idea and architecture through implementation and iteration.
- Strong web and cross-platform mobile engineering.
- Backend and platform design, not only interface implementation.
- Applied AI, retrieval and model orchestration where they solve a real product problem.
- Performance, reliability, offline behavior and maintainable systems.
- Clear collaboration with designers, product stakeholders and engineering teams.

Avoid presenting the profile as a list of unrelated services. The through-line is the ability to connect product thinking, user experience and engineering execution.

### 3.2 Copy direction

Possible headline direction:

**Software engineer & founder building products, AI systems and the infrastructure behind them.**

Possible supporting copy:

**I turn complex ideas into useful digital products—from cross-platform applications and modern web experiences to dependable APIs and AI-powered systems.**

These are copy directions, not locked final copy. The final version should be concise, specific and written in the first person.

Voice rules:

- Prefer direct first-person writing: "I build", "I designed", "I led", "I contributed".
- Use "we" only when describing work that was genuinely delivered by a team or company.
- Prefer specific engineering decisions over vague adjectives.
- Be ambitious without inflated claims.
- Explain technical work in terms that a non-engineering founder can understand.
- Avoid phrases such as "ninja", "rockstar", "pixel-perfect", "10x developer" or unsupported superlatives.
- Never describe planned capabilities as shipped products.

### 3.3 Hero layout

The hero is the main personal introduction. It should be immediately legible and visually memorable.

Recommended desktop composition:

- Large typographic name lockup on the left or in the upper-left quadrant.
- One high-quality portrait on the right, treated as an editorial focal point.
- A concise role descriptor and two short lines of supporting copy.
- Primary action: Explore selected work.
- Secondary action: Contact / Let's talk.
- Compact social links for GitHub and LinkedIn.
- A restrained metadata line such as "FOUNDER / PRODUCT ENGINEER / SOFTWARE SYSTEMS".
- A small scroll cue and section index.

The portrait is important. It makes the page human and distinguishes it from the TARRA corporate homepage. The old portfolio contains portrait candidates under assets/images/me/; audit those files before reuse and prefer a current, high-resolution source if available.

### 3.4 Signature art direction — the personal signal field

Create a visual system around a **human portrait intersecting an abstract network of signals**:

- A portrait frame or image mask with a controlled violet-to-blue edge light.
- A handful of orbital paths, fine coordinate marks or signal nodes.
- A few project markers that connect the personal identity to selected work.
- A restrained particle/grid atmosphere derived from SIGNAL's hero language.
- Depth between portrait, foreground labels and background geometry.

This should be a personal composition, not a copy of the TARRA folded ribbon hero. The ribbon may appear as a very small brand motif or accent, but the portrait and work should own the visual narrative.

The visual must still make sense if every animation is removed.

### 3.5 Hero motion

The intro can use one refined entrance sequence:

1. Small index/eyebrow fades and rises into place.
2. The name appears through a clipped vertical text reveal.
3. Role and copy enter with a slight stagger.
4. Portrait and signal geometry resolve into focus.
5. CTA and social links become available without a long delay.

Motion guidance:

- Aim for a total introduction under roughly one second after the page is ready.
- Do not hide the H1 or primary content until JavaScript has loaded.
- Do not use a typewriter effect to repeatedly replace the role statement.
- Do not autoplay sound or video.
- Keep the hero's LCP image available immediately with dimensions and responsive sources.

---

## 4. Information architecture and content plan

The page should tell one coherent story. Recommended sequence:

1. Personal hero
2. Proof / current focus strip
3. Selected work
4. Engineering disciplines
5. Technology stack
6. Career journey
7. Testimonials and credentials
8. Contact
9. Existing TARRA Soft footer

### 4.1 Personal hero

**Purpose:** identify the person and establish the professional point of view.

Content:

- Full name: Taufik Nur Rahmanda.
- Professional descriptor: Software Engineer / Founder / Product Engineer.
- Concise first-person introduction.
- Current focus: building products and engineering systems through TARRA Soft.
- Links: GitHub, LinkedIn and one primary contact channel.
- Portrait image.

Avoid the old portfolio's rotating tagline as the only explanation of the person's role. The most important positioning must be visible as static text.

### 4.2 Proof and current focus strip

Use a compact editorial strip immediately after the hero. It can contain 3–4 facts or focus areas, not a row of decorative counters.

Possible content:

- 8+ years of software engineering experience, after confirming the correct career start date.
- Founder / builder at TARRA Soft.
- Web, mobile and platform engineering.
- Applied AI and product systems.

Do not automatically reuse the old 50+ projects, 15 programming languages, 9 years or 10 AI/LLM providers counters. Some are legacy values, some may be stale, and a large number is not proof of quality.

Only publish numerical claims when there is a clear definition and evidence. For example, define whether a "project" means a shipped production application, an internal client engagement, a prototype or a learning project. Prefer a small set of defensible numbers over a wall of animated counters.

### 4.3 Selected work — the central section

This is the most important section after the hero. It must show what Taufik actually builds.

Use 4–6 featured projects, with 3 prominent case studies and the remaining projects in a curated archive. Each featured case should have strong visual material and enough narrative to explain the engineering.

Recommended current featured candidates:

| Priority | Project | Story angle | Technologies to surface |
|---:|---|---|---|
| 1 | **TarraPOS** | Founder-led, AI-native and offline-first point-of-sale product; product architecture, operational reliability, adaptive workflows and connected business ecosystem | Flutter, TypeScript, Bun, Hono RPC, SvelteKit, PostgreSQL / Neon, Drizzle; clearly mark which layers are shipped versus in active development |
| 2 | **Twistloom** | AI-native storytelling platform; interactive fiction, narrative continuity, memory, branching story state and multi-provider model orchestration | Next.js, TypeScript, PostgreSQL, pgvector, retrieval / RAG and LLM orchestration |
| 3 | **TARRA Soft SIGNAL Website** | Design engineering: turning a brand concept into a responsive, server-rendered, animated corporate experience | Nuxt 4, Vue 3, TypeScript, Three.js, GLSL, GSAP / ScrollTrigger |
| 4 | **Dhikr Counter** | Focused mobile product experience, product polish, release ownership and privacy-conscious implementation | Flutter / Dart; include only verified current implementation details |
| 5 | **Muslim Digest** | Mobile and AI/RAG product story; aggregation, retrieval and summarization | Flutter, RAG, embeddings / pgvector; confirm actual contribution and production implementation |
| 6 | **One selected professional project** | Demonstrate collaborative delivery in a real client/business context | Choose Flits.id, Leapverse, Manufax, KKP or another project after checking ownership, contribution and permission to publish |

The first three should establish the current professional identity. Older professional work should support that story instead of competing equally with the current products.

Do not imply that every technology in a project's architecture was used in production. For TarraPOS in particular, distinguish the Flutter operational application from newer planned or in-progress monorepo layers. State what exists today, what is actively being built and what remains planned.

#### Project card anatomy

Each featured project card should include:

- Project name and a concise category.
- One-sentence outcome or product purpose.
- Role / ownership label.
- Project status: Live, Active Development, Archived, Private or Selected Professional Work.
- 3–5 relevant technology labels at most.
- A strong screenshot, product mockup or custom visual.
- A clear link action: Visit project, Read case study, Play Store or GitHub.

Avoid displaying every stack item on the card. The full technology taxonomy belongs in the stack section.

#### Case study structure

Every featured case study should use the same factual narrative model:

1. **Overview:** what the product is and whom it serves.
2. **Context:** why it needed to exist and what constraints mattered.
3. **My role:** exact ownership, responsibilities and collaboration boundaries.
4. **Challenge:** the difficult product or engineering problem.
5. **Approach:** the decisions made and why.
6. **System design:** a simplified architecture diagram or flow where it materially helps.
7. **Implementation:** relevant frontend, backend, data, AI, mobile or infrastructure choices.
8. **Result:** a verifiable outcome, release, adoption figure, performance improvement or clearly stated qualitative result.
9. **Reflection:** one engineering lesson or trade-off.
10. **Links:** official site, store, GitHub or public demo where appropriate.

A case study must be useful even if the reader does not understand every framework name. Translate technical decisions into product effects.

#### Project ownership and confidentiality

For every project, define its relationship to Taufik:

- **Founder / owner:** a product created and led directly.
- **Lead / primary engineer:** a project where technical ownership was substantial and verifiable.
- **Contributor:** a collaborative project where responsibility must be attributed precisely.
- **Professional work:** work completed as part of an employer or client team.

Never present an employer's or client's project as a personally owned product. Do not expose source code, private screenshots, customer data, internal architecture or business metrics protected by NDA. When a project cannot be shown in detail, provide a sanitized problem/approach summary.

### 4.4 Curated project archive

Below the featured stories, provide a smaller, calmer archive for additional work. Use filters only if there are enough verified entries to make them useful.

Suggested categories:

- Web & Platforms
- Mobile Applications
- AI & Data
- Enterprise / Professional Work

Legacy repository inventory to audit:

| Legacy project | Old portfolio description/category | Reuse decision |
|---|---|---|
| Twistloom | AI / web storytelling platform | Rebuild the story from the current product and actual architecture |
| Manufax | AI-enabled manufacturing platform | Verify contribution, product name, public availability and claim wording |
| Muslim Digest | Flutter mobile app with RAG / content summarization | Verify current release, AI implementation and role |
| Quran Recite | Cross-platform Quran application | Verify ownership/contribution and current store status |
| Qibla Locator | Qibla direction mobile app | Verify current release, screenshots and role |
| Flits.id | Fleet management / ERP platform with mobile component | Present as professional work only if the role and public evidence are clear |
| FOOM NOW | iOS shopping / store discovery application | Confirm contribution, current availability and permission |
| KKP | Fisheries management / marine navigation application | Confirm the exact client/project naming and publishable scope |
| Spiral Ventures | Corporate website | Confirm the public link and whether the original work remains representative |
| Leapverse | Cross-platform learning platform | Confirm role, release links and current product status |
| Nurosoft.id | Corporate website / performance and SEO work | Attribute to employment/team work; verify old performance claims before publication |
| Allware | Android servicing application | Confirm details and whether the work can be shown |
| Kuliahku | Campus listing / registration platform | Confirm details and publishable scope |
| PrintDisini | Printing e-commerce / CRM platform | Confirm actual role and outcome |
| Mumu Pudding | F&B e-commerce / POS platform | Confirm role and whether any material remains public |
| EduPlus | Image asset exists in the old portfolio repository | Do not publish until the actual project entry and role are verified |

The archive is not a commitment to display all 16 entries. Select the projects that best demonstrate a distinct capability and can be described accurately.

### 4.5 Engineering disciplines

This section explains the shape of the work without turning the page into a list of services.

Recommended disciplines:

**Product engineering**
- Turning early product concepts into reliable, usable software.
- Making decisions across product behavior, UX, architecture and delivery.
- Balancing iteration speed with maintainability.

**Web and interface engineering**
- Server-rendered and static web experiences.
- Responsive, accessible interfaces.
- Design systems, component architecture and performance.

**Mobile and cross-platform engineering**
- Flutter applications and native mobile foundations.
- Offline-first behavior, persistence, device integration and platform ergonomics.
- Release quality and ongoing product maintenance.

**Backend and platform architecture**
- Typed APIs, service boundaries and data modeling.
- PostgreSQL-backed systems, integrations, background work and reliability.
- End-to-end contracts between clients and backend services.

**Applied AI and data**
- Retrieval-augmented generation and vector search.
- Model/provider orchestration and fallback strategies.
- AI features grounded in product workflows, not technology demonstrations.

Only include capabilities that can be supported by a real project, implementation or meaningful technical work.

### 4.6 Technology stack — modern, structured and honest

The stack section must visibly include the newer technologies requested for the current stage of work:

- **Nuxt**
- **SvelteKit**
- **Hono RPC**

They should be prominent, not buried in a long alphabetical list. The page must still distinguish active production usage from technologies selected for in-progress or future architecture.

Suggested grouping:

| Category | Technologies to consider | Presentation note |
|---|---|---|
| Web application | Nuxt 4, Vue 3, SvelteKit, Next.js, TypeScript | Highlight Nuxt as the framework currently powering the TARRA Soft site; describe SvelteKit according to the actual project status |
| Backend / API | Bun, Hono, Hono RPC, Node.js, REST APIs | Explain type-safe client/server contracts where relevant; do not imply every API is deployed |
| Mobile | Flutter, Dart, Kotlin, Java | Emphasize cross-platform and native mobile experience |
| Data / persistence | PostgreSQL, Neon, Drizzle ORM, pgvector, MySQL / MariaDB, Redis | Show database design, vector retrieval and persistence as distinct strengths |
| Applied AI | RAG, embeddings, vector search, LLM orchestration, multi-provider fallbacks | Group by capability, not as a logo wall of model vendors |
| Creative engineering | Three.js, GLSL, GSAP, ScrollTrigger, CSS motion | Show as design engineering tools used in the SIGNAL experience |
| Infrastructure / delivery | Vercel, Cloudflare, GitHub Actions, Firebase, Google Cloud, Docker | Keep only platforms and tools with meaningful hands-on usage |

Use a simple maturity legend:

- **In active use:** used in a current product or the current TARRA Soft site.
- **Production experience:** used to ship or maintain a real product.
- **Current architecture:** selected for an active system but not yet fully production-proven.
- **Exploration:** currently learning or evaluating; only include if it adds value.

The portfolio must not blur these categories. In particular, label SvelteKit and Hono RPC according to TarraPOS monorepo implementation status at the time the page is published.

Avoid a continuously moving wall of vendor logos. Prefer grouped typography, small restrained symbols and concise one-line context. Brand logos are optional and should never be the only way to identify a technology.

### 4.7 Career journey

Use a clean vertical timeline or editorial sequence with a visible progression from engineering foundations to product ownership.

Current timeline direction:

| Period | Organization / role | Content direction |
|---|---|---|
| 2019 – April 2026 | Nurosoft Consulting — Senior Software Engineer | Multi-platform product delivery, web/mobile engineering, collaboration, maintenance and technical problem-solving |
| April 2026 – present | TARRA Soft — Founder / Software Engineer | Building an independent technology studio and developing owned products, engineering foundations and AI-enabled systems |
| Earlier career | J-Tech Solusindo or other early work | Include only after confirming exact organization, role and dates from the CV / employment record |

The older portfolio's llms.txt lists J-Tech Solusindo as 2016–2019, while the older PHP source defines a 2017 job start year. Reconcile this before publication.

The old profile also states TARRA Co as 2024–present. That naming/date needs reconciliation with the current TARRA Soft positioning and the April 2026 founder timeline. Do not silently merge company histories or publish contradictory dates.

Each timeline entry should have:

- Organization and title.
- Dates in a consistent month/year format.
- One sentence explaining the context.
- 2–4 concrete contributions or disciplines.
- Optional public reference or employer link.

Avoid a résumé wall of generic responsibilities. Explain what changed, what was built or what was learned.

### 4.8 Education and certifications

The legacy profile lists:

- Brawijaya University — Information Systems, 2011–2016.
- SMK Negeri 5 Malang — Software Engineering, 2008–2011.
- Alibaba Cloud Associate Cloud Computing Certification (2024).
- Code Review course certificate — Cakap (2024).
- Odoo Functional Certificate of Achievement (2024).
- CodeIgniter course certificate — Karisma Academy (2017).
- IC3 Digital Literacy Certification — Pearson VUE (2015).

Treat these as an audit list, not guaranteed final content. Verify names, dates, credential status and whether each item is relevant to the current professional story. Keep education and credentials visually compact beneath the stronger work and career sections.

### 4.9 Testimonials

The legacy portfolio contains recommendations attributed to colleagues, including people associated with Nurosoft Consulting. The themes include frontend and Flutter ability, attention to detail, technical SEO/performance, R&D, documentation, communication, reliability and problem-solving.

Use 2–4 strong, concise testimonials only after verifying:

- The original public source or LinkedIn recommendation.
- The exact wording and attribution.
- Permission or a legitimate basis to republish the excerpt.
- The person's current name/title and the intended public link.

Do not invent, rewrite into a stronger endorsement or imply that a recommendation was given for a different role. Preserve the source wording; trim only with an explicit ellipsis where needed.

A testimonial carousel is optional. A static editorial quote layout is preferable if it reads better and avoids autoplay. If a carousel is implemented, it must be keyboard-operable, touch-friendly and never auto-advance.

### 4.10 Contact and closing

The contact section should feel like a deliberate ending to the story, not a generic form.

Content:

- One concise collaboration invitation.
- A direct email action using the verified public contact address.
- LinkedIn and GitHub links.
- Optionally a link to a current CV PDF once a current, publishable file exists.

Use a clear CTA such as "Let's build something useful" or "Start a conversation". Avoid claiming availability for a specific kind of engagement unless that is intentionally current.

Do not build a backend contact form for v1. A verified email link and professional profile links are sufficient.

---

## 5. Visual direction and art direction

### 5.1 Preserve SIGNAL's DNA

Follow the root DESIGN.md and docs/CREATIVE-DIRECTION.md.

| Design dimension | Portfolio expression |
|---|---|
| Brand | SIGNAL: cinematic, precise, experimental, confident |
| Color | Existing near-black / daylight canvas, violet-to-blue accent, semantic surfaces |
| Display type | Space Grotesk |
| Body type | Manrope |
| Metadata | DM Mono |
| Geometry | Crisp grid, restrained 3–6px radii, fine lines and intentional spacing |
| Atmosphere | Subtle grid, light field, orbital geometry and low-opacity gradients |
| Motion | CSS for micro-interactions; GSAP / ScrollTrigger for page choreography; Three.js only for a justified scene |
| Theme | Dark / Light / System remain consistent with the rest of TARRA Soft |

Do not introduce a new type system or a second purple palette. Use the existing font and token definitions.

### 5.2 More human, less corporate

The portfolio should be visually distinct from the company homepage in composition, not in brand identity.

- Use the portrait as the human focal point.
- Give project screenshots and real product interfaces more visual weight.
- Use editorial typography and asymmetric layouts to make the page feel authored.
- Include small details that express engineering precision: section indices, metadata, thin rules and careful alignment.
- Let the page breathe; do not wrap every paragraph in a card.
- Use actual product evidence instead of generic stock photos.

### 5.3 Project imagery

Prioritize genuine product imagery:

- Desktop and mobile screenshots.
- Product interfaces in context.
- App-store artwork only when it accurately represents the shipped product.
- Architecture illustrations created specifically for the case study.
- Small motion clips only when they demonstrate a meaningful interaction.

Old project assets exist under the legacy repository's assets/images/portfolio/, assets/images/portfolio/logo/, assets/images/me/ and assets/images/testimony/ directories.

Asset migration plan:

1. Audit the current repository and legacy asset directories.
2. Identify the original source and ownership of each image.
3. Confirm that company/client assets can be republished.
4. Replace stale UI captures with current product screenshots where possible.
5. Export responsive AVIF / WebP variants and retain a fallback when needed.
6. Store portfolio-only media under public/portfolio/ with descriptive names.
7. Include intrinsic width/height, alt text and responsive image sources.
8. Use a consistent visual crop per case-study type; do not distort screenshots to fit an arbitrary card ratio.

The old portrait is a candidate, not an automatic final choice. Use a current, high-quality portrait if one is available.

### 5.4 Layout system

- Use the existing site page gutters and semantic grid principles.
- Use a wide editorial container for major case studies.
- Allow the hero to use asymmetric two-column composition on large screens.
- Use a mix of full-width featured work, offset media and compact archive rows.
- Keep paragraph widths readable.
- Avoid a masonry layout if it makes project order or narrative hierarchy unclear.
- Preserve negative space around large headlines and important images.

Recommended visual rhythm:

- Hero: immersive, high contrast, human focal point.
- Proof strip: narrow, quiet, metadata-driven.
- Featured work: large media and editorial text, not identical cards.
- Capabilities: structured typographic columns.
- Stack: grouped and legible, not an animated logo carousel.
- Career: vertical timeline with subtle progress.
- Testimonials: typographic quote treatment.
- Contact: one strong closing composition.

---

## 6. Motion and scroll choreography

### 6.1 Motion philosophy

The page should feel premium because motion reinforces meaning. It should not feel busy because everything moves.

Use the current ownership model:

| Motion layer | Owner | Appropriate work |
|---|---|---|
| Micro-interactions | CSS; WAAPI only when justified | Hover, focus, active, border reveal and small isolated feedback |
| DOM choreography | GSAP + ScrollTrigger | Hero intro, scroll reveals, timeline progress, bounded parallax and one pinned narrative |
| 3D scene | Three.js / GLSL | Only one justified visual scene with a clear role; not an independent renderer for every effect |

Do not use a second scroll engine. Do not allow CSS, GSAP and Three.js to animate the same property on the same element.

The existing homepage uses a typed motion bus for its hero scene. Do not overload homepage-specific motion state for portfolio-only choreography. Keep the portfolio's GSAP context page-scoped unless a genuinely reusable state contract emerges.

### 6.2 Signature scroll moment — selected work sequence

Create one memorable project-story interaction.

Recommended desktop behavior:

- The selected-work section enters as a large editorial stage.
- A visual panel occupies one side and the project story occupies the other.
- As the visitor scrolls through a controlled section, 3–4 featured projects transition through a horizontal track or crossfade.
- Project titles, role labels and supporting copy update in sync with the media.
- The sticky header remains visible and unobstructed.
- The scroll position remains native; no custom wheel interception or forced scroll speed.

This should be the main pinned moment, not one of many.

Mobile behavior:

- Remove the pin.
- Render the same projects as a vertical sequence or native horizontal swipe cards.
- Keep all case-study copy visible and links accessible without hover.
- Do not make the visitor complete a long pinned sequence to reach the next section.

### 6.3 Parallax system

Use parallax where it adds spatial depth to an existing visual idea.

Recommended effects:

| Element | Motion | Constraint |
|---|---|---|
| Hero portrait | Very small vertical/depth shift against background geometry | Low amplitude; no strong image distortion |
| Hero signal field | Background lines / nodes move at a slower rate than the foreground portrait | Decorative only, avoid content movement |
| Project media | Slight media drift inside a clipped frame | Keep the title and body copy stable |
| Timeline | A vertical signal line fills as the visitor progresses | Progress indicator only; no scroll hijack |
| Section atmospheres | Subtle background gradient / grid offset | Avoid large full-screen filter animations |

Parallax should be an enhancement, not a requirement for perceiving the layout. Avoid large translations that cause content to move away from the cursor or create vestibular discomfort.

### 6.4 Other useful motion moments

**Section index / progress rail**
- A small section index or progress line may update as content enters.
- It must not cover the sticky header or reduce mobile content width.
- Provide clear labels if it is interactive; otherwise mark it decorative.

**Text reveals**
- Use clip/mask reveals for selected large headings.
- Use opacity and small translate for ordinary section entrances.
- Avoid applying complex blur to every text element.

**Career timeline**
- Draw the vertical path progressively as the section enters.
- Activate one node at a time.
- Keep all dates and copy visible in the DOM at all times.

**Project cards**
- Use a subtle 3D tilt or pointer spotlight only for fine-pointer devices.
- The card must remain stable and readable on touch devices.
- Do not use a cursor takeover or custom cursor; the existing SIGNAL direction deliberately avoids global cursor gimmicks.

**Counters**
- If a verified statistic is retained, animate once when it becomes visible.
- The final value must appear in the server-rendered HTML so the information exists before JavaScript.
- Do not animate uncertain or vanity metrics.

### 6.5 Motion timing and behavior

Use existing creative/motion/tokens.ts where its current tokens are appropriate. If portfolio-only tokens are required, define them in one small, explicit location rather than duplicating values across sections.

Guidelines:

- Micro-interaction: approximately 160–220ms.
- Standard reveal: approximately 500–850ms.
- Hero choreography: approximately 700–1,000ms total.
- Use smooth, deliberate easing rather than elastic/bouncy movement.
- Use scrub only for effects that genuinely depend on scroll progress.
- Keep scrubbed transforms low amplitude.
- Use gsap.context() and revert it on route unmount.
- Refresh ScrollTrigger after images and fonts settle when required.
- Do not leave elements hidden if animation setup fails.

### 6.6 Reduced motion and device capability

Respect prefers-reduced-motion: reduce throughout:

- No pinned section.
- No parallax.
- No continuous decorative motion.
- No large clip-path or blur choreography.
- Keep content in its final visible state.
- Preserve every link, image, section and interaction.

Also consider (hover: hover) and (pointer: fine) before enabling tilt or pointer-driven effects. Touch users must receive an equally complete page.

---

## 7. Responsive behavior

The page must be art-directed for small screens, not merely scaled down.

### 7.1 Desktop

At 1280px and above:

- Hero uses the portrait/text composition.
- Project case studies can use the pinned scroll sequence.
- Use wide imagery and negative space.
- Keep section index and metadata subtle.
- Avoid making the page excessively long through unnecessary animation-only pauses.

### 7.2 Tablet

Around 768–1100px:

- Reduce hero split ratio and typography.
- Avoid narrow columns that make project descriptions hard to read.
- Disable the pinned project interaction when the viewport cannot comfortably display both media and copy.
- Keep header control spacing aligned with the existing shared header rules.

### 7.3 Mobile

At 760px and below:

- Keep the existing compact sticky header intact.
- Place portrait and copy in a deliberate vertical composition.
- Use a natural vertical project sequence.
- Remove pinned ScrollTrigger behavior and 3D tilt.
- Reduce particle/ambient detail or use a static CSS/SVG composition.
- Keep project labels and actions visible without hover.
- Make social/contact controls comfortable touch targets.
- Preserve image aspect ratios and prevent layout shifts.
- Do not shrink body text to preserve a desktop composition.

### 7.4 Minimum visual QA matrix

Inspect at minimum:

- 320×640
- 360×800
- 390×844
- 430×932
- 768×1024
- 1024×768
- 1280×800
- 1440×900
- 1920×1080

Test both English and Indonesian copy in Dark, Light and System themes. Also inspect after scrolling far enough to activate the sticky header.

---

## 8. Nuxt architecture and implementation map

### 8.1 Page composition

The page should remain a straightforward Nuxt page orchestrator. Avoid introducing a CMS, global store or generic page-builder abstraction.

Suggested structure:

    app/
      pages/
        profile.vue
      components/
        portfolio/
          PortfolioHeroSection.vue
          PortfolioProofStrip.vue
          PortfolioWorkSection.vue
          PortfolioProjectCard.vue
          PortfolioProjectStory.vue
          PortfolioCapabilitiesSection.vue
          PortfolioStackSection.vue
          PortfolioJourneySection.vue
          PortfolioTestimonialsSection.vue
          PortfolioContactSection.vue
      data/
        portfolio/
          projects.ts
      assets/
        css/
          portfolio.css
    public/
      portfolio/
        portrait/
        projects/
        diagrams/
    i18n/
      locales/
        en.json
        id.json

The public directory belongs at repository root, not inside the app source tree.

Suggested page composition:

1. Set route metadata and localized SEO.
2. Render SiteHeader.
3. Render a semantic main.portfolio-page.
4. Compose the portfolio sections in narrative order.
5. Render SiteFooter.
6. Initialize page-scoped motion after mount and clean it up on unmount.

### 8.2 Component responsibilities

| Component | Owns | Does not own |
|---|---|---|
| profile.vue | Route, page metadata, shell composition and GSAP lifecycle | Every section's internal markup |
| PortfolioHeroSection.vue | Personal name, role, introduction, portrait and hero art | Global header/footer |
| PortfolioWorkSection.vue | Featured-work narrative and archive composition | Project source-of-truth data |
| PortfolioProjectCard.vue | Reusable project preview and interaction | Global project filtering state unless needed |
| PortfolioProjectStory.vue | Detailed case-study content and evidence | General page routing |
| PortfolioStackSection.vue | Grouped technology presentation | Decorative endless logo movement |
| PortfolioJourneySection.vue | Career timeline, education and credentials | Company-wide navigation |
| PortfolioTestimonialsSection.vue | Approved quotes and source links | Auto-advancing carousel behavior |
| PortfolioContactSection.vue | Email and profile actions | A new contact backend |
| SiteHeader.vue | Existing shared sticky shell | Portfolio-specific replacement navigation |
| SiteFooter.vue | Existing shared footer | A portfolio-only duplicate |

Do not add a component merely to wrap a small text fragment. Component boundaries should follow real semantic sections or reusable behavior.

### 8.3 Portfolio content data model

Keep project facts in a typed, local data module. Keep translated prose in the existing JSON locale files.

A project entry should support:

| Field | Purpose |
|---|---|
| id | Stable key such as tarrapos |
| name | Public product/project name |
| category | Mobile, Web, AI, Platform or Professional Work |
| relationship | Founder, Lead Engineer, Contributor or Professional Work |
| role | Human-readable contribution label |
| status | Live, Active Development, Archived, Private or Concept |
| featured | Whether it appears in the featured sequence |
| year | Verified project period, not an inferred release date |
| stack | Small set of relevant technologies |
| links | Official product, app store, source or demo destinations |
| media | Image paths, alt text and intrinsic dimensions |
| metrics | Optional verified outcome data with units and source |
| visibility | Public, sanitized or internal-only content state |

Content validation rules:

- Every displayed metric has an owner/source and a clear definition.
- Every external project link has been tested.
- Every image has meaningful alt text or is explicitly decorative.
- Every professional project has an accurate role/relationship label.
- A private project may be represented by a sanitized summary only.
- Planned features and roadmap architecture are never presented as shipped capabilities.

### 8.4 Localization

Use the existing i18n/locales/en.json and i18n/locales/id.json files.

- Keep the page bilingual unless the product owner deliberately chooses an English-only portfolio later.
- Translate the headline, introduction, section labels, summaries, project stories, role labels, timeline and contact copy.
- Product names and technology names remain unchanged.
- Do not translate technology labels or company names.
- Do not assume Bahasa Indonesia is shorter than English; test both at every breakpoint.
- Ensure html[lang], canonical and alternate links reflect the active locale.
- Keep route slug stable between locales.

Avoid building a second localization system for the portfolio.

### 8.5 CSS ownership

Add a portfolio-specific stylesheet, preferably app/assets/css/portfolio.css, and import it through the existing CSS entry point.

- Scope all page rules under .portfolio-page.
- Reuse semantic tokens and typography from tokens.css.
- Keep layout, breakpoints and motion styling out of unrelated homepage component styles.
- Do not duplicate theme definitions.
- Do not introduce global element selectors that change the company homepage.
- Use CSS variables for a small set of portfolio-specific layout/animation parameters.
- Keep theme-specific differences expressed through semantic theme tokens.

### 8.6 Motion lifecycle

The homepage currently dynamically imports GSAP and ScrollTrigger and scopes animations with gsap.context(). The portfolio should follow this proven pattern.

- Dynamically import GSAP / ScrollTrigger only on the portfolio route and only after mount.
- Do not load Three.js by default for this route.
- Create one page-scoped GSAP context.
- Respect reduced motion before initializing timelines.
- Revert the context and remove listeners/observers on route leave.
- Avoid duplicate scroll listeners; prefer ScrollTrigger for coordinated DOM choreography.
- Use IntersectionObserver only for simple visibility or lazy activation.
- Do not attach global pointer listeners for each card.

Three.js can be evaluated later if the single hero signal field truly benefits from it. If added, use one canvas, one renderer and one lifecycle for that route. Keep it isolated from the existing homepage scene and ensure only the active route mounts its renderer.

---

## 9. SEO, metadata and structured data

### 9.1 Page metadata

The profile is a separate public entity page from the TARRA Soft company homepage.

Recommended metadata direction:

- Title: Taufik Nur Rahmanda — Software Engineer & Founder
- Description: a precise summary of web, mobile, backend/platform and applied AI work.
- Canonical: the exact localized canonical URL.
- Open Graph title/description/image.
- X/Twitter card metadata.
- Locale alternates for English and Indonesian.
- Index, follow after the content and route are production-ready.

Use the existing useSeoMeta(), useHead() and canonical URL composable patterns.

### 9.2 Structured data

The homepage currently describes TARRA Soft as an Organization / WebSite. The personal portfolio should add a **Person** entity, not rewrite the company entity as a person.

Recommended graph:

- Person — Taufik Nur Rahmanda.
- ProfilePage — the portfolio page.
- WebSite — the TARRA Soft website.
- Organization — TARRA Soft, if it is a verified current affiliation.

Potential Person properties when verified:

- name
- alternateName: txufiknr
- url
- image
- jobTitle
- sameAs: GitHub, LinkedIn and other maintained professional profiles
- worksFor or founder: only where the relationship is accurate
- alumniOf: only for verified education details

Do not add unsupported awards, review/rating data, fake credentials or unverified employers. Structured data must describe visible content.

### 9.3 Static generation and SEO checks

Current Nuxt configuration explicitly lists prerender routes. Implementation must add both supported portfolio URLs:

- /@txufiknr
- /id/@txufiknr

Update the existing SEO validation script to verify:

- The English and Indonesian route outputs exist.
- Each route has a self-consistent canonical URL.
- Alternate locale links are correct.
- Title and description are present and localized.
- Person / ProfilePage structured data is present and valid.
- The page is indexable in the production configuration.
- No duplicate or accidental /profile public canonical appears.

Keep the route out of noindex concept/preview rules. A public portfolio is intended to be indexed.

Useful references:
- [Nuxt SEO and metadata](https://nuxt.com/docs/4.x/getting-started/seo-meta)
- [Google structured data policies](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)
- [Google Core Web Vitals](https://developers.google.com/search/docs/appearance/core-web-vitals)

---

## 10. Performance, accessibility and quality

### 10.1 Performance targets

The portfolio should meet good Core Web Vitals at the 75th percentile, segmented by mobile and desktop:

| Metric | Target |
|---|---:|
| LCP | ≤ 2.5 seconds |
| INP | ≤ 200 milliseconds |
| CLS | ≤ 0.1 |

These are experience targets, not a claim that Lighthouse lab scores alone prove real-user performance. Measure both lab behavior and field data after launch.

### 10.2 Performance principles

- Render all meaningful portfolio copy and project links through Nuxt SSR / prerender.
- Do not make page meaning depend on GSAP or WebGL.
- Do not import Three.js on the initial route unless the visual concept genuinely requires it.
- Defer non-critical animation code until after the content is readable.
- Load the hero portrait with an intentional responsive source and high priority where it is the LCP image.
- Lazy-load project media below the fold.
- Provide image dimensions to prevent layout shifts.
- Prefer AVIF / WebP for photographic and screenshot assets.
- Avoid huge autoplay video backgrounds.
- Avoid large numbers of full-screen blur/filter effects.
- Animate transforms and opacity where possible.
- Pause offscreen continuous effects and background-tab work.
- Test on mid-range mobile hardware, not only a desktop GPU.

Set an explicit asset budget during implementation. The first viewport should not need to download the complete project gallery.

### 10.3 Accessibility

Target WCAG 2.2 AA behavior and test manually.

- Semantic landmarks and a single clear H1.
- Logical H2/H3 hierarchy.
- Keyboard-accessible links, buttons, filter controls and any carousel.
- Visible focus indicators in both themes.
- Sufficient text and UI contrast.
- Meaningful alt text for portrait and project images.
- Decorative canvas, grid and orbital geometry hidden from assistive technology.
- No hover-only content.
- No autoplay audio or video.
- Reduced-motion support for all scroll, parallax and continuous effects.
- No forced scrolling, wheel hijacking or focus trapping.
- Maintain usability at browser zoom and larger text settings.
- Touch targets remain comfortable on compact screens.

### 10.4 Browser and failure states

Test:

- WebGL unavailable or blocked.
- Slow network and image loading.
- JavaScript delayed or disabled.
- Reduced-motion preference toggled before page load.
- Browser tab hidden/restored.
- Route navigation into and out of the profile.
- Theme and locale changes while on the portfolio route.
- Scroll restoration and browser back/forward.

If animation setup fails, the page must remain complete and attractive in its static state.

---

## 11. Implementation phases and delivery order

The recommended order is content first, structure second, visual system third, motion after the page already works. This avoids spending time polishing animations around weak or unverified content.

### Phase 0 — Content, evidence and asset audit

**Goal:** make the page factually ready before coding the final story.

Tasks:

- [ ] Audit the current CV and professional dates.
- [ ] Confirm the exact role and date range at Nurosoft Consulting.
- [ ] Confirm earlier employment dates; resolve the 2016 vs 2017 legacy discrepancy.
- [ ] Reconcile the old TARRA Co naming/date with the current TARRA Soft founder timeline.
- [ ] Confirm education and certification wording.
- [ ] Create the candidate project list and classify ownership/relationship.
- [ ] Select 4–6 featured projects.
- [ ] Confirm which project screenshots and logos may be publicly reused.
- [ ] Audit the old portrait and choose the current profile image.
- [ ] Verify all public links, stores and project destinations.
- [ ] Verify the public email/contact channel.
- [ ] Select 2–4 testimonials and verify their public source/permission.
- [ ] Record the evidence/source for every public metric.

**Exit criteria:** no featured item has an unknown role, uncertain public status or unverified numerical claim.

### Phase 1 — Route, shell and content skeleton

**Goal:** establish a crawlable route without changing the existing shared site shell.

Tasks:

- [ ] Create app/pages/profile.vue.
- [ ] Add explicit Nuxt i18n custom paths for English and Indonesian.
- [ ] Verify the generated public route is exactly /@txufiknr.
- [ ] Verify locale alternate route behavior and switcher links.
- [ ] Compose the existing SiteHeader and SiteFooter.
- [ ] Map existing header anchors to portfolio section IDs.
- [ ] Add semantic page section skeletons and initial copy.
- [ ] Add both routes to Nuxt prerender configuration.
- [ ] Add route-specific title, description, canonical and OG metadata.
- [ ] Add Person / ProfilePage structured data.
- [ ] Update SEO and i18n validation scripts.

**Exit criteria:** both routes render server-side, have correct metadata, preserve sticky header/footer and contain all meaningful copy without motion.

### Phase 2 — Visual foundation and personal hero

**Goal:** make the portfolio unmistakably personal while staying inside SIGNAL.

Tasks:

- [ ] Define hero layout and portrait crop.
- [ ] Audit and optimize portrait assets.
- [ ] Build the hero signal field from CSS/SVG first.
- [ ] Implement type hierarchy, spacing and responsive composition.
- [ ] Build proof strip and section index.
- [ ] Validate Dark / Light / System.
- [ ] Verify the hero remains legible without animation.

**Exit criteria:** the first viewport is memorable, human, fast and understandable without JavaScript animation.

### Phase 3 — Selected work and case studies

**Goal:** turn project evidence into the central story.

Tasks:

- [ ] Implement typed project data.
- [ ] Build the featured project layout.
- [ ] Create case-study content for TarraPOS, Twistloom and SIGNAL site.
- [ ] Add Dhikr Counter and selected professional work where verified.
- [ ] Add compact archive categories if the verified inventory justifies them.
- [ ] Add responsive media and source links.
- [ ] Clearly label personal ownership versus professional/team contribution.
- [ ] Add simplified architecture diagrams only where they explain a difficult decision.

**Exit criteria:** every project card and story has an accurate description, role, status, stack and link state.

### Phase 4 — Engineering identity and career narrative

**Goal:** demonstrate depth beyond project names and technology badges.

Tasks:

- [ ] Build the engineering disciplines section.
- [ ] Build grouped stack taxonomy with maturity labels.
- [ ] Feature Nuxt, SvelteKit and Hono RPC in the modern stack narrative.
- [ ] Build the career timeline.
- [ ] Add verified education and selected credentials.
- [ ] Add approved testimonials.
- [ ] Add clear contact actions.

**Exit criteria:** a technical reader understands both breadth and the areas of strongest current focus; a non-technical reader can still understand the value.

### Phase 5 — Scroll choreography and visual polish

**Goal:** add signature motion after content and layout are stable.

Tasks:

- [ ] Implement one hero entrance sequence.
- [ ] Add subtle portrait and background parallax.
- [ ] Implement the selected-work pinned sequence for capable desktop viewports.
- [ ] Provide natural mobile fallback.
- [ ] Add the career timeline progress animation.
- [ ] Add restrained card hover spotlight / tilt for fine pointers.
- [ ] Add section reveal choreography.
- [ ] Add reduced-motion final-state behavior.
- [ ] Verify animation cleanup on route change.
- [ ] Tune timing with the existing motion tokens.

**Exit criteria:** every animated moment helps tell the story, does not block navigation and has a complete static/touch alternative.

### Phase 6 — Production quality, SEO and launch

**Goal:** make the experience dependable and publication-ready.

Tasks:

- [ ] Run Nuxt typecheck and production build.
- [ ] Run static generation / prerender.
- [ ] Run SEO, i18n, theme and Agent regression checks.
- [ ] Validate Person / ProfilePage structured data.
- [ ] Inspect page output with JavaScript disabled or blocked.
- [ ] Run responsive visual QA at all target dimensions.
- [ ] Test keyboard-only navigation and screen-reader labels.
- [ ] Test reduced motion.
- [ ] Test theme switching and locale switching while on the profile route.
- [ ] Test all external links, email action and downloads.
- [ ] Run Lighthouse on mobile and desktop.
- [ ] Review Core Web Vitals and image payloads.
- [ ] Confirm the site's sticky header and footer match other routes.
- [ ] Review project facts, testimonials and public claims one final time.
- [ ] Update this roadmap with any intentional architectural deviations.

**Exit criteria:** no broken route, shell regression, unsupported claim, inaccessible interaction or major performance issue remains.

---

## 12. Quality rubric — Awwwards ambition

Evaluate the page across four practical dimensions. A strong result must be balanced; excellence in animation cannot compensate for confusing content or poor mobile usability.

### Design

- The personal hero has a recognizable art direction.
- Typography and imagery feel intentionally composed.
- The page remains within SIGNAL's color, type and geometry system.
- Work presentation is visually rich without becoming a grid of identical cards.
- Dark and Light both feel designed, not mechanically inverted.

### Creativity

- The personal signal field is a coherent visual concept.
- The portrait, project stories and timeline connect through a shared visual language.
- The pinned work sequence creates one memorable interaction.
- Motion is authored for the content rather than copied from a template.
- The page does not imitate another brand or award-winning site wholesale.

### Usability

- Visitors understand the role and current work quickly.
- Shared navigation and footer work exactly as expected.
- Project roles, statuses and destinations are clear.
- Mobile works naturally without forced pinning.
- Keyboard and touch interactions are complete.
- Reduced-motion mode is not a degraded or broken page.

### Content

- The portfolio has a clear first-person story.
- Featured case studies explain challenge, role, decisions and outcome.
- Technical depth is explained in product terms.
- Metrics, dates, testimonials and project roles are verifiable.
- The career narrative and stack reflect the current professional identity.

### Technical craft

- SSR/prerender content remains crawlable.
- Images are optimized and have intrinsic dimensions.
- Motion is scoped, cleaned up and does not hijack scrolling.
- Core Web Vitals meet good thresholds in field data.
- No unnecessary new dependencies or duplicate rendering systems are introduced.
- Browser failures and reduced-motion preferences preserve a complete experience.

Awwwards references for the quality bar:
- [Awwwards — Mobile Excellence Guidelines](https://www.awwwards.com/mobile-excellence-guidelines.pdf)
- [Awwwards — The Need for Speed](https://www.awwwards.com/brainfood-mobile-performance-vol3.pdf)

These are references for craft and usability, not a promise of a particular award result.

---

## 13. Risks and anti-patterns

| Risk / anti-pattern | Why it hurts | Better direction |
|---|---|---|
| Copying the company homepage hero | Makes the personal page feel like a duplicate route | Use portrait-led editorial composition with SIGNAL visual grammar |
| Overusing particles / WebGL | Competes with work and harms mobile performance | One restrained field or CSS/SVG fallback |
| Multiple pinned sections | Makes scrolling feel controlled by the site rather than the visitor | One signature pinned work moment, desktop only |
| Typewriter role text | Delays comprehension and can be tiring for assistive technology | Static, direct positioning |
| Endless logo marquee | Adds motion but little proof | Grouped stack taxonomy with context |
| Vanity statistics | Reduces trust when definitions or sources are unclear | Only publish verifiable metrics |
| Treating every project as owned | Misattributes team/client work | Explicit relationship and role metadata |
| A huge masonry archive | Makes hierarchy and story unclear | Curated featured work plus a compact archive |
| Hover-only interactions | Fails on touch and keyboard | Visible static state plus focus-visible feedback |
| Separate portfolio theme | Breaks the unified company experience | Reuse existing semantic theme tokens |
| Rebuilding header/footer | Creates inconsistent chrome and future maintenance | Compose existing shared components |
| New animation dependency | Increases bundle and ownership complexity | Use existing GSAP / CSS / Three.js architecture |
| Overcomplicated contact form | Adds backend, validation and spam surface without need | Verified email and professional profile links |
| Publishing confidential client work | Creates trust and legal risk | Sanitized summary and approved assets only |

---

## 14. Release acceptance checklist

### Route and shell
- [ ] English route is exactly /@txufiknr.
- [ ] Indonesian route is available as /id/@txufiknr.
- [ ] Locale switcher stays on the equivalent portfolio route.
- [ ] Existing sticky header, theme switcher, language selector and footer are reused.
- [ ] Header anchors land on meaningful portfolio sections.
- [ ] No duplicate profile-only header or footer exists.

### Content
- [ ] Hero identifies Taufik and current role without animation.
- [ ] Current founder-led products are prioritized.
- [ ] Every featured project has accurate role, status and links.
- [ ] Nuxt, SvelteKit and Hono RPC appear in the appropriate stack context.
- [ ] Technologies are labeled according to actual implementation maturity.
- [ ] Career dates, education and credentials are verified.
- [ ] Testimonials are sourced and approved.
- [ ] Numeric claims have definitions and evidence.
- [ ] No employer/client confidential information is disclosed.

### Design and motion
- [ ] The page feels like SIGNAL but has a distinct personal composition.
- [ ] Portrait and real project imagery are the main visual proof.
- [ ] Scroll choreography is deliberate and not excessive.
- [ ] Only one desktop pinned work sequence exists.
- [ ] Mobile uses natural vertical flow.
- [ ] Parallax is subtle and disabled for reduced-motion users.
- [ ] All essential copy remains visible without animation.
- [ ] Dark, Light and System themes are coherent.

### Accessibility and performance
- [ ] Keyboard navigation works end-to-end.
- [ ] Focus indicators are visible.
- [ ] Screen-reader names and image alternatives are meaningful.
- [ ] Reduced-motion mode is complete.
- [ ] No hover-only content or autoplay audio/video.
- [ ] No horizontal overflow at compact widths.
- [ ] LCP / INP / CLS targets are measured and reviewed.
- [ ] WebGL is optional and has a static fallback.
- [ ] All GSAP contexts, listeners and observers are cleaned up.

### Engineering and release
- [ ] Typecheck passes.
- [ ] Production build passes.
- [ ] Static generation includes both localized routes.
- [ ] SEO validation passes.
- [ ] i18n validation passes.
- [ ] Theme regression checks pass.
- [ ] Browser back/forward and route transitions work.
- [ ] External links and contact action are verified.
- [ ] Documentation reflects the final implementation.

---

## 15. Source audit — legacy portfolio repository

Reference repository: [txufiknr/txufiknr.github.io](https://github.com/txufiknr/txufiknr.github.io)

The old portfolio is valuable as a source of content, project history, assets and interaction experiments. It should be treated as an archive to curate, not a visual or technical specification to copy verbatim.

### Files reviewed

| Legacy source | Useful material | Caution |
|---|---|---|
| [README.md](https://github.com/txufiknr/txufiknr.github.io/blob/master/README.md) | Previous content structure: hero, stack marquee, stats, portfolio cards, skill groups, testimonials and contact | Old Codex-inspired visual direction should not be carried forward as the new brand concept |
| [llms.txt](https://github.com/txufiknr/txufiknr.github.io/blob/master/llms.txt) | Professional summary, technical expertise, project groups, experience, education, certifications and public profile links | Last updated April 2026; company naming and career details require reconciliation |
| [index.html](https://github.com/txufiknr/txufiknr.github.io/blob/master/index.html) | Current-era project names, project summaries, categories, links, tech groups, testimonials and legacy stats | Some entries may be stale or have unclear ownership |
| [index.php](https://github.com/txufiknr/txufiknr.github.io/blob/master/index.php) | Older PHP/i18n implementation, earlier portfolio content, role/education data and profile metadata | Historical implementation only; do not port PHP routing or old SEO logic |
| [UI_FEATURES_GUIDE.md](https://github.com/txufiknr/txufiknr.github.io/blob/master/UI_FEATURES_GUIDE.md) | Spotlight borders, 3D tilt, animated highlights, counters, carousel, parallax, sticky filters and progressive CSS animations | Re-evaluate each effect against current performance, accessibility and SIGNAL motion ownership |
| [schema.php](https://github.com/txufiknr/txufiknr.github.io/blob/master/schema.php) | Legacy Person / website schema concepts | Rebuild with current Nuxt head / JSON-LD conventions; verify every property |

### Legacy interaction ideas worth selectively reusing

- Spotlight border lighting on project media.
- Small perspective tilt for desktop cards.
- Soft blur-to-focus reveal for a limited number of elements.
- A verified counter that animates once.
- Section entrance staggering.
- A compact sticky/filter control only if the archive needs it.
- Native scroll-driven CSS effects as progressive enhancement where browser support is sufficient.

Avoid reproducing all legacy effects at once. The old site already experimented with animated marquees, floating boxes, particles, typewriter content, scroll animations and filters. The new page should select only the interactions that reinforce the personal narrative.

### Legacy content facts to reconcile before publishing

- The old profile claims 50+ completed projects, 15 programming languages, 9 years of experience and 10 AI/LLM providers. Recalculate or remove these values.
- The old llms.txt lists TARRA Co as 2024–present; reconcile with the current TARRA Soft timeline and public identity.
- The old llms.txt lists J-Tech Solusindo as 2016–2019, while the old PHP code defines 2017 as the start year used for experience calculations.
- The old llms.txt lists Nurosoft Consulting as 2019–2026. Use the verified end date and exact role from the current CV.
- Confirm current Play Store / App Store availability for each old mobile project.
- Confirm whether older client/employer projects can be publicly described and whether the screenshot assets are approved for reuse.
- Re-verify testimonials, names, titles and source links.

The new page should favor current, verifiable work over the volume of the legacy archive.

---

## 16. Related source-of-truth documents

The portfolio is governed by these existing documents:

1. [DESIGN.md](../../DESIGN.md) — visual principles, typography, color, component geometry, motion and QA.
2. [ARCHITECTURE.md](../../ARCHITECTURE.md) — Nuxt structure, rendering, GSAP/ScrollTrigger ownership, Three.js lifecycle, responsive behavior and performance constraints.
3. [CREATIVE-DIRECTION.md](../CREATIVE-DIRECTION.md) — SIGNAL's concept, palette, hero direction and motion principles.
4. [SEO_ROADMAP.md](./SEO_ROADMAP.md) — metadata, canonical URLs, structured data, sitemap and SEO validation.
5. [MULTILINGUAL_SEO_ROADMAP.md](./MULTILINGUAL_SEO_ROADMAP.md) — localization, language alternates, route strategy and multilingual SEO.
6. [THEME_SYSTEM_ROADMAP.md](./THEME_SYSTEM_ROADMAP.md) — Dark / Light / System preference behavior.
7. [HUMAN_AGENT_EXPERIENCE_ROADMAP.md](./HUMAN_AGENT_EXPERIENCE_ROADMAP.md) — shared Human / Agent company experience.

When this document and a source-of-truth document appear to conflict, preserve the shared site-wide contract and update this roadmap to reflect the reason for any intentional route-specific behavior. Do not fork the TARRA Soft design system for the portfolio.

---

## 17. Current implementation snapshot

The first implementation increment is being developed in [PR #12](https://github.com/txufiknr/TARRA-Soft/pull/12) on `feat/personal-portfolio`. This is an implementation checkpoint, not a claim that every roadmap phase is complete.

### Implemented in the current branch

- [x] Bilingual Nuxt route mapping for `/@txufiknr` and `/id/@txufiknr`.
- [x] Reuse the shared sticky SIGNAL header, theme/language controls, and footer.
- [x] Map the shared header anchors to meaningful portfolio sections.
- [x] Build the portrait-led hero, proof strip, project showcase, engineering disciplines, stack taxonomy, career journey, principles, and contact section.
- [x] Feature TarraPOS, Twistloom, the SIGNAL site, and Dhikr Counter as the initial curated project set.
- [x] Distinguish production experience from current TarraPOS architecture work (including SvelteKit and Hono RPC).
- [x] Add responsive SIGNAL styling and CSS project visual studies; the visual studies are illustrative, not real product screenshots.
- [x] Add progressive GSAP reveals, low-amplitude portrait parallax, and timeline progress.
- [x] Add one desktop-only pinned selected-work sequence for fine-pointer viewports; keep a normal vertical sequence on smaller/touch viewports.
- [x] Disable the pinned sequence and other motion initialization when reduced motion is requested.
- [x] Add localized page metadata, Person / ProfilePage structured data, social artwork, and profile sitemap entries with reciprocal alternates.
- [x] Add automated CI checks for localized routes, SEO, sitemap, theme bootstrapping, content, and the portfolio motion contract.

### Remaining before declaring the portfolio complete

- [ ] Perform browser-based visual QA for both themes, both locales, the sticky header, the pinned sequence, and mobile fallback.
- [ ] Migrate the portrait into a first-party optimized asset after confirming the desired source image; the current branch references the public legacy portrait asset as a temporary source.
- [ ] Replace CSS project visual studies with approved, current product screenshots or real recordings where available.
- [ ] Expand the featured project summaries into deeper case-study narratives once role, architecture, outcomes, and public evidence are verified.
- [ ] Reconcile earlier career dates and organization naming before adding historical roles beyond the currently listed Nurosoft / TARRA Soft entries.
- [ ] Add education, credentials, and testimonials only after checking the authoritative source material and republishing permissions.
- [ ] Run Lighthouse / Core Web Vitals and accessibility checks on a deployed preview and a mid-range mobile device.

The first implementation deliberately keeps content visible without JavaScript and avoids publishing unverified legacy metrics, testimonials, certificates, or client work. Complete the remaining evidence and browser-QA tasks before considering the portfolio production-ready.

---

## 18. Change log

| Date | Change |
|---|---|
| 2026-12-04 | Initial personal portfolio roadmap authored. Defines the /@txufiknr route, SIGNAL-aligned art direction, content strategy, legacy portfolio audit, Nuxt architecture, motion system, implementation phases and release acceptance criteria. |
| 2026-12-04 | Began the implementation sequence with the bilingual profile route, shared shell composition, curated project content, stack maturity labels, responsive SIGNAL styling, progressive motion, structured data, prerendering and automated checks. |
