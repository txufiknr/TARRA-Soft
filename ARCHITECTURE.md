# TARRA Soft — Application & Creative Architecture

> Architecture owner: TARRA Soft SIGNAL
>
> Scope: the public company-profile website and its client-side creative experience. This document describes the current implementation and the constraints new work must preserve.

## 1. Architectural intent

TARRA Soft is the parent-company and technology-studio presence. It should feel expressive, experimental and visually ambitious while remaining technically disciplined.

The website has two distinct jobs:

1. Deliver a fast, crawlable, semantic company story.
2. Layer a high-quality interactive visual experience over that content after the initial page render.

The experience is deliberately not optimized like a conversion-heavy product landing page. Product destinations such as TarraPOS own their detailed product SEO, conversion funnels, feature explanations and operational documentation. This site should communicate the parent studio, its disciplines, principles and product ecosystem.

### Non-negotiable principles

1. **Content before effects.** All important copy and navigation must exist as semantic HTML without WebGL.
2. **Enhancement, not dependency.** The canvas may fail, be deferred, or be disabled; the page must remain usable.
3. **One hero renderer.** The ribbon and particle field share one WebGLRenderer, canvas, scene and animation loop. Do not create a separate renderer for every decorative layer.
4. **One DOM animation owner.** GSAP owns page choreography and scroll-driven DOM animation. Do not introduce a second competing timeline system.
5. **GPU for per-particle work.** Particle positions are generated on the CPU once; continuous flow and pointer forces are calculated in GLSL.
6. **One shared input path.** Pointer coordinates are normalized once and published through the motion bus. Scene components must not attach duplicate global pointer listeners.
7. **Responsive by construction.** Type, spacing, geometry density, scene scale and pixel ratio adapt to the viewport.
8. **Respect the device.** Pause invisible scenes, stop continuous animation for reduced-motion preferences, cap pixel ratio, dispose GPU resources.
9. **No unnecessary abstraction.** Keep simple page content in section components. Introduce a generic section framework, global animation plugin or state library only when a second real use case justifies it.

## 2. Established technology stack

The declared versions below are package baselines/ranges from `package.json`.

| Layer | Technology | Current responsibility |
|---|---|---|
| Framework | Nuxt 4 (`^4.7.1`) | Application shell, routing, SSR, metadata, prerender |
| UI | Vue 3 (`^3.5.25`) | Declarative, semantic component rendering |
| Language | TypeScript (`^5.9.3`) | Strict code across application and creative systems |
| 3D runtime | Three.js (`^0.187.0`) | Hero renderer, ribbon surfaces, ambient point cloud |
| Shader layer | GLSL / Three.js ShaderMaterial | Particle movement and pointer influence |
| Motion orchestration | GSAP (`^3.15.1`) | Entrance choreography and scroll-linked DOM motion |
| Scroll plugin | GSAP ScrollTrigger | Reveal triggers and normalized scroll progress |
| UI transitions | CSS + Vue/Nuxt page transition | Interface feedback and route transitions |
| Type validation | vue-tsc (`^3.3.14`) | Vue SFC type checking |
| Static output | Nitro prerendering | Static route generation |
| CI | GitHub Actions | Install, typecheck, prerender |

There is no runtime backend, database, authentication, content API, physics engine or external UI component library in the current site.

### Why this combination

- Nuxt/Vue gives the corporate page routing, metadata and server-rendered content without making the page a client-only application.
- GSAP is used where coordinated sequencing, stagger, timeline labels or ScrollTrigger provide real value.
- Three.js is used for the signature 3D/particle scene. It is not used for ordinary cards, layout, buttons or typography.
- CSS owns hover, focus, simple transitions and responsive layout. WAAPI is available for small isolated interactions when its explicit playback/cancellation model is useful; it is not a second global choreography engine.
- No physics dependency is needed for the current cursor-reactive particle field. The displacement is computed in a shader rather than simulated as hundreds or thousands of CPU-side rigid bodies.

## 3. Internal structure

