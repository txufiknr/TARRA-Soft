# TARRA Soft — SIGNAL Creative Direction & Motion System

## North star

**Engineering What's Next.**

TARRA Soft is presented as a parent technology studio with a broad ambition: intelligent software, AI-powered products, APIs, orchestration, and digital infrastructure. Product destinations such as TarraPOS retain their detailed marketing, conversion, onboarding, and product SEO.

## Primary concept — SIGNAL

- Near-black stage, electric violet-to-blue gradient, restrained atmospheric light.
- The folded TARRA ribbon is the visual protagonist.
- Oversized Space Grotesk typography, Manrope body copy, and DM Mono metadata.
- Scroll narrative: Signal → Capabilities → Ecosystem → Point of view → Contact.
- A single Three.js canvas renders three logo-derived extruded surfaces: top band, rear fold, front fold.
- GSAP/ScrollTrigger owns the DOM choreography and scroll progress.
- A typed motion bus coordinates hero intro, pointer, and scroll values between GSAP and Three.js.
- The semantic content remains HTML; the canvas is decorative.

## Motion system

| Layer | Owner | Responsibilities |
|---|---|---|
| 3D scene | Three.js | Ribbon geometry, lighting, particles, orbital forms, camera |
| Shader deformation | GLSL via Three.js material hooks | Subtle time and pointer response on ribbon surfaces |
| Choreography | GSAP + ScrollTrigger | Hero reveal, content reveals, bounded scroll-driven scene response |
| Motion coordination | Typed motion bus | Current values and subscriptions for the WebGL scene |
| Small interactions | CSS / WAAPI | Button, link, and focus feedback |
| Preferences | MotionProvider + CSS | System reduced-motion preference and static presentation |

## Motion principles

1. Choreography over constant movement. Every animation should support hierarchy, orientation, or storytelling.
2. One signature motion. The ribbon can breathe and respond, but should not compete with every heading.
3. Scroll is a narrative input. Use bounded, reversible motion rather than hijacking native scrolling.
4. Pointer motion is subtle. The pointer slightly deforms the ribbon and changes its orientation; no cursor takeover.
5. Respect reduced motion. Disable continuous rendering and GSAP choreography while showing the fully assembled static mark.
6. Never hide meaning in motion. Copy, controls, and product information remain semantic HTML.
7. Progressive enhancement. Keep the SVG composition visible while WebGL loads and when WebGL is unavailable.
8. Pause offscreen work. Stop the render loop when the hero leaves the viewport or the document is hidden.
9. Dispose deliberately. Release geometries, materials, observers, listeners, and the renderer during unmount.

## Geometry source

The ribbon silhouette is reconstructed as editable Bézier paths from the supplied raster mark. It is not a claim of exact vector equivalence. If an approved master SVG becomes available, use its paths as the source of truth and preserve the same three-surface depth model.

## Alternate concept — AFTERIMAGE

Route: /concepts/afterimage

A bright editorial direction retained as a noindex sandbox. It remains separate from SIGNAL.

## Production checklist

- Compare the ribbon curves with the approved master vector.
- Confirm production domain, contact details, external URLs, and registered company details.
- Add canonical URLs, sitemap, Open Graph artwork, and Organization structured data with verified information.
- Verify keyboard access, contrast, touch targets, and reduced-motion behavior.
- Check LCP and INP on mobile hardware; measure WebGL memory and frame pacing.
- Test context loss/restore and tab visibility on current desktop and mobile browsers.
- Run production Lighthouse; do not infer scores from local development.
