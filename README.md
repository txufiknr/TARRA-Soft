# TARRA Soft — Immersive Brand Website PoC

A creative-development starter for the TARRA Soft corporate website. The primary direction is a dark, cinematic, ribbon-led technology studio experience. A second direction lives at /concepts/afterimage.

## Stack

- Next.js 16 App Router, React 19, TypeScript
- Three.js custom WebGL ribbon scene, mounted after the first client render
- GSAP + ScrollTrigger for entrance choreography and scroll-linked motion
- CSS for layout, responsive behavior, hover states, and fallback visuals
- Semantic HTML content and App Router metadata for crawlability

## Run locally

Requires Node.js 20.9 or newer.

1. Run npm install.
2. Run npm run dev.
3. Open http://localhost:3000.

Build checks: npm run typecheck and npm run build.

## Routes

- / — primary immersive direction, Engineering What's Next
- /concepts/afterimage — alternate light/editorial direction (noindex)

## Creative architecture

The content is normal HTML. The 3D scene is a single dynamically imported canvas with procedural ribbon geometry and a custom shader. GSAP owns page choreography; it emits bounded scroll progress to the ribbon shader. CSS provides the fallback composition before WebGL mounts or when WebGL is unavailable.

## Before production

1. Replace the abstract brand-mark paths with the final approved TARRA Soft SVG artwork.
2. Confirm the production domain, canonical URL, contact channel, and company details.
3. Add sitemap.xml, Organization structured data, a real Open Graph image, and social share artwork.
4. Verify external product destinations and public-facing copy.
5. Test on iOS Safari, Android Chrome, low-end devices, and reduced-motion preferences.
6. Run Lighthouse and inspect WebGL GPU memory, context behavior, and runtime errors on production.

This is a PoC/MVP scaffold, not a finished production site. The alternate route is intentionally excluded from indexing.
