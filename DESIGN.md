# SIGNAL — Design System & Visual Direction

> **Project:** TARRA Soft corporate website  
> **Design direction:** SIGNAL  
> **Status:** Living design contract  
> **Scope:** Brand expression, visual language, layout, interaction, motion, accessibility and responsive behavior across this repository.

SIGNAL is the public identity of TARRA Soft: an experimental technology studio with a precise engineering mindset. The site should feel cinematic, intelligent and quietly futuristic—not like a generic SaaS template, a product dashboard, or a collection of trendy effects.

This document defines the design intent and the rules that keep future work coherent. It complements [ARCHITECTURE.md](./ARCHITECTURE.md), which owns implementation boundaries and runtime architecture, and [docs/CREATIVE-DIRECTION.md](./docs/CREATIVE-DIRECTION.md), which captures the creative concept and visual references.

---

## 1. Design principles

### 1.1 Signal over noise

Every visual element should communicate hierarchy, identity, or useful feedback. Negative space is an active part of the composition. Do not add decoration merely to fill empty space.

### 1.2 Cinematic, but controlled

The site may use depth, atmosphere, gradients, particles, orbital geometry and carefully choreographed transitions. These effects should support the story rather than compete with its content.

### 1.3 Precision is the aesthetic

Use deliberate alignment, consistent spacing, crisp borders, measured typography and restrained interaction feedback. The experience should feel engineered, not improvised.

### 1.4 Content remains primary

The page must remain understandable and navigable without WebGL, pointer interaction, animation, or JavaScript-only visual effects. Important information belongs in semantic HTML.

### 1.5 One identity across themes

Dark and Light are two expressions of the same SIGNAL system. They may differ in atmosphere and surface treatment, but must preserve the same hierarchy, spacing, component geometry, interaction states and brand accent logic.

### 1.6 Responsive by construction

Do not design desktop first and hide problems later. Components must reflow naturally across compact phones, tablets, laptops, desktop and ultrawide viewports.

---

## 2. Brand character

SIGNAL should communicate:

- **Intelligent:** considered, structured, technically literate.
- **Experimental:** curious, forward-looking, comfortable with expressive visual systems.
- **Precise:** clean geometry, intentional rhythm, legible information.
- **Confident:** strong typography and composition without excessive decoration.
- **Human:** approachable language and usable controls; never cold or needlessly cryptic.

### Avoid

- Generic SaaS dashboard styling or template-like feature grids.
- Excessive glassmorphism, blur, glow, gradients or neon outlines.
- Random floating cards, badges and decorative pills.
- Over-rounded controls that make the site feel playful or consumer-app-like.
- Constant motion, scroll hijacking, custom cursor gimmicks or effects that obstruct reading.
- Marketing language that is vague, inflated or unsupported.

The visual signature is the folded TARRA ribbon, surrounded by a restrained field of violet/blue light and particles. Keep this signature recognizable; do not introduce competing hero motifs.

---

## 3. Color system

### 3.1 Semantic tokens are the contract

Use the semantic custom properties in `app/assets/css/tokens.css`. Components should consume semantic tokens, not repeat palette literals.

| Token | Responsibility |
|---|---|
| `--color-canvas` | Main page background |
| `--color-canvas-raised` | Raised page or panel background |
| `--color-surface` | Secondary surface |
| `--color-surface-raised` | Elevated surface |
| `--color-surface-inset` | Recessed surface |
| `--color-text-primary` | Main headings and important text |
| `--color-text-secondary` | Body copy and supporting text |
| `--color-text-muted` | Metadata and low-emphasis labels |
| `--color-text-inverse` | Text on inverse surfaces |
| `--color-link`, `--color-link-hover` | Link states |
| `--color-border`, `--color-border-strong` | Component boundaries |
| `--color-divider` | Low-emphasis separators |
| `--color-accent-primary` | Primary violet interaction/accent |
| `--color-accent-secondary` | Blue secondary accent |
| `--color-accent-soft` | Quiet accent surface |
| `--color-focus` | Keyboard focus indicator |
| `--color-success`, `--color-warning`, `--color-danger`, `--color-info` | Status communication |

