# TARRA Soft — SIGNAL

An immersive corporate website for TARRA Soft. SIGNAL is the primary direction: a dark, cinematic technology studio experience centered on the folded TARRA ribbon.

## Stack

- Next.js 16 App Router, React 19, TypeScript
- Three.js with custom logo-derived extruded geometry and GLSL material deformation
- GSAP + ScrollTrigger for entrance choreography and scroll-linked motion
- A small typed motion bus coordinates the DOM timeline and WebGL scene
- CSS provides the first-frame ribbon fallback and reduced-motion behavior

## Run locally

Requires Node.js 20.9+.

~~~bash
npm install
npm run dev
~~~

Open http://localhost:3000.

~~~bash
npm run typecheck
npm run build
npm run start
~~~

## Routes

- / — SIGNAL, the primary immersive direction
- /concepts/afterimage — alternate light/editorial exploration (noindex)

## Motion architecture

The semantic page remains HTML. A single dynamically imported Three.js canvas renders a three-part 3D ribbon derived from the supplied TARRA mark: the top band, rear fold, and front fold.

GSAP owns page choreography. The typed motion bus is the bridge between GSAP and the WebGL scene, keeping the scene independent of React component state. The scene uses pointer input, scroll progress, and hero intro progress without taking control of native scrolling.

The renderer pauses when the hero leaves the viewport, the document is hidden, or reduced motion is requested. It caps pixel ratio by viewport size and disposes geometries, materials, observers, and listeners on teardown. An SVG mark remains visible until WebGL is ready or when the context cannot be created.

## Before production

1. Review the logo-derived ribbon silhouette against the original master vector and refine control points if the brand team has an authoritative SVG.
2. Confirm production domain, canonical URLs, contact details, and product destinations.
3. Add sitemap, Organization structured data, a production Open Graph image, and social share artwork.
4. Test on iOS Safari, Android Chrome, low-end hardware, and reduced-motion preferences.
5. Run Lighthouse and inspect GPU memory, WebGL context recovery, and frame pacing on real devices.

This remains a creative-development PoC. CI typecheck/build should pass before visual QA is considered complete.
