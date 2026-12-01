# TARRA Soft — SIGNAL

The TARRA Soft company website, rebuilt on Nuxt 4 + Vue 3. SIGNAL is the primary direction: a dark, cinematic technology-studio experience centered on the folded TARRA ribbon. The AFTERIMAGE editorial alternative remains available as a separate noindex route.

## Stack

- Nuxt 4.7.1 + Vue 3 + TypeScript
- Three.js 0.187 for the custom 3D ribbon scene and WebGL rendering
- GSAP 3.15.1 + ScrollTrigger for entrance choreography and scroll-driven transitions
- Native CSS transitions and WAAPI for lightweight interface motion
- Nuxt/Vue page transitions
- Nitro prerendering for static deployment

## Requirements

- Node.js 20.19 or newer
- npm

## Local development

~~~bash
npm install
npm run dev
~~~

Open http://localhost:3000.

## Validation and production output

~~~bash
npm run typecheck
npm run build
npm run generate
npm run preview
~~~

The generate command prerenders the homepage and alternate concept into .output/public for static hosting.

## Routes

- / — SIGNAL, the primary immersive direction
- /concepts/afterimage — alternate light/editorial exploration (noindex)

## Architecture

The semantic content remains regular Vue-rendered HTML and is available in the server-rendered/prerendered page. The Three.js scene is mounted only after the client has rendered and dynamically imports its renderer and geometry. A lightweight SVG ribbon remains visible as the initial frame and WebGL fallback.

GSAP owns the DOM choreography. A small typed motion bus bridges hero intro progress, pointer position, and scroll progress to the WebGL renderer without pushing per-frame values through Vue reactivity. The renderer pauses when the hero leaves the viewport, the document is hidden, or reduced motion is requested. Pixel ratio is capped for mobile and cleanup disposes geometries, materials, observers, listeners, and the WebGL renderer.

Nuxt owns routes, SEO metadata, page transitions, SSR, and Nitro prerendering. No product application or backend is included in this corporate display site.

## Before production

1. Compare the reconstructed ribbon silhouette against the authoritative master SVG and replace control points if necessary.
2. Confirm the production domain, canonical URL, contact channel, and external product destinations.
3. Add sitemap, Organization structured data, a real Open Graph image, and social share artwork.
4. Test current iOS Safari, Android Chrome, lower-end devices, and reduced-motion preferences.
5. Run Lighthouse and inspect WebGL context recovery, GPU memory, frame pacing, and real-device interaction.

This is the Nuxt-based SIGNAL foundation. Continue the next motion batches from this architecture rather than reintroducing React or Next.js.