The primitive palette is an implementation detail. Use semantic tokens in component CSS so theme changes remain centralized.

### 3.2 Dark theme

Dark is the default/no-JavaScript fallback and the primary cinematic expression:

- Deep ink canvas, not absolute black everywhere.
- Raised ink surfaces for subtle depth.
- Soft white text with muted lavender-grey supporting text.
- Violet as the primary accent; blue as a secondary signal.
- Borders should be quiet and should not outline every region.

### 3.3 Light theme

Light is a complete first-class theme, not a color inversion:

- Cool paper canvas with white raised surfaces.
- Deep ink primary text and muted slate supporting text.
- Violet/blue accents remain recognizable but use the Light semantic values.
- Use subtle neutral borders and restrained shadows to separate surfaces.
- Do not leave dark-theme hard-coded backgrounds, text colors, borders or shadows in shared components.

### 3.4 Accent and gradient usage

The violet-to-blue gradient is a signature accent, not a default fill for every control.

Use it selectively for:
- Important hero words or a short highlighted phrase.
- The TARRA ribbon and scene lighting.
- A primary action when the surrounding composition needs a clear focal point.
- Small visual details that reinforce the brand.

Do not use gradient text for long paragraphs, metadata, navigation labels or every section heading.

### 3.5 Theme behavior

- Support **System**, **Light** and **Dark** preferences.
- Respect the operating-system preference when System is selected.
- Persist an explicit user choice using the existing theme implementation.
- Apply the correct theme before the page becomes visibly painted to avoid a flash of the wrong palette.
- Theme changes should preserve page layout and component geometry.
- Theme transitions are atmospheric and brief; reduced-motion preferences take precedence.
- Validate both normal and scrolled/sticky header states in both themes.

---

## 4. Typography

Typography uses three roles, already represented by tokens:

| Role | Token | Current family | Use |
|---|---|---|---|
| Display | `--font-display` | Space Grotesk, Manrope fallback | Hero, section headings, large brand statements |
| Body | `--font-body` | Manrope | Paragraphs, descriptions, general interface copy |
| Technical / metadata | `--font-mono` | DM Mono | Eyebrows, indices, labels, compact controls, coordinates |

### Rules

- Display type should feel expressive but remain readable. Use tight tracking for large headlines, not for body text.
- Body text should prioritize legibility, comfortable line height and moderate line length.
- Mono is an accent voice. Reserve it for short labels, metadata and compact interface controls.
- Keep a clear scale: hero display > section heading > component heading > body > metadata.
- Use fluid sizing with `clamp()` where a type role spans viewport sizes.
- Avoid arbitrary font-family overrides inside individual components.
- Do not use uppercase mono labels for long copy or paragraph content.
- Preserve meaningful text zoom and avoid fixed-height text containers that clip larger text settings.

---

## 5. Layout, grid and spacing

### 5.1 Composition

- Build the page from clear horizontal sections with a deliberate editorial rhythm.
- Use generous negative space around major statements and the hero.
- Align section content to consistent page gutters.
- Keep decorative scene elements behind content and outside critical reading areas.
- Use asymmetry intentionally; do not make every section a centered card grid.
- Let content determine layout. Avoid fixed widths that cause overflow at intermediate viewport sizes.

### 5.2 Spacing

Use a consistent spacing rhythm and existing CSS variables/utilities where available. Prefer a small set of repeatable spacing values over one-off numbers.

- Tight spacing: related labels, icons and control contents.
- Compact spacing: navigation and metadata groups.
- Standard spacing: component internals and body copy.
- Generous spacing: section boundaries, hero composition and major statements.

Use `clamp()` for fluid gutters and large vertical spacing where appropriate. Do not use viewport units as the only source of spacing for content that must remain usable on short screens.

### 5.3 Containers

- Use readable maximum line lengths for body copy.
- Use wide composition space for the hero visual, not for long text lines.
- Keep cards and panels aligned to their parent grid.
- Avoid nesting bordered containers without a clear information hierarchy.

---

## 6. Shape, borders and surfaces

