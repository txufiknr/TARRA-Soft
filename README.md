# TARRA Soft — SIGNAL

The corporate brand website for TARRA Soft, built around **SIGNAL**: a cinematic, experimental technology-studio experience with a GPU-driven particle field and the folded TARRA ribbon as its visual signature.

This repository is intentionally a **brand and company-profile site**, not a product application. Product-specific positioning, conversion journeys, and SEO content belong on the respective product websites (for example, TarraPOS).

## Technology stack

Versions below are the declared package baselines in `package.json`; dependency ranges use semver.

| Area | Technology | Role |
|---|---|---|
| Application framework | Nuxt 4 (`^4.7.1`) | Routing, SSR, SEO metadata, static generation, lifecycle |
| UI runtime | Vue 3 (`^3.5.25`) | Semantic page and component composition |
| Internationalization | `@nuxtjs/i18n` (`^10.7.0`) | Locale routing, lazy messages, language switching and SEO head metadata |
| Language | TypeScript (`^5.9.3`) | Strict application and scene code |
| 3D / WebGL | Three.js (`^0.187.0`) | The unified hero scene, mesh geometry, renderer and GPU points |
| GPU effects | GLSL through Three.js `ShaderMaterial` hooks | Particle flow, pointer displacement, ribbon deformation |
| DOM choreography | GSAP (`^3.15.1`) | Hero entrance, staggered reveals and scroll-linked motion |
| Scroll animation | GSAP ScrollTrigger | Scroll progress and reveal triggers |
| UI transitions | CSS transitions and Vue/Nuxt page transitions | Small interface feedback and route changes |
| Motion API | Web Animations API (WAAPI) | Available for focused, cancellable micro-interactions; not a required runtime dependency |
| Styling | Modular CSS | Design tokens, component surfaces, responsive layouts and reduced-motion rules |
| Type checking | vue-tsc (`^3.3.14`) | Vue SFC and TypeScript checking |
| Static output | Nitro prerendering | Pre-rendered routes under `.output/public` |
| CI | GitHub Actions | Dependency install, typecheck and static generation |

### Runtime requirements

- Node.js **20.19 or newer**; CI currently uses Node.js 22.
- npm.
- A browser with WebGL support for the full hero scene. The semantic website and static ribbon fallback remain available when WebGL cannot initialize.

There is no application backend, database, authentication layer, product API, or content-management system in this repository.

## Get started

~~~bash
npm install
npm run dev
~~~

