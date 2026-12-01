# TARRA Soft — SIGNAL Creative Direction

## North star

**Engineering What's Next.**

TARRA Soft is the parent technology studio: intelligent software, AI-powered products, APIs, orchestration and digital infrastructure. Product destinations such as TarraPOS retain their detailed product marketing, conversion journeys and product SEO.

## Primary concept — SIGNAL

- Near-black stage, electric violet-to-blue gradient and restrained atmospheric light.
- The folded TARRA ribbon remains the visual signature.
- A responsive GPU particle field fills the hero and reacts to fine-pointer movement.
- Oversized Space Grotesk typography, Manrope body copy and DM Mono metadata.
- Scroll narrative: Signal → Capabilities → Ecosystem → Point of view → Contact.
- Hero particles, ribbon meshes, orbital elements and pointer response share one Three.js renderer/canvas/render loop.
- Particle flow and cursor force are calculated in GLSL. JavaScript updates only the small set of scene uniforms.
- GSAP/ScrollTrigger owns DOM choreography and scroll progress.
- A typed motion bus coordinates hero intro, pointer and scroll values between GSAP and the scene.
- Semantic content remains HTML; the WebGL scene is decorative.

## Established stack

| Layer | Technology | Responsibility |
|---|---|---|
| Framework | Nuxt 4 + Vue 3 | Pages, SSR/SSG, metadata, lifecycle |
| 3D scene | Three.js | Unified hero renderer, ribbon geometry, lighting, particles |
| Shader deformation | GLSL / ShaderMaterial | Particle flow, pointer displacement and ribbon surface response |
| Choreography | GSAP + ScrollTrigger | Hero entrance, scroll reveals, bounded scroll motion |
| Motion coordination | Typed motion bus | Share normalized state without Vue reactivity in the render loop |
| Micro-interactions | CSS; WAAPI when justified | Buttons, links, focus and isolated feedback |
| Page transitions | Nuxt / Vue Transition | Cross-route transitions |
| Preferences | Motion preference plugin + CSS | Reduced-motion handling |

## Motion principles

1. Choreography over constant movement.
2. The particle field should feel alive, but not compete with the headline.
3. Pointer response is localized and fluid; no cursor takeover or excessive force.
4. Scroll is a narrative input; do not hijack native scrolling.
5. Respect reduced motion and retain a static ribbon fallback.
6. Never hide meaning in motion. Content remains semantic HTML.
7. Keep the page complete if WebGL is unavailable.
8. Use one renderer and one render loop for the hero composition.
9. Pause rendering when the hero leaves the viewport or the document is hidden.
10. Dispose geometries, materials, observers, listeners and renderer resources deliberately.

## Geometry source

The ribbon silhouette is reconstructed as editable Bézier paths from the supplied raster logo. It is not guaranteed to be pixel-identical to an authoritative vector master. If a master SVG becomes available, use its paths as the source of truth and preserve the three-surface depth model.

## Particle reference direction

The interaction direction was informed by the supplied references:

- [DEPT Pioneering](https://preparetopioneer.com/)
- [BRUTE — Wine crafted by the elements](https://patrik-huebner.com/projects/Brute/)
- [Kinetic Light Particles](https://www.patrik-huebner.com/creative-coding/kinetic-light-particles/)

SIGNAL uses an original shader-driven particle field. It does not copy proprietary code/assets or implement BRUTE's weather-driven simulation mechanics.

## Alternate concept — AFTERIMAGE

Route: `/concepts/afterimage`

A bright editorial direction retained as a noindex comparison route, separate from SIGNAL.

## Production checklist

- Compare ribbon curves with the approved master vector.
- Verify production domain, contact details and external product destinations.
- Add canonical URLs, sitemap, Open Graph artwork and verified Organization structured data.
- Verify keyboard access, contrast, touch targets and reduced-motion behavior.
- Check LCP and INP on mobile hardware; measure WebGL memory and frame pacing.
- Test context loss/restoration and tab visibility on desktop and mobile browsers.
- Run production Lighthouse and responsive browser QA; don't infer scores from local development.