SIGNAL favors crisp, restrained geometry.

| Element | Direction |
|---|---|
| General controls | Compact, mostly 3–6px radius |
| Navbar controls | Shared 6px outer radius |
| Segmented-control selections | Subtle 4px inner radius |
| Cards and feature panels | Square or lightly rounded; avoid excessive pill shapes |
| Dividers | Thin, low-contrast semantic border |
| Focus indicator | Clearly visible outline with offset |
| Shadows | Soft and purposeful; never a substitute for contrast |

Use a border when it clarifies a boundary or makes an interactive control discoverable. Avoid outlining every decorative object.

Surfaces should derive from semantic background and border tokens. A translucent surface may be used for the sticky header, but it must remain legible over the content behind it in both themes.

---

## 7. Navigation and header system

The header is a high-visibility part of the brand. It should feel like a single, integrated instrument panel rather than a row of unrelated widgets.

### 7.1 Header hierarchy

The desktop header contains:

1. TARRA brand mark / wordmark.
2. Primary section navigation.
3. A compact right-side control group:
   - Human / Agent audience switch.
   - Theme switcher.
   - EN / ID language selector.
   - Contextual primary CTA.

The right-side controls share a visual language, while the CTA remains the strongest action. Human / Agent, theme and language controls stay visually quiet at rest: their 1px border is transparent until hover or keyboard focus, when a restrained boundary and soft surface tint fade in.

### 7.2 Unified right-side controls

The Human / Agent switch, theme switcher, language selector and CTA follow one geometry contract:

| Property | Standard |
|---|---|
| Desktop control height | 40px |
| Compact viewport control height | 38px at the narrowest breakpoint |
| Border | 1px reserved border; transparent at rest, revealed on interaction for Human / Agent, theme and language controls |
| Outer radius | 6px |
| Typography | DM Mono, 500 weight, 9px, uppercase, compact tracking |
| Desktop gap | 8px |
| Mobile gap | 6px |
| Focus | Visible semantic focus outline |
| Motion | 180ms color, border and background transitions; border fades in on hover/focus |

Individual controls may have different internal layouts, but their outer dimensions, type treatment, border weight and corner geometry should feel related.

#### Human / Agent

- Treat it as a segmented navigation control.
- Keep both options inside one shared segmented container with a reserved 1px border.
- Keep the outer border transparent at rest; fade in the semantic border and a subtle accent-soft surface tint on hover or keyboard focus.
- Indicate the current route with accent text rather than a permanently filled segment, so the control does not read as a boxed widget when idle.
- Keep the slash separator low contrast.
- Preserve real links and route semantics; do not implement navigation as inert text.

#### Theme switcher

- Use the same outer height, reserved border, radius and type treatment.
- Keep the border transparent and background clear at rest; reveal the border and a restrained surface tint on hover or keyboard focus.
- Keep the icon simple and consistent with the site's thin-line visual language.
- Pair the icon with the current preference label where space permits.
- On narrow screens, the label may be hidden while the button retains its hit area and accessible name.
- The accessible label/title must describe the next available preference or action clearly.

#### Language selector

- EN / ID must sit inside its own shared segmented container, matching the other controls.
- Keep the outer border transparent at rest; reveal it with a restrained background tint on hover or keyboard focus.
- Treat it as a segmented selector, not two floating text links.
- Show the active locale with accent text rather than a permanently filled segment.
- Keep locale navigation as real links and preserve the current route/hash where supported.
- Provide an accessible navigation label and language names.

#### CTA

- Use the same outer height, border weight and radius as the other controls.
- It may use a restrained accent-soft background and accent border to establish priority.
- Do not make it dramatically taller, rounder or typographically louder than its neighbors.
- Keep its label concise and its external-link indicator subtle.
- The CTA destination may change by route/audience context, but its visual contract should not.

### 7.3 Integration and spacing

- Use one consistent gap between controls; do not insert arbitrary separators between the four widgets.
- Do not add a second enclosing border around the entire control group by default. The controls' individual outlines already create sufficient grouping.
- Preserve enough space between the brand/navigation and right-side controls.
- When space becomes constrained, simplify the desktop navigation before shrinking control hit areas or allowing overlap.
- Ensure the sticky/scrolled header retains the same control geometry.

