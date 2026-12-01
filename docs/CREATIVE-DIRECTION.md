# TARRA Soft — Creative Direction & Motion System

## North star

**Engineering What's Next.**

TARRA Soft is presented as a parent technology studio with a broad ambition: intelligent software, AI-powered products, APIs, orchestration, and digital infrastructure. Product destinations such as TarraPOS retain their own detailed marketing, conversion, onboarding, and product SEO.

## Primary concept — SIGNAL

- Near-black stage, electric violet-to-blue gradient, restrained atmospheric light.
- The folded TARRA ribbon is the visual protagonist.
- Oversized Space Grotesk typography, Manrope body copy, and DM Mono metadata.
- Scroll narrative: Signal → Capabilities → Ecosystem → Point of view → Contact.
- One procedural Three.js ribbon scene; avoid multiple competing WebGL canvases.
- GSAP/ScrollTrigger orchestrates HTML reveals and sends normalized scroll progress to the 3D scene.
- CSS and WAAPI are appropriate for isolated micro-interactions; WAAPI is not needed for this first PoC.

## Alternate concept — AFTERIMAGE

Route: /concepts/afterimage

A bright editorial direction: warm neutral background, ink typography, restrained violet accents, and geometric ribbon echoes. It trades spectacle for clarity and editorial confidence. Keep it as a sandbox until a direction is selected.

## Motion principles

1. Choreography over constant movement. Every animation supports hierarchy, orientation, or storytelling.
2. One signature motion. The ribbon can breathe and respond, but should not compete with every heading.
3. Scroll is a narrative input. Use bounded, reversible motion rather than hijacking native scrolling.
4. Pointer motion is subtle. No cursor takeover or essential interaction tied to hover.
5. Respect reduced motion. Disable continuous movement and retain a complete static composition.
6. Never hide meaning in motion. Copy, controls, and product information remain semantic HTML.
7. Progressive enhancement. Keep an intentional CSS composition if WebGL is unavailable or delayed.

## Runtime ownership

| Concern | Owner |
|---|---|
| Content, navigation, metadata | Next.js / semantic HTML |
| 3D geometry, camera, shaders | Three.js |
| Scroll timelines and reveal choreography | GSAP / ScrollTrigger |
| Isolated interaction states | CSS / WAAPI |
| Fallback visuals and responsive layout | CSS |

Avoid adding Framer Motion or another orchestrator unless a distinct interaction clearly requires it.

## Visual tokens

- Background: #07070A
- Raised surface: #09090E
- Primary violet: #8A45FF
- Electric blue: #087CFF
- Main text: #F6F5FB
- Supporting text: #A09EAE
- Display: Space Grotesk
- Body: Manrope
- Metadata: DM Mono

## Production checklist

- Use the approved final logo SVG in the header, favicon, and social assets.
- Confirm domain, contact details, external URLs, and registered company details.
- Add canonical URLs, sitemap, Open Graph artwork, and Organization structured data using verified information.
- Verify keyboard access, contrast, tap targets, and reduced-motion behavior.
- Check LCP and INP on mobile hardware; measure WebGL GPU memory and tab visibility handling.
- Run production Lighthouse; do not infer scores from local development.