~~~text
.
├── app/
│   ├── app.vue
│   ├── layouts/
│   │   └── default.vue
│   ├── pages/
│   │   ├── index.vue
│   │   └── concepts/
│   │       └── afterimage.vue
│   ├── components/
│   │   ├── brand/
│   │   │   └── BrandMark.vue
│   │   ├── layout/
│   │   │   └── SiteHeader.vue
│   │   ├── scenes/
│   │   │   └── HeroVisualScene.vue
│   │   └── sections/
│   │       ├── HeroSection.vue
│   │       ├── SignalSection.vue
│   │       ├── CapabilitiesSection.vue
│   │       ├── EcosystemSection.vue
│   │       ├── BeliefsSection.vue
│   │       ├── ContactSection.vue
│   │       └── SiteFooter.vue
│   ├── assets/
│   │   └── css/
│   │       ├── main.css
│   │       ├── tokens.css
│   │       ├── base.css
│   │       ├── header.css
│   │       ├── hero.css
│   │       ├── sections.css
│   │       ├── responsive.css
│   │       ├── afterimage.css
│   │       └── motion.css
│   └── plugins/
│       └── motion-preference.client.ts
├── creative/
│   ├── engine/
│   │   ├── motion-bus.ts
│   │   └── pointer-input.ts
│   ├── geometries/
│   │   └── tarra-ribbon.ts
│   ├── motion/
│   │   └── tokens.ts
│   └── scenes/
│       └── hero-particles.ts
├── docs/
│   └── CREATIVE-DIRECTION.md
├── ARCHITECTURE.md
├── nuxt.config.ts
└── package.json
~~~

### Folder ownership

| Location | Put here | Do not put here |
|---|---|---|
| `app/pages` | Route composition, page SEO, page-level orchestration | Large shader or mesh implementation |
| `app/components/sections` | Semantic sections and content layout | WebGL resource lifecycle |
| `app/components/brand` | Brand lockups and marks | Site navigation or global state |
| `app/components/layout` | Shared navigation and page chrome | Product-specific UI |
| `app/components/scenes` | Vue lifecycle wrappers for a rendered visual scene | Reusable geometry definitions |
| `app/assets/css` | Design tokens, site surfaces and responsive styling | Inline copies of the same media rules |
| `creative/engine` | Motion state, normalized input and runtime coordination | Page copy or Vue template markup |
| `creative/geometries` | Reusable mesh path/geometry construction | DOM interaction |
| `creative/motion` | Durations, easing and stagger tokens | Arbitrary one-off application state |
| `creative/scenes` | Scene-specific shader and geometry helpers | Nuxt routing or page SEO |

The page owns the narrative and its metadata. Section components own the visual/content boundaries. The scene wrapper owns browser resources. The `creative` modules own reusable scene logic independent from Vue.

### Page composition

- `app/pages/index.vue` is the page orchestrator. It imports section components, sets page metadata, mounts pointer input and coordinates GSAP.
- `HeroSection.vue` composes the header and hero content.
- `HeroVisualScene.vue` is the only WebGL scene wrapper.
- The other sections remain ordinary semantic Vue components. They are not rendered through a custom section framework.
- `/concepts/afterimage` is isolated as a route and remains `noindex,follow`.

## 4. Rendering and hydration model

### Server/static path

Nuxt renders the page structure, text, links, headings and metadata. The browser receives usable content before any Three.js renderer is initialized.

The initial visual composition consists of:

- the dark page background, grid and CSS glows;
- the SVG fallback for the TARRA ribbon;
- the normal semantic content and navigation.

The particle canvas is decorative and has no content needed by search engines or assistive technology.

### Client enhancement path

1. Vue hydrates the route.
2. The client motion-preference plugin records `prefers-reduced-motion` on the document root.
3. The homepage binds the shared pointer-input controller to the hero. It attaches the actual listener only while a fine pointer is available and reduced motion is not requested; both media-query changes are observed while the page remains open.
4. GSAP and ScrollTrigger are dynamically imported after mount.
5. The hero scene wrapper waits briefly after mount before dynamically importing Three.js.
6. The scene creates one renderer, one camera, one scene, ribbon meshes, orbital decoration and the particle point cloud.
7. Once the WebGL renderer succeeds, the canvas fades in and the SVG ribbon fallback fades away.
8. If WebGL cannot initialize or the context is lost, the fallback remains visible.

This means neither Three.js nor GSAP is required to render the meaningful page structure.

## 5. Hero scene architecture

### One renderer, one canvas

The hero scene intentionally combines the ribbon and ambient particle field:

- one `THREE.WebGLRenderer`;
- one `THREE.Scene`;
- one camera;
- one canvas element;
- one animation loop;
- one resize/visibility/reduced-motion lifecycle;
- one set of cleanup responsibilities.

The scene wrapper is `app/components/scenes/HeroVisualScene.vue`. Do not add a second WebGL canvas for another decorative hero layer. Extend the scene by adding a mesh/points layer to the existing scene and sharing its uniforms/lifecycle.

### Scene layers