### 7.4 Sticky header

- The scrolled header uses a translucent, blurred surface and a subtle lower divider.
- Its surface must be theme-aware: Light must never inherit the dark ink overlay.
- Keep the header legible over both dark and light sections.
- The compact scrolled state may reduce header height and brand-mark size, but must not cause controls to become inconsistent or clip.
- Test at the top of the page and after scrolling in both themes.

---

## 8. Buttons, links and interactive states

### Buttons

- Make primary and secondary actions visually distinct.
- Primary actions use the brand accent; secondary actions use text/border treatments.
- Keep button labels concise and action-oriented.
- Provide visible hover, active, focus-visible and disabled states.
- Hit targets should remain comfortable on touch devices.
- Do not communicate state by color alone.

### Links

- Links should be distinguishable from surrounding copy through color, underline or another clear affordance.
- Hover/focus states should increase clarity, not merely add decoration.
- External links should communicate their destination behavior when relevant.
- Preserve native keyboard and browser navigation behavior.

### Cards and panels

- Use cards for genuinely grouped information, not as a default wrapper for every paragraph.
- Keep internal hierarchy clear: metadata, title, supporting text and action.
- Hover elevation or border changes should be restrained and should not cause layout shift.
- Do not rely on hover to reveal essential content.

---

## 9. Signature visual language

### 9.1 Folded TARRA ribbon

The ribbon is the central brand symbol in the hero. It should feel dimensional, fluid and precise.

- Preserve its folded silhouette and violet-to-blue identity.
- Use lighting and depth to separate folds, not excessive bloom.
- Keep its movement slow and controlled.
- The ribbon remains decorative; the brand name and hero copy must remain independently visible and meaningful.
- Maintain the static SVG fallback for unsupported or unavailable WebGL.

### 9.2 Particle field

- The particle field is atmospheric, not a data visualization.
- Favor soft density, subtle depth and restrained violet/blue variation.
- Pointer response should feel fluid and localized.
- Do not let particles obscure the hero copy or create excessive visual noise.
- Use the existing GPU shader approach and shared scene lifecycle.

### 9.3 Grids, orbits and technical details

- Use fine lines and orbital geometry as quiet structural details.
- Keep their opacity low enough that typography remains dominant.
- Align technical labels and coordinates consistently.
- Decorative geometry should not imply clickable behavior if it is not interactive.

---

## 10. Motion and interaction philosophy

Motion should make the interface feel responsive and the brand feel alive. It should never be required to understand the site.

### 10.1 Motion roles

Follow the existing ownership model in [ARCHITECTURE.md](./ARCHITECTURE.md):

| Motion | Owner | Appropriate use |
|---|---|---|
| Micro-interactions | CSS; WAAPI only when justified | Hover, focus, active feedback and short isolated transitions |
| DOM choreography | GSAP / ScrollTrigger | Hero entrance, staggered reveals and scroll-linked presentation |
| Scene animation | Three.js / GLSL | Particle flow, ribbon deformation and ambient orbital motion |

Do not let multiple systems animate the same property on the same element.

### 10.2 Motion character

- Use smooth, deliberate easing rather than bouncy or playful movement.
- Prefer opacity and transform for DOM transitions.
- Keep hover feedback immediate and subtle.
- Use scroll reveals sparingly; content must not remain hidden if animation fails.
- Avoid unnecessary looping motion outside the hero scene.
- Do not hijack scrolling or trap keyboard focus.

### 10.3 Reduced motion

Respect `prefers-reduced-motion: reduce` everywhere:

- Stop continuous decorative scene animation or render a static frame.
- Remove or shorten entrance and scroll choreography.
- Disable theme transition effects that would be uncomfortable.
- Preserve all content and interactive functionality.
- Do not make reduced motion feel like a broken or incomplete version of the site.

### 10.4 Performance

