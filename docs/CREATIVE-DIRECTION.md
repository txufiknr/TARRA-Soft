# TARRA Soft — SIGNAL Creative Direction & Motion System

## North star

**Engineering What's Next.**

TARRA Soft is presented as a parent technology studio with a broad ambition: intelligent software, AI-powered products, APIs, orchestration, and digital infrastructure. Product destinations such as TarraPOS retain their detailed marketing, conversion, onboarding, and product SEO.

## Primary concept — SIGNAL

- Near-black stage, electric violet-to-blue gradient, restrained atmospheric light.
- The folded TARRA ribbon is the visual protagonist.
- Oversized Space Grotesk typography, Manrope body copy, and DM Mono metadata.
- Scroll narrative: Signal → Capabilities → Ecosystem → Point of view → Contact.
- One Three.js canvas renders three logo-derived extruded surfaces: top band, rear fold, front fold.
- GSAP/ScrollTrigger owns DOM choreography and scroll progress.
- A typed motion bus coordinates hero intro, pointer, and scroll values between GSAP and Three.js.
- Semantic content remains HTML; the canvas is decorative.

## Motion architecture

| Layer | Technology | Responsibility |
|---|---|---|
| Framework | Nuxt 4 + Vue 3 | Pages, SSR/SSG, metadata, lifecycle |
| 3D scene | Three.js | Ribbon geometry, lighting, particles, camera |
| Shader deformation | GLSL via Three.js material hooks | Subtle time and pointer response |
| Choreography | GSAP + ScrollTrigger | Hero entrance, scroll reveals, bounded scroll motion |
| Motion coordination | Typed motion bus | Share motion state without Vue reactivity in the render loop |
| Small interactions | CSS / WAAPI | Button, link, and focus feedback |
| Page transitions | Nuxt / Vue Transition | Cross-route transitions |
| Preferences | Motion preference plugin + CSS | Reduced-motion handling |

## Motion principles

1. Choreography over constant movement.
2. One signature motion: the ribbon can breathe and respond without competing with every heading.
3. Scroll is a narrative input; do not hijack native scrolling.
4. Pointer movement is subtle; no cursor takeover.
5. Respect reduced motion and retain a complete static mark.
6. Never hide meaning in motion. Content remains semantic HTML.
7. Keep an intentional SVG composition if WebGL is unavailable.
8. Pause rendering when the hero leaves the viewport or the document is hidden.
9. Dispose geometries, materials, observers, listeners, and renderer resources deliberately.

## Geometry source

The ribbon silhouette is reconstructed as editable Bézier paths from the supplied raster logo. It is not guaranteed to be pixel-identical to an authoritative vector master. If a master SVG becomes available, use its paths as the source of truth and preserve the three-surface depth model.

## Alternate concept — AFTERIMAGE

Route: /concepts/afterimage

A bright editorial direction retained as a noindex sandbox, separate from SIGNAL.

## Production checklist

- Compare ribbon curves with the approved master vector.
- Confirm production domain, contact details, external URLs, and registered company details.
- Add canonical URLs, sitemap, Open Graph artwork, and Organization structured data using verified information.
- Verify keyboard access, contrast, touch targets, and reduced-motion behavior.
- Check LCP and INP on mobile hardware; measure WebGL memory and frame pacing.
- Test context loss/restoration and tab visibility on desktop and mobile browsers.
- Run production Lighthouse; don't infer scores from local development.