| Layer | Implementation | Behavior |
|---|---|---|
| Ambient particle field | `THREE.Points` + custom ShaderMaterial | Flowing violet/blue points that respond to cursor position |
| TARRA top ribbon | Extruded Bézier shape | Primary folded brand silhouette |
| TARRA rear fold | Extruded Bézier shape | Dark depth/fold surface |
| TARRA front fold | Extruded Bézier shape | Violet-to-blue front fold |
| Orbital rings | `TorusGeometry` | Slow low-contrast orbital detail |
| Ribbon deformation | Shader uniforms injected into mesh material | Small time/pointer surface response |
| Fallback | SVG | Static ribbon if WebGL is unavailable |

The ribbon geometry is defined in `creative/geometries/tarra-ribbon.ts`. The hero particle point attributes and shader material are defined in `creative/scenes/hero-particles.ts`.

### Particle generation and GPU behavior

Particle positions, sizes, phases, alpha and color attributes are generated once when the geometry is created. The vertex shader performs:

- low-amplitude time-based flow;
- cursor-distance evaluation;
- radial repulsion around the pointer;
- a restrained tangential curl;
- point-size modulation.

No JavaScript loop updates thousands of vertex positions every frame. The CPU updates only a small set of uniforms (time, pointer, active strength, aspect and pixel ratio); the GPU evaluates each particle.

The field is deliberately atmospheric rather than a rigid-body physics simulation. It does not use cannon.js or a per-particle collision engine.

### Pointer feel

The pointer influence is localized and smooth. It should feel like the cursor is disturbing a fluid field rather than dragging a rigid cluster.

The response is constrained to the hero scene. Do not add a global cursor takeover, custom cursor, scroll hijacking or high-force particle explosion without a clear creative reason.

### External visual references

The supplied references are visual/interaction inspiration, not source-code dependencies or an instruction to clone assets.