Open [http://localhost:3000](http://localhost:3000).

### Validate and build

~~~bash
npm run typecheck
npm run build
npm run generate
npm run preview
~~~

- `npm run typecheck` runs `nuxt typecheck`.
- `npm run build` creates the production Nuxt/Nitro output.
- `npm run generate` prerenders the public site routes into `.output/public`.
- `npm run preview` serves the generated Nuxt output locally.

Use the static output for static hosting. If deploying the server build instead, use the Nitro output expected by the chosen hosting adapter.

## Routes

| Route | Purpose | Indexing |
|---|---|---|
| `/` | Primary SIGNAL company profile (English) | Indexable |
| `/id` | Primary SIGNAL company profile (Bahasa Indonesia) | Indexable |
| `/agent` | Concise English company brief for people and AI agents | `noindex,follow` |
| `/id/agent` | Concise Bahasa Indonesia company brief for people and AI agents | `noindex,follow` |
| `/concepts/afterimage` | Alternate editorial concept retained for comparison | `noindex,follow` |

## Repository map

~~~text
app/
  app.vue
  layouts/
    default.vue
  pages/
    index.vue
    agent.vue
    concepts/
      afterimage.vue
  components/
    brand/
      BrandMark.vue
    layout/
      SiteHeader.vue
    LanguageSwitcher.vue
    scenes/
      HeroVisualScene.vue
    sections/
      HeroSection.vue
      SignalSection.vue
      CapabilitiesSection.vue
      EcosystemSection.vue
      BeliefsSection.vue
      ContactSection.vue
      SiteFooter.vue
  assets/
    css/
      main.css
      tokens.css
      base.css
      header.css
      hero.css
      sections.css
      responsive.css
      afterimage.css
      agent.css
      motion.css
  plugins/
    motion-preference.client.ts

i18n/
  locales/
    en.json
    id.json

scripts/
  check-seo.mjs
  check-i18n.mjs
  check-agent.mjs

creative/
  engine/
    motion-bus.ts
    pointer-input.ts
  geometries/
    tarra-ribbon.ts
  motion/
    tokens.ts
  scenes/
    hero-particles.ts

docs/
  COMPANY_FACTS.md
  roadmap/
    SEO_ROADMAP.md
    MULTILINGUAL_SEO_ROADMAP.md
    HUMAN_AGENT_EXPERIENCE_ROADMAP.md
  CREATIVE-DIRECTION.md
ARCHITECTURE.md
~~~

See [ARCHITECTURE.md](./ARCHITECTURE.md) for component boundaries, the motion data flow, WebGL lifecycle, responsive rules, and extension guidelines.

## SIGNAL at a glance

- The site content is rendered as normal Vue/HTML. Headings, navigation, product links and copy do not depend on WebGL.
- The hero's ambient particles and 3D ribbon are composed in **one Three.js scene, one WebGLRenderer, one canvas and one animation loop**.
- Particle positions are generated once and animated in the vertex shader; the CPU does not simulate every particle on every frame.
- GSAP owns DOM choreography. Three.js owns scene rendering. A small typed motion bus connects their normalized hero input and animation state.
- The scene is deferred until after the page mounts, uses an SVG ribbon fallback, caps device pixel ratio, and pauses when not visible.
- Layouts use fluid CSS values and targeted breakpoints rather than relying on one fixed desktop composition.

## Responsive and accessibility principles

- Fluid type, spacing and section gutters use `clamp()` and viewport-aware sizing.
- The layout adapts from compact phones through tablets and desktop ultrawide screens.
- The hero scene scales its particle density, mark size and pixel ratio according to the available viewport.
- Pointer-field interaction is enabled for fine-pointer devices; touch layouts retain the complete visual without requiring hover.
- `prefers-reduced-motion` disables continuous motion and leaves a static, understandable composition.
- Canvas elements are decorative and hidden from assistive technology. All meaningful content stays in semantic HTML.

## Quality checks

The GitHub Actions workflow runs:

1. `npm ci`
2. `npm run typecheck`
3. `npm run generate`
4. `npm run check:seo`
5. `npm run check:i18n`
6. `npm run check:agent`

These CI gates check Vue/TypeScript correctness, route prerendering, generated SEO metadata, locale-message parity, and the Agent route/content contract. They are not a substitute for browser-based visual QA, device testing, accessibility checks, or production Lighthouse measurements.

## SEO configuration

The canonical site origin is centralized in Nuxt runtime configuration:

- `NUXT_PUBLIC_SITE_URL` sets the absolute production origin. It currently defaults to `https://tarra-soft.vercel.app`.
- `NUXT_PUBLIC_SITE_INDEXABLE=true` enables indexing, sitemap entries and the sitemap declaration in robots.txt.
- On Vercel, indexability defaults to enabled only when `VERCEL_ENV=production`. Preview deployments default to `noindex,follow`, remain crawlable so bots can read that directive, and do not advertise a sitemap.
- When moving to a custom domain, change `NUXT_PUBLIC_SITE_URL` in the deployment environment. Canonicals, Open Graph URLs, robots.txt and sitemap URLs derive from the same value.

The English homepage (`/`) and Indonesian homepage (`/id`) use `@nuxtjs/i18n` with `prefix_except_default`. Locale-aware head metadata supplies the document language, self-canonical URLs, reciprocal hreflang links, and Open Graph locale metadata. The Nitro sitemap endpoint publishes both locale URLs with matching `xhtml:link` alternates. The Afterimage concept remains English-only, `noindex,follow`, and excluded from localized routing and the sitemap. The Agent company brief is available at `/agent` and `/id/agent`; both routes are self-canonical, `noindex,follow`, crawlable, and intentionally excluded from hreflang and the XML sitemap.\n\nThe homepage variants include localized Open Graph/X card metadata and Organization/WebSite/WebPage JSON-LD. Agent pages reuse the locale-specific branded share images but do not add a duplicate Organization entity. The branded English share image is `public/og-image.svg`; Indonesian uses `public/og-image-id.svg` so embedded social-card copy matches the selected locale. The generated `/robots.txt` and `/sitemap.xml` are served by Nitro routes and included in static generation.

Validate the generated artifacts with:

~~~bash
NUXT_PUBLIC_SITE_INDEXABLE=true npm run generate
NUXT_PUBLIC_SITE_INDEXABLE=true npm run check:seo
~~~

## Before production launch

- Confirm the Vercel production deployment is attached to the intended canonical hostname and that HTTP/alternate-host redirects are configured.
- Verify the production property in Google Search Console and Bing Webmaster Tools.
- Review the public Organization facts and add official profile URLs only when verified.
- Self-host/preload the display fonts if font loading becomes an LCP bottleneck.
- Review the current npm audit findings (the SEO branch CI install reported 10 existing dependency advisories: 9 moderate and 1 high); assess and remediate them separately without blindly applying breaking upgrades. CI now uses the committed lockfile with `npm ci`.
- Test the one-canvas hero on current Safari, Chrome, Firefox and Edge, including integrated GPUs and WebGL context loss.
- Run Lighthouse and real-device checks at representative phone, tablet, laptop, desktop and ultrawide sizes.

## Design references

The particle treatment is an original implementation informed by the interaction direction in the supplied references, not a source-code or asset copy:

- [DEPT Pioneering](https://preparetopioneer.com/)
- [BRUTE — Wine crafted by the elements](https://patrik-huebner.com/projects/Brute/)
- [Patrik Hübner — Kinetic Light Particles](https://www.patrik-huebner.com/creative-coding/kinetic-light-particles/)