- Avoid animating layout properties continuously.
- Avoid large numbers of simultaneous blur/filter animations.
- Pause offscreen or background-tab scene rendering.
- Dispose listeners, observers, GPU resources and animation contexts correctly.
- Validate on mid-range mobile hardware, not only desktop GPUs.

---

## 11. Responsive behavior

Responsive design is a content and interaction requirement, not a device-specific afterthought.

### Current breakpoint map

The current styles use these thresholds. Treat them as established layout transition points, not as labels for particular devices.

| Width | Intent |
|---:|---|
| 1440px+ | Spacious desktop / ultrawide composition |
| 1100px | Narrower desktop grid and section gutters |
| 900px | Hide desktop navigation before the header becomes crowded |
| 760px | Compact navigation and phone/tablet composition |
| 420px | Small-phone hero spacing and full-width primary hero action |
| 390px | Narrow-phone component and card adjustments |
| 340px | Minimum compact header and page gutters |

Use fluid values between breakpoints. Add a new breakpoint only when the content or controls demonstrably need a layout change.

### Header on smaller screens

- Keep all four right-side controls available and usable.
- Hide the theme label when needed, but retain the icon's accessible name and target size.
- Preserve the 38px compact control height at the narrowest breakpoint.
- Reduce internal horizontal padding and group gaps before reducing text legibility.
- Avoid horizontal overflow, clipping or overlap with the brand.
- If the header becomes crowded, simplify/hide nonessential desktop section links before compromising the control group.

### Hero and sections

- Reflow the hero copy independently from the visual scene.
- Do not place essential copy beneath the ribbon or particle field.
- Reduce scene opacity/density and pixel ratio on narrow devices.
- Stack feature layouts when two columns no longer have enough readable width.
- Keep buttons and links touch-friendly.
- Ensure section spacing remains comfortable on short landscape viewports.

### Responsive QA sizes

At minimum, inspect:
- 320×640
- 360×800
- 390×844
- 430×932
- 768×1024
- 1024×768
- 1280×800
- 1440×900
- 1920×1080
- 2560×1440

Check for horizontal overflow, clipped labels, overlapping navigation, unreadable text, scene intrusion, and awkward empty space.

---

## 12. Accessibility and inclusive interaction

Accessibility is part of the visual system.

- Use semantic landmarks, headings, navigation, buttons and links.
- Maintain a logical heading hierarchy and keyboard tab order.
- All interactive elements must have accessible names.
- Provide a visible `:focus-visible` treatment with adequate contrast.
- Do not remove browser focus outlines without a stronger replacement.
- Maintain sufficient text/background contrast in both themes.
- Do not rely on color alone to communicate active, selected, success, warning or error states.
- Respect reduced motion and touch input.
- Decorative SVGs and canvases should be hidden from assistive technology when they carry no meaningful information.
- Keep meaningful content in the DOM, not embedded in canvas or images.
- Ensure controls remain usable at browser zoom and larger text settings.
- Avoid hover-only interactions and tiny touch targets.

---

## 13. Content and voice

The site represents the parent technology studio, not one individual product.

### Voice

- Clear, confident and technically literate.
- Ambitious without inflated claims.
- Human and direct rather than corporate jargon.
- Concise where possible; explain complex ideas in plain language.
- Prefer concrete capabilities and principles over vague superlatives.

### Content hierarchy

- Lead with the studio's identity and point of view.
- Explain the SIGNAL idea and the company's engineering approach.
- Present capabilities as disciplines, not a generic list of SaaS features.
- Show the product ecosystem without turning the corporate homepage into each product's landing page.
- Use beliefs/principles to communicate how the company works.
- End with a clear contact path.

### Localization

- English and Bahasa Indonesia should preserve the same meaning, tone, hierarchy and layout intent.
- Do not assume translated copy has the same length; test both locales at every responsive breakpoint.
- Use locale-aware links and route handling.
- Keep labels concise enough for compact navigation controls.
- Avoid hard-coded English copy in shared interface components when translations already exist.

---

## 14. Implementation rules

### CSS and tokens