- [DEPT Pioneering](https://preparetopioneer.com/) — user-supplied reference for the immersive WebGL particle treatment.
- [BRUTE — Wine crafted by the elements](https://patrik-huebner.com/projects/Brute/) — its project page describes a weather-driven simulation and click/drag 3D rotation.
- [Kinetic Light Particles](https://www.patrik-huebner.com/creative-coding/kinetic-light-particles/) — Patrik Hübner describes an interactive Three.js/WebGL particle installation using cannon.js.

SIGNAL takes the useful interaction principle (a visual field responds to the visitor) and implements it with a shader-based displacement field, rather than porting the reference sites' proprietary code or duplicating their full simulation mechanics.

## 6. Motion architecture

### Three motion owners

| Motion layer | Owner | Use it for |
|---|---|---|
| Micro interaction | CSS; WAAPI when specifically justified | Hover, focus, short state transitions, small isolated playback |
| DOM choreography | GSAP + ScrollTrigger | Hero intro timeline, text/card reveals, scroll-linked transforms |
| Scene animation | Three.js render loop + GLSL | Particle flow, cursor influence, ribbon deformation and orbital scene motion |

These layers must not compete for the same transform or opacity property on the same element. Assign one owner to each animated property.

### Motion bus

`creative/engine/motion-bus.ts` is a small imperative state snapshot. The page/input layer writes normalized intent values; the Three.js render loop reads the snapshot when it draws each frame. It deliberately does not use Vue reactivity, subscription fan-out, or frame-rate component updates.

Current state:

| Property | Range | Writer | Consumers |
|---|---:|---|---|
| `heroIntro` | 0–1 | GSAP hero timeline | Ribbon assembly |
| `scrollProgress` | 0–1 | ScrollTrigger | Ribbon pose and orbit response |
| `pointerX` | -1–1 | Hero pointer binder | Particle shader and ribbon pose |
| `pointerY` | -1–1 | Hero pointer binder | Particle shader and ribbon pose |
| `pointerActive` | 0–1 | Hero pointer binder | Pointer force/response strength |

The bus transports intent and normalized values as a mutable snapshot. It is not an event log, subscription system, application store, or general-purpose state-management library.

### Pointer input

`creative/engine/pointer-input.ts` attaches one passive pointer listener to the hero element for `(hover: hover) and (pointer: fine)` devices.

- Coordinates are normalized to -1..1 relative to the hero rectangle.
- Leaving the hero deactivates the force; scene-side smoothing returns the field to rest.
- No canvas owns its own window-level pointer listener.
- Touch devices do not depend on hover behavior; their particle field remains animated unless reduced motion is requested.

If additional hero layers need cursor data, read the motion bus. Do not attach another pointer listener.

### GSAP orchestration

`app/pages/index.vue` dynamically imports GSAP and ScrollTrigger on mount.

The current timeline coordinates:

1. the eyebrow/kicker entrance;
2. the split headline entrance;
3. the supporting copy and calls to action;
4. the normalized `heroIntro` progress sent to the motion bus.

ScrollTrigger then:
- reveals elements marked `data-reveal` once as they enter the viewport;
- publishes progress through the SIGNAL narrative section;
- drives the orbit's small scroll-linked adjustment.

GSAP is scoped with `gsap.context()` and reverted when the page unmounts.

### Shared motion tokens

`creative/motion/tokens.ts` is the source of truth for reusable duration, easing and stagger values. Use these tokens for recurring choreography. One-off values are acceptable where a sequence is genuinely unique, but do not scatter duplicate design tokens across components.

## 7. Scene lifecycle and performance controls

The scene lifecycle is owned by `HeroVisualScene.vue`.

| Concern | Current behavior |
|---|---|
| Deferral | WebGL setup begins after the component mounts and a short delay |
| Dynamic loading | Three.js is dynamically imported on the client |
| Canvas DPR | Capped at 1.35 desktop and 1.05 on narrow screens |
| Particle count | Area-derived, minimum 900, maximum 4,600 |
| Resize rebuild | Particle geometry is rebuilt only when estimated count changes by at least 180 |
| Offscreen | IntersectionObserver stops the continuous loop when hero is not visible |
| Background tab | `visibilitychange` stops the render loop |
| Reduced motion | Continuous render loop stops; the scene draws a static frame |
| WebGL failure | SVG ribbon fallback remains visible |
| Context loss | Render loop pauses and the fallback is restored |
| Teardown | Observers/listeners, geometries, materials and renderer are disposed |

### Performance rules

1. Do not update particle attributes on the CPU per frame.
2. Do not create geometries/materials in the render loop.
3. Reuse the shared renderer and motion bus.
4. Cap pixel ratio; avoid full-device-resolution rendering on mobile.
5. Pause render loops when hidden or outside the viewport.
6. Dispose all GPU resources on unmount.
7. Keep scene effects decorative; do not block interaction or hide copy.
8. Avoid excessive full-screen blur layers and large numbers of independently animated DOM elements.
9. Measure on actual mid-tier mobile devices; a desktop GPU score is not representative.

The current particle count and DPR caps are defaults, not a promise that every device will sustain a fixed frame rate. Validate with browser performance tools and real hardware.

## 8. Responsive layout and scene adaptation

The page is designed for narrow phones through ultrawide desktop viewports. The layout does not assume one fixed canvas composition or desktop-only hover.

### Responsive strategy

- Use `clamp()` for type, gutters and flexible spacing.
- Use grid/flex layouts that change column count at content-driven breakpoints.
- Use `100svh` where the hero must account for mobile browser chrome.
- Allow the hero's content to reflow independently from the decorative scene.
- Scale/crop the ribbon composition separately from the copy.
- Recalculate camera aspect, mark scale and particle density through ResizeObserver.
- Reduce DPR and point count on compact devices.
- Disable pointer attraction when a fine pointer is not available.

### Breakpoint map

The current stylesheet uses these thresholds:

| Threshold | Main purpose |
|---:|---|
| 1440px and above | Spacious desktop/ultrawide typography and section gutters |
| 1100px | Two-column capability layout and narrower section gutters |
| 900px | Hide desktop navigation before the header becomes crowded |
| 760px | Phone/tablet hero composition, stacked product feature and compact navigation |
| 420px | Small-phone hero spacing and full-width primary action |
| 390px | Single-column capability cards on narrow phones |
| 340px | Very compact header, hero and section gutters |
| 720px max-height on desktop | Short landscape viewport adjustment |

Breakpoints are not intended as device labels. Fluid CSS should do most of the work between them.

### Responsive QA matrix

Before release, inspect at least:

- 320×640 and 360×800 compact phones;
- 390×844 and 430×932 modern phones;
- 768×1024 tablet portrait;
- 1024×768 tablet/compact laptop landscape;
- 1280×800 laptop;
- 1440×900 desktop;
- 1920×1080 and 2560×1440 large desktop.

Verify no horizontal overflow, clipped navigation, unreadable metadata, overlapping hero copy, scene intrusion into text, undersized touch targets or lost primary CTA.

## 9. Accessibility and progressive enhancement

- The main page has one clear H1 and meaningful section headings.
- The navigation uses a labelled `nav`.
- Decorative scene wrappers/canvases are `aria-hidden`.
- The ribbon SVG fallback is decorative; it is not the only carrier of the company identity or page content.
- Meaningful calls to action remain real anchors.
- Reduced motion disables continuous animation and the pointer field.
- Keyboard interaction must remain independent of hover-only animation.
- Color, typography and controls must maintain readable contrast against the dark surfaces.

If an animation makes an action or information available, that action/information must also exist in the semantic DOM.

## 10. SEO, metadata and deployment

### Current behavior

- Nuxt renders the page structure and route metadata.
- The home route uses `useSeoMeta`.
- The global title, description, icon, theme color and font stylesheet are configured in `nuxt.config.ts`.
- AFTERIMAGE explicitly declares `noindex,follow`.
- Nitro prerenders `/` and `/concepts/afterimage`.

### Before public launch

1. Set the real production site URL and canonical URLs.
2. Add a production Open Graph image and social metadata.
3. Add sitemap output.
4. Add Organization JSON-LD only after confirming the legal/public company name, URL and logo.
5. Review remote font behavior; self-host/preload fonts if they become a measurable LCP bottleneck.
6. Confirm the chosen hosting platform serves `.output/public` or the server build correctly.
7. Keep product-specific SEO on each product site. Do not duplicate all TarraPOS product content on the TARRA Soft parent page.

## 11. CI and verification

The current GitHub Actions workflow validates:

~~~bash
npm install
npm run typecheck
npm run generate
~~~

This confirms type safety and static generation. It does not yet run browser E2E, visual regression, accessibility automation, or Lighthouse.

### Recommended next quality gates

- Commit `package-lock.json`, then move CI from `npm install` to `npm ci`.
- Add Playwright smoke tests for both prerendered routes and navigation.
- Add Lighthouse CI on a representative mobile profile after visual stabilization.
- Add a WebGL availability test that verifies the page remains usable when context creation fails.
- Add a reduced-motion browser test that verifies the canvas does not continuously animate.
- Test the scene at the responsive matrix above, including WebGL context loss/restoration.

## 12. Extension blueprint

### Good next additions

1. **Hero scene polish:** tune particle density, force radius, color balance and point-size distribution with GPU profiling.
2. **Capability choreography:** restrained stagger and hover depth on cards, keeping transform ownership in GSAP or CSS per element—not both.
3. **Ecosystem constellation:** if implemented, add its geometry to a dedicated scene component/renderer only if it has an independent lifecycle; do not casually add another full-screen canvas.
4. **Navigation states:** improve mobile navigation and focus states without hiding navigation behind hover.
5. **SEO and social assets:** canonical, sitemap, verified Organization structured data and Open Graph image.

### Avoid

- Reintroducing React or Next.js into this app.
- Adding a physics engine solely to displace decorative points.
- Adding a global animation library on top of GSAP.
- Running multiple render loops for objects in the same hero composition.
- Updating Vue reactive state 60 times per second.
- Coupling content visibility to WebGL readiness.
- Introducing a generic animation abstraction before it has multiple consumers.

## 13. Architecture decisions

### ADR-001 — Nuxt 4 + Vue 3 for the company website

**Decision:** Nuxt owns the parent-company site.

**Reason:** It is a content-first, SEO-aware site with a small number of routes, a static-friendly deployment model and client-only creative enhancements. The page does not need an application backend.

### ADR-002 — Semantic SSR with deferred creative enhancement

**Decision:** Keep all meaning in Vue-rendered HTML and mount the WebGL scene after client mount.

**Reason:** Search, accessibility, first paint and failure behavior must not depend on GPU initialization.

### ADR-003 — GSAP for DOM choreography, Three.js for the scene

**Decision:** Assign DOM and GPU motion to separate owners.

**Reason:** Their concerns differ. GSAP orchestrates semantic elements; Three.js/GLSL moves the scene. CSS handles lightweight interface feedback.

### ADR-004 — One hero renderer

**Decision:** Combine ribbon and particles into one renderer/canvas/loop.

**Reason:** They share one viewport, pointer input, visibility state and lifecycle. Multiple WebGL contexts would duplicate setup and GPU resource overhead without adding meaningful independence.

### ADR-005 — Shader-driven pointer field

**Decision:** Compute particle motion in the GPU vertex shader rather than with a CPU physics engine.

**Reason:** The desired effect is an ambient cursor-reactive field, not a rigid-body simulation. Shader displacement provides the interaction without requiring per-particle CPU integration.

### ADR-006 — Shared imperative motion bus

**Decision:** Use a small typed bus for the low-frequency intent/state shared by GSAP and Three.js.

**Reason:** Both the GSAP timeline and scene can consume normalized values without pushing animation-frame updates through Vue's render system.