- Keep shared design values centralized in `app/assets/css/tokens.css`.
- Keep global component styling in the existing modular CSS files.
- Use `theme-overrides.css` for deliberate semantic theme-specific overrides; it is imported after the base styles.
- Avoid accumulating duplicate overrides. When a rule becomes part of a component's stable base design, consider moving it to its owning stylesheet and removing obsolete declarations.
- Prefer semantic custom properties over hard-coded colors.
- Keep selectors scoped and understandable; avoid brittle DOM-dependent selectors.

### Vue components

- Keep templates semantic and focused.
- Shared controls should have reusable, explicit classes and accessible names.
- Do not duplicate a shared control's geometry in separate one-off styles.
- Keep route and locale behavior in the appropriate composables/components.
- Avoid unnecessary component abstraction; introduce shared primitives when repeated behavior or visual rules justify them.

### Creative runtime

- Follow the single-renderer, single-canvas and shared-input architecture documented in [ARCHITECTURE.md](./ARCHITECTURE.md).
- Keep scene logic out of ordinary content components.
- Treat WebGL as progressive enhancement.
- Do not add a second animation owner for an existing animated property.
- Keep cleanup and reduced-motion behavior explicit.

### Change discipline

Before adding a new visual pattern:
1. Check whether an existing token or component already expresses it.
2. Reuse the existing semantic color and typography roles.
3. Preserve both themes and all supported locales.
4. Check the compact header and responsive layouts.
5. Consider keyboard, touch and reduced-motion behavior.
6. Update this document when a new system-level design decision is intentionally introduced.

---

## 15. Visual QA and release checklist

Use this checklist for meaningful visual or interaction changes.

### Brand and composition
- [ ] The result feels like SIGNAL: cinematic, precise, experimental and restrained.
- [ ] The folded TARRA ribbon remains the recognizable visual signature.
- [ ] The visual hierarchy is clear without decorative effects.
- [ ] Content remains the primary focus.

### Theme
- [ ] Dark theme is correct.
- [ ] Light theme is correct.
- [ ] System preference is respected.
- [ ] Theme does not flash incorrectly during initial paint.
- [ ] Sticky header is correct at the top and after scrolling in both themes.
- [ ] No hard-coded dark surface leaks into Light theme.

### Navigation and controls
- [ ] Human / Agent, theme, language and CTA share the same geometry.
- [ ] EN / ID has its own segmented container with a transparent idle border.
- [ ] Human / Agent, theme and language borders fade in on hover and keyboard focus without layout shift.
- [ ] Active states are clear and consistent without permanent outer boxes or filled segments.
- [ ] Controls have visible hover, active and keyboard-focus states.
- [ ] Labels do not clip or overlap at compact widths.
- [ ] Header remains usable on both homepage and Agent routes.

### Responsive
- [ ] No horizontal overflow at supported viewport sizes.
- [ ] Header controls remain visible and usable.
- [ ] Hero copy does not collide with the visual scene.
- [ ] Cards and feature layouts reflow cleanly.
- [ ] Both English and Indonesian copy fit.

### Accessibility and motion
- [ ] Keyboard navigation works end to end.
- [ ] Accessible names and semantic elements are present.
- [ ] Focus indicators are visible in both themes.
- [ ] Reduced-motion mode remains complete and usable.
- [ ] Essential content does not depend on animation or WebGL.

### Engineering and quality
- [ ] Typecheck passes.
- [ ] Static generation passes.
- [ ] SEO and localization checks pass.
- [ ] Agent route checks pass.
- [ ] Theme contract checks pass.
- [ ] Browser visual QA is performed for significant UI changes.

---

## 16. Source of truth

When design decisions conflict, use this order:

1. **This `DESIGN.md`:** visual principles, design tokens' intended meaning, component geometry and interaction standards.
2. **`app/assets/css/tokens.css`:** actual semantic token values and theme palettes.
3. **Owning component and stylesheet:** current implementation details.
4. **`ARCHITECTURE.md`:** rendering, motion ownership, lifecycle and technical constraints.
5. **`docs/CREATIVE-DIRECTION.md`:** concept narrative and visual inspiration.

If the implementation intentionally changes a system-level design decision, update this document in the same change. Do not let the written design contract silently drift from the product.
