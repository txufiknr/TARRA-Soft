# TARRA Soft — Light / Dark Theme System Roadmap

> **Document type:** Design-system and implementation roadmap  
> **Project:** TARRA Soft — SIGNAL company website  
> **Framework:** Nuxt 4 + Vue 3 + TypeScript + modular CSS  
> **Status:** Implemented on `feat/theme-system`; awaiting automated CI/build verification and manual visual/accessibility QA before release  
> **Owner:** TARRA Soft  
> **Reference direction:** [Velixs](https://velixs.com/id) — use as visual inspiration for a deliberate, expressive theme transition; do not reproduce its assets, source, or exact interaction.

---

## Current status at a glance

| Status | Work items |
|---|---|
| **Done on feature branch** | Semantic dark/light token foundation; `system / light / dark` preference model; pre-paint bootstrap; shared/localized switcher (including Agent, legal and Afterimage surfaces); signal-shift transition with reduced-motion fallback; in-place Three.js lighting/orbit adaptation; theme contract script wired into CI. |
| **In progress** | Automated checks are committed, but the GitHub Actions run has not yet appeared; Vercel deployment check is pending. Palette values and component treatments still need browser-based visual/contrast review. |
| **Pending before release** | Complete typecheck/static generation/SEO/i18n/Agent/theme checks; inspect generated HTML; test browsers, screen readers, touch/zoom, blocked storage, system changes, reduced motion and WebGL fallback; resolve any defects; merge to `main`. |

> The implementation currently lives on `feat/theme-system` and is not yet released from `main`. Checklist items below distinguish code implementation from verification; do not call the feature release-ready until the automated and manual gates pass.

## 1. Product intent

Introduce a first-class light/dark theme system across the TARRA Soft website without diluting the SIGNAL identity.

The current experience is intentionally dark, cinematic, and experimental. The light theme should not be a generic white inversion. It should feel like the same studio seen under a different lighting condition: precise, editorial, atmospheric, technical, and unmistakably TARRA.

The theme switch should be a small but memorable interaction. The visual transition may feel deliberately glitchy and futuristic—like a controlled signal phase shift—but must remain legible, brief, predictable, and respectful of motion preferences.

### Experience goals

1. **One design system, two complete palettes.** Every themed surface consumes semantic tokens; components do not contain separate hard-coded light/dark colors.
2. **Dark remains a first-class experience.** Preserve the current dark SIGNAL art direction as a polished palette, not a temporary legacy mode.
3. **Light is art-directed, not inverted.** Use a warm/cool near-white foundation, ink-like text, restrained borders, and carefully tuned TARRA purple/blue accents.
4. **No flash of the wrong theme.** Resolve the preference before first paint, including static-generated pages.
5. **A deliberate transition.** Use one coordinated page-level reveal with a restrained glitch accent, not dozens of independent animations.
6. **No visual dependency on JavaScript.** Both themes must remain readable and usable if the switcher script or animation fails.
7. **Preserve the immersive hero.** Theme changes should recolor the existing single Three.js scene rather than creating a second renderer or scene.
8. **Respect the visitor.** Persist explicit choice, support system preference, expose a clear accessible control, and honor reduced motion.

### Non-goals

- A complete redesign of the site or a second visual identity.
- Per-section theme customization or user-selectable accent colors.
- A third “high contrast” theme in the initial release.
- Replacing CSS tokens with a runtime styling framework or UI component library.
- Adding a motion dependency solely for the theme switch.
- Recreating Velixs pixel-for-pixel or copying its assets/code.
- Using filter inversion on the whole document, which would corrupt images, gradients, logos, canvas output, and semantic color relationships.

## 2. Current repository baseline

The following is grounded in the current `main` branch structure and source files inspected while authoring this roadmap.

| Area | Current state | Implication |
|---|---|---|
| Framework | Nuxt 4.7.x, Vue 3, TypeScript | Use Nuxt/Vue composables and SSR-safe client initialization. |
| Global CSS | `app/assets/css/main.css` imports modular CSS files | Keep a single token entry point and add theme-specific rules without duplicating component stylesheets. |
| Color tokens | `app/assets/css/tokens.css` currently defines `--ink`, `--bg`, and `--line`; root declares `color-scheme: dark` | Expand into a semantic token system and remove the permanently dark browser-control declaration. |
| Base styles | `app/assets/css/base.css` uses the global background/foreground tokens; selection color is currently literal | Route all color values through semantic tokens, including selection and focus. |
| Shared chrome | `app/layouts/default.vue` owns the shared site frame; `SiteHeader.vue` owns audience navigation and language switch | Theme control belongs in shared header chrome and must appear on Human, Agent, and applicable legal routes. |
| Motion | GSAP owns DOM choreography; Three.js owns the hero renderer; CSS owns micro-interactions | Keep the theme transition separate from the hero's existing GSAP/Three.js lifecycle. |
| Reduced motion | Global reduced-motion CSS exists; a client motion-preference plugin exists | Theme motion must integrate with the established preference and never force animation. |
| Static output | Nuxt/Nitro prerendering is used | Preference initialization must work on static HTML and avoid hydration mismatch. |
| Localization | English and Indonesian are supported | Accessible labels/tooltips should use the existing i18n message files. |

### Existing files likely to be involved

- `app/assets/css/tokens.css` — semantic and primitive theme tokens.
- `app/assets/css/base.css` — document background, text, selection, focus, browser color-scheme.
- `app/assets/css/main.css` — CSS import order.
- `app/assets/css/header.css` and `responsive.css` — toggle placement and responsive states.
- `app/assets/css/hero.css`, `sections.css`, `afterimage.css`, `agent.css` — audit and replace literal theme-dependent colors.
- `app/layouts/default.vue` — root document attributes and any early theme setup integration.
- `app/components/layout/SiteHeader.vue` — shared switcher placement.
- `i18n/locales/en.json` and `i18n/locales/id.json` — labels and announcements.
- `nuxt.config.ts` — only if a carefully constrained head script or app-level configuration is needed.
- `creative/scenes/*` and `app/components/scenes/HeroVisualScene.vue` — theme-aware scene uniforms/material colors, if the current scene uses fixed dark-only values.

Do not assume this is the exhaustive set of color-bearing files. Before implementation, search the entire repository for hex, RGB/HSL, named colors, SVG fills/strokes, shader color literals, and inline styles. Classify each hit as semantic UI, brand artwork, photographic/media content, or intentionally fixed visual content.

## 3. Design direction

### 3.1 Two moods, one identity

| Dimension | Dark — SIGNAL / night signal | Light — SIGNAL / daylight signal |
|---|---|---|
| Overall mood | Immersive, deep, precise, cinematic | Editorial, luminous, precise, architectural |
| Main canvas | Near-black with a subtle cool undertone | Warm near-white with a very subtle cool undertone |
| Elevated surfaces | Charcoal / blue-black layers | White / pale cool-gray layers |
| Text | Soft white, not pure white everywhere | Deep ink, not pure black everywhere |
| Muted text | Cool gray with adequate contrast | Slate gray with adequate contrast |
| Borders | Low-opacity white/cool line | Low-opacity ink/cool line |
| Accent | Electric violet and signal blue | Deeper violet and blue tuned for light-background contrast |
| Atmosphere | Controlled glow, depth, luminous particles | Soft light fields, fine lines, restrained chromatic haze |
| Shadow | Minimal, mostly ambient | Subtle neutral/cool elevation; avoid muddy gray shadows |

### 3.2 Proposed palette starting point

These values are **design exploration seeds**, not approved final colors. Validate them in real components and contrast tests before implementation. Keep the TARRA purple/blue identity recognizable in both modes.

| Semantic role | Dark proposal | Light proposal | Usage |
|---|---:|---:|---|
| `--color-canvas` | `#07070A` | `#F6F7FB` | Main document background |
| `--color-canvas-raised` | `#0B0C12` | `#FFFFFF` | Header / high-level panels |
| `--color-surface` | `#10121A` | `#EEF0F7` | Cards and grouped surfaces |
| `--color-surface-raised` | `#171A25` | `#E5E9F2` | Nested / hover surfaces |
| `--color-text-primary` | `#F4F5FA` | `#171827` | Main copy and headings |
| `--color-text-secondary` | `#B7BACB` | `#4D5268` | Supporting copy |
| `--color-text-muted` | `#85899D` | `#686E83` | Metadata and low-priority copy |
| `--color-border` | `#292C3A` | `#D9DDEA` | Default borders/dividers |
| `--color-border-strong` | `#41465A` | `#B9C0D2` | Strong separators and controls |
| `--color-accent-primary` | `#A78BFA` | `#6841D9` | Primary purple accent |
| `--color-accent-secondary` | `#6EA8FF` | `#245FC7` | Signal blue accent |
| `--color-accent-tertiary` | `#C4A7FF` | `#8058E8` | Decorative highlight only |
| `--color-focus` | `#A78BFA` | `#4E36B8` | Keyboard focus ring |
| `--color-selection-bg` | `#6540B8` | `#DCD2FF` | Text selection |
| `--color-selection-text` | `#FFFFFF` | `#21123F` | Selected text |
| `--color-success` | `#6ED6A5` | `#16734C` | Status feedback |
| `--color-warning` | `#F3C878` | `#8A5600` | Status feedback |
| `--color-danger` | `#FF8294` | `#B4233C` | Status feedback |

**Palette rules**

- Use semantic roles, not color names, in component CSS. A component should request `--color-text-primary`, not `--purple-500` or `--white`.
- Keep primitive ramps separate from semantic roles. For example, `--palette-violet-500` is a primitive; `--color-accent-primary` is a semantic alias.
- Both palettes must define the same complete semantic contract. Missing tokens should fail a visual audit rather than silently fall back to arbitrary colors.
- Prefer opaque surface values for predictable contrast. Use alpha colors only for overlays, ambient effects, and deliberate glass treatments.
- Avoid pure `#000` and `#fff` as large-area defaults.
- The light palette needs its own accent values. Do not reuse luminous dark-mode violet/blue if contrast becomes weak on pale surfaces.
- Status colors must be tested independently; do not derive them by simply lightening/darkening the same hex.
- Keep the logo and signature ribbon brand-correct. Theme adaptation may change surrounding contrast, not distort the brand mark.
- Decorative glows may be brighter in dark mode and softer/more diffuse in light mode; keep them in a separate decorative token family.

### 3.3 Token architecture

Use three levels:

1. **Primitive palette tokens** — raw color ramps and brand values; rarely consumed directly by components.
2. **Semantic theme tokens** — the stable contract consumed by every UI component.
3. **Component tokens** — only when a component needs a meaningful local role that cannot be expressed by a global semantic token.

Illustrative CSS shape:

```css
/* app/assets/css/tokens.css */

/* Shared primitives: values do not imply a theme role. */
:root {
  --palette-ink-950: #07070a;
  --palette-ink-900: #0b0c12;
  --palette-paper-50: #f6f7fb;
  --palette-paper-0: #ffffff;
  --palette-violet-500: #8b5cf6;
  --palette-blue-500: #3b82f6;

  /* Dark is the initial fallback until preference initialization selects a mode. */
  color-scheme: dark;
  --color-canvas: var(--palette-ink-950);
  --color-canvas-raised: var(--palette-ink-900);
  --color-text-primary: #f4f5fa;
  --color-text-secondary: #b7bacb;
  --color-border: #292c3a;
  --color-accent-primary: #a78bfa;
  --color-accent-secondary: #6ea8ff;
}

:root[data-theme="light"] {
  color-scheme: light;
  --color-canvas: var(--palette-paper-50);
  --color-canvas-raised: var(--palette-paper-0);
  --color-text-primary: #171827;
  --color-text-secondary: #4d5268;
  --color-border: #d9ddea;
  --color-accent-primary: #6841d9;
  --color-accent-secondary: #245fc7;
}

:root[data-theme="dark"] {
  color-scheme: dark;
  /* Explicit dark mapping keeps the contract visible and testable. */
}
```

This snippet illustrates the structure only. The final implementation should define the **entire** semantic contract in both theme selectors, even if dark is the root default. Avoid a partial light override that makes it difficult to audit missing tokens.

Recommended semantic token groups:

- **Foundation:** canvas, canvas-raised, surface, surface-raised, surface-inset.
- **Typography:** text-primary, text-secondary, text-muted, text-inverse, link, link-hover.
- **Lines:** border, border-strong, divider.
- **Brand:** accent-primary, accent-primary-hover, accent-secondary, accent-soft, accent-contrast.
- **Feedback:** success, warning, danger, info and their subtle backgrounds.
- **Focus and selection:** focus-ring, selection-background, selection-foreground.
- **Effects:** shadow-soft, shadow-raised, overlay, scrim, glow-violet, glow-blue.
- **Scene integration:** scene-background, scene-particle, scene-ribbon-highlight, scene-ribbon-shadow, scene-grid, scene-glow.
- **Native UI:** color-scheme (via the CSS property), scrollbar track/thumb where customized.

Do not create dozens of near-duplicate tokens without a real role. Start with a small, complete semantic contract and add tokens when a component demonstrates a distinct need.

## 4. Theme preference model

### 4.1 Three preference states

Support three stored preference values:

- `system` — follow `prefers-color-scheme`.
- `light` — explicit light override.
- `dark` — explicit dark override.

The **resolved theme** is always either `light` or `dark`. The stored preference is not the same thing as the resolved theme.

Recommended initial behavior:

- Default preference: `system`.
- If the visitor has no stored choice, follow the operating system.
- If the OS preference is dark, the existing dark experience remains the initial result.
- If the OS preference is light, show the art-directed light palette.
- Once a visitor chooses Light or Dark, retain that explicit choice across visits.
- If the OS changes while preference is `system`, update the resolved theme live.
- If the visitor chooses an explicit theme, ignore OS changes until they return to System.

This is the most respectful default and avoids imposing a site preference. If product/brand direction requires dark to be the default regardless of OS, record that as an explicit decision before implementation rather than quietly changing the preference semantics.

### 4.2 Persistence

Use one versioned localStorage key, for example:

`tarra-theme-preference`

Allowed values: `system`, `light`, `dark`.

Requirements:

- Read and validate the stored value; treat unknown/corrupt values as `system`.
- Handle unavailable storage (privacy mode, browser restrictions) without throwing.
- Store only explicit user selection or the selected preference mode—not a redundant resolved theme.
- Listen to `storage` events if cross-tab synchronization is desired; if implemented, update the UI and document attribute consistently.
- Avoid cookies unless server-side personalization is explicitly required. The current site is static/prerendered and does not need a server round trip to resolve theme.
- Never access `window` or `localStorage` during SSR.

### 4.3 No-flash / hydration-safe initialization

The root theme must be applied before the browser paints the page. A Vue `onMounted` hook is too late and will create a flash on static-generated pages.

Preferred approach:

1. Add a tiny, synchronous, defensive inline bootstrap script in the document head (through Nuxt's supported app head configuration or an equivalent early document hook).
2. The script reads the versioned preference from localStorage, resolves `system` via `matchMedia('(prefers-color-scheme: dark)')`, and sets `document.documentElement.dataset.theme` before styles paint.
3. Set a second root attribute such as `data-theme-preference` only if it materially simplifies diagnostics or UI state; do not create redundant sources of truth.
4. Ensure the script is deterministic, minimal, CSP-compatible with the eventual deployment policy, and wrapped in safe error handling.
5. Client composable initializes from the already-applied document attribute and synchronizes preference state; it must not briefly reset the root to a default.
6. The SSR output must not render theme-specific text/icons that contradict the pre-paint resolved state. Keep the toggle's initial accessible label neutral until client state is known, or use an icon whose meaning is not misleading.

Test the generated HTML with JavaScript disabled and with storage blocked. The fallback must remain legible. The page may use the dark fallback in a no-JS environment if that is the documented SSR fallback, but must not render illegible mixed tokens.

## 5. Application architecture

### 5.1 Single source of truth

Create a small theme composable, likely:

`app/composables/useTheme.ts`

Responsibilities:

- expose `preference: Ref<'system' | 'light' | 'dark'>`;
- expose `resolvedTheme: ComputedRef<'light' | 'dark'>`;
- expose `setPreference()`, `toggleTheme()` and optionally `cyclePreference()`;
- synchronize the root `data-theme` attribute;
- persist preference safely;
- subscribe/unsubscribe to system preference changes;
- prevent duplicate event listeners and clean up correctly;
- provide a stable SSR-safe initial shape.

Keep the implementation deliberately small. Do not add Pinia or another global state library for this single preference.

A module-level singleton may be appropriate if the composable must be shared across layout and header instances, but avoid module-level mutable state that leaks between SSR requests. Since the preference is client-specific, initialize browser state only on the client and keep server defaults request-safe.

### 5.2 Component boundaries

Recommended component:

`app/components/layout/ThemeSwitcher.vue`

Responsibilities:

- render a real `button type="button"`;
- display a custom inline SVG icon or a compact segmented control;
- expose the current mode and next action through accessible labeling;
- trigger the theme composable;
- coordinate the page transition origin with the button's bounding rectangle;
- avoid embedding theme persistence or CSS palette definitions inside the component.

Placement:

- Add beside `LanguageSwitcher` in `SiteHeader.vue`, within the existing `header-actions`.
- Keep the control visible in desktop and mobile header layouts.
- Preserve Human/Agent audience switch, language switch, and CTA hierarchy.
- Ensure it also appears on shared layout routes (Agent and legal pages) where the shared header is rendered.
- If the Agent page intentionally uses a reduced header, make a deliberate, documented decision rather than silently omitting theme control.

### 5.3 Control interaction model

Preferred UI is a compact icon button with a deliberate tooltip/accessible label and an optional small menu for choosing System / Light / Dark. A simple two-state toggle is insufficient if System preference is supported but cannot be restored from the interface.

Possible interactions:

- Main button cycles `system → light → dark → system`; or
- Button opens a small, keyboard-accessible three-option menu.

Choose one model and keep it consistent. Recommendation: **a compact three-option popover/menu** if it can be implemented without introducing an oversized control; otherwise use a clearly labeled cycle button with an accessible description of the next action.

Do not use a custom ARIA switch for a three-state preference. A native button that opens a menu, or a group of buttons/radio menu items with correct semantics, is clearer. Ensure Escape closes the menu, focus is managed, and click/touch targets are comfortably sized.

## 6. Motion and transition art direction

### 6.1 Desired character

The transition should feel like a controlled signal transformation:

1. A short acknowledgement from the switch icon.
2. A crisp, localized chromatic split / scanline flicker.
3. A single page-level reveal or wipe into the new palette.
4. A brief settling phase where the new theme's ambient glow and surfaces stabilize.

The glitch is an accent, not the primary transition. Avoid prolonged RGB separation, text jitter, horizontal page displacement, strobing, or repeated flicker. The page must remain readable throughout.

### 6.2 Recommended choreography

Suggested timing for experimentation (not fixed until tested):

| Beat | Approximate timing | Visual behavior |
|---|---:|---|
| Input acknowledgement | 0–100 ms | Toggle icon rotates/snaps; tiny signal tick or ring pulse |
| Signal disruption | 70–180 ms | One restrained scanline/chromatic edge accent around the toggle; no text duplication |
| Theme reveal | 120–650 ms | New palette expands from toggle origin using a circular or soft-edged wipe |
| Settle | 500–800 ms | Ambient glows, borders and scene colors settle into the new theme |

Use a single dominant reveal technique:

**Preferred:** View Transitions API with a circular reveal or soft-edged wipe originating from the toggle. This gives the transition a spatial cause and avoids independently animating every color on the page.

Fallback: short, synchronized cross-fade (roughly 150–250 ms) or instant palette swap if View Transitions are unavailable.

Implementation considerations:

- Check for `document.startViewTransition` before calling it.
- Change the root theme attribute inside the transition update callback.
- Calculate the origin from the switcher's viewport rectangle, accounting for its center.
- Calculate a radius large enough to cover the farthest viewport corner.
- Keep the transition pseudo-elements correctly layered and avoid capturing an opaque overlay that hides the new palette.
- Ensure route navigation and theme switching do not start competing root view transitions at the same time.
- Avoid animating every property globally with `transition: all`.
- Do not put long color transitions on every descendant; use the page-level snapshot for the main change and narrowly scoped transitions for controls/surfaces outside it.
- Disable hover/transition side effects during the reveal if they cause a second wave of delayed changes.
- Use CSS custom properties for all palette colors; never swap stylesheets or duplicate component markup.

### 6.3 Controlled glitch vocabulary

Use a small, consistent set of effects:

- **Signal tick:** a short line or corner bracket that flashes once near the toggle.
- **Chromatic edge:** a subtle violet/blue split on the reveal boundary, not on all body text.
- **Scanline:** a single low-opacity moving line or a few sparse horizontal bands.
- **Micro displacement:** at most a tiny 1–2px displacement on the toggle icon or decorative line; never move page layout.
- **Noise/grain:** optional low-opacity texture only if it already fits the site's visual language and does not require a full-screen animated noise canvas.

Avoid:

- rapid multi-frame flicker or strobe;
- random glitch intensity on every switch;
- large RGB shadows on paragraphs;
- forced scroll position changes;
- global `filter`/blend-mode effects that reduce contrast;
- a second canvas or WebGL renderer for the transition;
- continuous background animation after the transition completes.

The glitch should communicate precision and intentionality, not instability.

### 6.4 Reduced motion

When `prefers-reduced-motion: reduce` is active:

- do not run the wipe, glitch, icon spin, scanline, or scene interpolation;
- apply the new theme immediately;
- keep a visible state change in the button (icon/label);
- do not use a delayed fade as a substitute unless a user test demonstrates that it is comfortable;
- ensure the existing reduced-motion plugin and CSS remain authoritative.

Also consider a per-session or site-level motion setting only if a separate global motion preference already exists; do not add a second preference system solely for this feature.

### 6.5 Performance

- Prefer CSS transforms, opacity and View Transitions for the reveal.
- Do not animate layout-affecting properties.
- Avoid blur radii or full-screen filters that cause expensive repaints on mobile GPUs.
- Keep the transition one-shot and short.
- Do not introduce GSAP into the theme composable; the theme change is not part of the hero's scroll choreography.
- Profile mid-range Android and integrated-GPU laptops.
- If the page-level snapshot causes memory or rendering problems on large pages, use a simpler cross-fade or instant switch.

## 7. Three.js / hero scene adaptation

The hero's visual identity should feel coherent in both themes, but the 3D scene should remain decorative and must never dictate text contrast.

Audit the current scene for hard-coded colors in:

- Three.js material colors and emissive values;
- shader uniforms and GLSL literals;
- particle point colors;
- ribbon highlights and shadows;
- CSS gradients behind the canvas and SVG fallback;
- grid, orbit, and ambient decoration.

Recommended architecture:

1. Keep scene colors in one typed theme palette module, e.g. `creative/theme-palette.ts`, or a small scene-token module close to existing creative code.
2. Define a light and dark palette for scene-only roles, separate from DOM CSS tokens but with the same semantic names.
3. The Vue scene wrapper watches the resolved theme and passes a typed palette/update event to the existing scene controller.
4. Update existing material colors/uniforms in place; do not recreate the renderer, canvas, geometries, or animation loop on theme change.
5. Interpolate a small set of shader/material uniforms over the same short transition window only when motion is allowed.
6. Under reduced motion, set the target values immediately.
7. Ensure the static SVG ribbon fallback and CSS ambient backdrop also respond to the theme.
8. If a scene remains intentionally dark in both modes, make that a deliberate art-direction choice and provide a contrasting light-mode frame/surface around it; document this as a fixed-theme island.

Do not import the theme composable into low-level Three.js helpers. Keep Vue state in the wrapper and pass plain typed values into the creative engine.

## 8. Component and asset audit

Before implementation, create an inventory of all color-bearing assets and styles.

### Audit checklist

- [ ] Search all CSS modules for hex, rgb(), hsl(), named colors, gradients, shadows, borders and opacity-based white/black.
- [ ] Search Vue templates and script for inline style colors and SVG fill/stroke attributes.
- [ ] Search Three.js materials and GLSL shaders for color literals.
- [ ] Inspect brand mark, ribbon SVG, social cards and product logos for intentional fixed colors.
- [ ] Inspect pseudo-elements, selection, focus rings, scrollbars, overlays and browser-native controls.
- [ ] Inspect hover, active, disabled, visited and focus-visible states.
- [ ] Classify each literal as semantic theme color, brand primitive, content/media color, or intentional fixed visual.
- [ ] Replace semantic theme literals with semantic tokens; retain only documented fixed/brand/media colors.
- [ ] Verify Agent, Afterimage, privacy and terms routes, not only the homepage.

### Important distinction

Not every color should switch. Brand logos, product screenshots, photography, embedded artwork, and some signature scene elements may remain fixed. The requirement is that every **UI surface and text role** has a deliberate theme behavior, not that every pixel changes.

## 9. Accessibility and usability requirements

- The theme control is a keyboard-operable native button.
- Accessible name describes the current preference and/or next action (e.g. “Theme preference: System. Choose Light, Dark, or System”).
- If a menu is used, expose correct menu/button semantics, focus management, Escape behavior, and selected state.
- Decorative SVGs are `aria-hidden="true"` and non-focusable.
- Provide a visible `:focus-visible` indicator using the semantic focus token.
- Touch target should be at least 44 × 44 CSS px where practical.
- Contrast: target WCAG 2.2 AA for normal text (4.5:1) and large text (3:1); non-text UI boundaries and focus indicators should meet applicable 3:1 contrast expectations.
- Do not rely on color alone to communicate the selected mode.
- Test zoom/reflow and text scaling.
- Ensure the page remains readable when CSS animations are disabled.
- Set `color-scheme` on the root to the resolved theme so browser-native form controls, scrollbars and other controls match.
- Verify browser chrome/theme-color metadata if used; update it with the resolved theme where supported, without making it the source of truth.
- Ensure no accessibility announcements are spammed during animation. Announce the preference change once, politely, if an announcement is necessary.

## 10. Internationalization

Add concise English and Indonesian strings to the existing locale files.

Suggested English copy:
- `theme.label`: “Theme”
- `theme.preference`: “Theme preference”
- `theme.system`: “System”
- `theme.light`: “Light”
- `theme.dark`: “Dark”
- `theme.switchToLight`: “Switch to light theme”
- `theme.switchToDark`: “Switch to dark theme”
- `theme.followSystem`: “Follow system theme”

Suggested Indonesian copy:
- `theme.label`: “Tema”
- `theme.preference`: “Preferensi tema”
- `theme.system`: “Sistem”
- `theme.light`: “Terang”
- `theme.dark`: “Gelap”
- `theme.switchToLight`: “Beralih ke tema terang”
- `theme.switchToDark`: “Beralih ke tema gelap”
- `theme.followSystem`: “Ikuti tema perangkat”

Use the existing i18n key conventions after inspecting the locale files. Keep message parity checks passing. Do not hardcode English labels in the shared header.

## 11. Implementation phases

### Phase 0 — Audit and design sign-off

- [x] Confirm default preference semantics (`system`).
- [ ] Approve light palette direction and test the proposed seeds against real homepage sections.
- [ ] Inventory all color literals across CSS, Vue, SVG, Three.js and GLSL.
- [x] Define the initial semantic token contract and naming convention.
- [x] Choose a compact three-state cycle button and shared-header placement; also include standalone legal and Afterimage headers.
- [ ] Create a motion storyboard/prototype for the transition; verify it feels deliberate rather than noisy.
- [ ] Decide which visual assets remain intentionally fixed in both themes.

**Exit criteria:** palette and token map approved; all existing color-bearing surfaces have an owner and a planned theme behavior.

### Phase 1 — Centralized color system

- [x] Expand `tokens.css` with primitive palette ramps and semantic tokens.
- [x] Define the same semantic token contract for dark and light.
- [x] Set root `color-scheme` based on the resolved theme.
- [ ] Replace hard-coded semantic colors in base, header, hero, sections, responsive, Agent and Afterimage styles.
- [x] Add theme-aware hover, focus, pressed, focus-visible, selection, border and overlay states.
- [ ] Keep fixed brand/media colors documented.
- [ ] Confirm both themes render correctly with a manually forced `data-theme` attribute before implementing persistence.

**Exit criteria:** manually setting `data-theme="dark"` or `data-theme="light"` changes all intended UI surfaces consistently, with no accidental fixed-dark leftovers.

### Phase 2 — Preference and early initialization

- [x] Implement safe preference parsing and resolution.
- [x] Add a pre-paint bootstrap to static HTML.
- [x] Implement `useTheme()` with System/Light/Dark, persistence and OS-change listener.
- [x] Handle blocked storage and invalid values.
- [ ] Prevent hydration mismatch and duplicate listeners.
- [ ] Verify page behavior with no JavaScript and with localStorage disabled.
- [ ] Verify preference survives refresh and route changes.

**Exit criteria:** no visible flash on initial load; System follows OS changes; explicit preference persists and overrides OS.

### Phase 3 — Shared switcher UI

- [x] Build `ThemeSwitcher.vue` as a focused layout component.
- [x] Add it to shared header without crowding audience/language/CTA controls.
- [x] Implement native-button keyboard interaction and a 44px touch target.
- [x] Add English and Indonesian strings.
- [ ] Add selected state, focus-visible, hover, pressed and disabled behavior.
- [x] Ensure visibility at mobile breakpoints and on shared Agent, legal and Afterimage layouts.
- [ ] Ensure the control remains understandable without animation.

**Exit criteria:** the visitor can choose System, Light, or Dark on every intended route and the choice is announced and persisted correctly.

### Phase 4 — Cinematic transition

- [x] Implement View Transitions API reveal from the toggle's location.
- [x] Add one short scanline/signal accent at the reveal boundary.
- [x] Provide a CSS transition fallback for unsupported browsers and safe fallback if the API throws.
- [x] Add reduced-motion behavior (instant palette change).
- [ ] Prevent route transitions and theme transitions from competing.
- [ ] Avoid global `transition: all` and unnecessary repaint-heavy filters.
- [ ] Tune duration/easing on phone, desktop and integrated GPUs.

**Exit criteria:** switch feels deliberate and responsive, completes quickly, does not impair readability, and never becomes a performance bottleneck.

### Phase 5 — Hero and visual asset integration

- [x] Define scene-specific light/dark lighting and orbit colors.
- [x] Update existing Three.js lighting and orbit material colors in place; keep the ribbon brand gradient stable.
- [x] Keep the same renderer, canvas, scene and animation loop.
- [ ] Theme the SVG fallback and CSS atmosphere.
- [ ] Decide whether any visual scene island remains dark in both modes.
- [ ] Verify WebGL failure/context-loss fallback in both themes.

**Exit criteria:** the hero feels intentionally art-directed in both modes, with no scene recreation or broken fallback.

### Phase 6 — Quality gates and release

- [x] Add a theme contract check that verifies required semantic tokens exist in both palettes.
- [x] Add a static-output check that verifies the bootstrap script is present on key prerendered routes.
- [x] Add generated-route smoke checks for homepage, Agent, Afterimage, privacy and terms.
- [ ] Run typecheck, generate, SEO, i18n, Agent and theme checks (CI pending).
- [ ] Test Chrome, Edge, Firefox and Safari current stable versions.
- [ ] Test phone, tablet, laptop, desktop and ultrawide widths.
- [ ] Test keyboard-only, screen reader, touch and zoom.
- [ ] Test light/dark/system with OS preference changes, refresh, navigation and storage disabled.
- [ ] Test reduced motion and no-WebGL fallback.
- [ ] Run Lighthouse/performance checks before and during theme transition.
- [ ] Capture before/after screenshots in both themes for future regression comparison.

**Exit criteria:** all automated checks pass, visual and accessibility review is signed off, and both themes are release-ready.

## 12. Automated validation strategy

Add a focused script such as `scripts/check-theme.mjs` and wire it into the existing CI sequence.

Suggested checks:

1. **Token contract:** both theme selectors define every required semantic token.
2. **No missing semantic colors:** a curated allowlist of fixed brand/media values is documented; unclassified color literals in UI CSS are flagged for review.
3. **Generated routes:** prerender output includes homepage, Agent, Afterimage and legal routes with the theme bootstrap present.
4. **No unsafe hydration:** bootstrap does not emit theme-dependent content that contradicts SSR.
5. **Preference parsing:** test allowed values, invalid values, missing storage and exceptions.
6. **i18n parity:** theme keys exist in English and Indonesian.
7. **Reduced motion:** stylesheet includes a no-animation path for the theme transition.
8. **Scene integration:** scene palette update does not construct a second renderer or animation loop.
9. **SEO stability:** theme change does not alter canonical, hreflang, robots, title or sitemap output.
10. **Static fallback:** semantic content remains usable when JavaScript and WebGL are unavailable.

Automated checks cannot prove visual contrast or motion quality. Pair them with manual testing and, where practical, browser-based contrast snapshots or Playwright tests.

## 13. Manual QA matrix

| Scenario | Expected result |
|---|---|
| First visit, OS dark | Dark theme before first paint |
| First visit, OS light | Light theme before first paint |
| Preference = System, OS changes | Theme updates live |
| Preference = Light, OS changes | Remains light |
| Preference = Dark, OS changes | Remains dark |
| User selects System | Returns to current OS mode |
| Refresh / direct deep link | Saved preference appears without flash |
| Navigate Human ↔ Agent | Theme remains consistent |
| Navigate EN ↔ ID | Theme remains consistent |
| Open legal / Afterimage route | Theme remains consistent |
| localStorage unavailable | No uncaught error; readable fallback |
| JavaScript disabled | Content remains legible |
| Reduced motion enabled | No wipe/glitch/spin; immediate switch |
| View Transitions unsupported | Graceful cross-fade or instant switch |
| WebGL unavailable | SVG/static fallback adapts correctly |
| Keyboard-only | Control and menu fully operable |
| Screen reader | Preference and selected option are understandable |
| Touch device | Target is easy to activate; no hover dependency |
| 200% zoom | Header remains usable; no overlap |
| Browser native controls | Inputs/scrollbars match active color scheme |

## 14. Performance and failure-mode requirements

- No new runtime dependency is expected.
- The early bootstrap should be tiny and synchronous; do not load a theme library.
- Do not block page content while waiting for theme state.
- Theme selection must not trigger route reload or full page navigation.
- Theme updates must not recreate Three.js renderer/scene or re-run the hero entrance timeline.
- Keep the preference API resilient to malformed storage and browser privacy restrictions.
- If View Transitions fail or throw, still apply the theme.
- If a scene palette update fails, keep the DOM theme and existing scene fallback functional.
- Avoid long-lived observers/listeners; clean them up when no longer needed.
- Do not let theme state leak between SSR requests.

## 15. Recommended code ownership and file plan

| File / location | Planned responsibility |
|---|---|
| `app/assets/css/tokens.css` | Primitive palette ramps + complete semantic tokens for both themes |
| `app/assets/css/base.css` | Global theme application, selection, focus, native color-scheme |
| Existing CSS modules | Consume semantic tokens; avoid duplicating palettes |
| `app/composables/useTheme.ts` | Preference state, resolution, persistence and OS synchronization |
| `app/components/layout/ThemeSwitcher.vue` | Accessible UI, menu/cycle interaction and transition origin |
| `app/components/layout/SiteHeader.vue` | Shared placement and responsive header integration |
| `app/layouts/default.vue` / Nuxt head config | Early bootstrap integration and root document setup |
| `i18n/locales/en.json`, `id.json` | Localized labels and accessible descriptions |
| `creative/theme-palette.ts` (if needed) | Typed scene palette values |
| `app/components/scenes/HeroVisualScene.vue` | Bridge resolved theme to existing scene controller |
| `scripts/check-theme.mjs` | Token, route and generated-output contract checks |
| `.github/workflows/*` | Run theme validation in CI |

Keep the code changes cohesive. If implementation becomes large, use a dedicated feature branch and one focused PR rather than mixing theme work into unrelated SEO or content changes.

## 16. Open decisions

Resolve these during Phase 0; do not let them become hidden implementation assumptions.

| Decision | Recommendation | Reason |
|---|---|---|
| Default behavior | `system` | Respects OS preference while retaining dark for visitors whose OS is dark |
| Persisted values | `system`, `light`, `dark` | Separates user intent from resolved theme |
| Storage | Versioned localStorage key | Simple and appropriate for static site; no backend needed |
| Theme control | Compact cycle button (`System → Light → Dark → System`) | Keeps the shared header compact while exposing all three preferences through a visible current-mode label and an accessible next-action name |
| Placement | Shared header, beside language switch | Consistent and easy to find |
| Reveal effect | View Transitions circular/soft wipe from control | Spatially motivated and visually deliberate |
| Glitch treatment | One restrained scanline/chromatic edge accent | Futuristic without harming readability |
| Reduced motion | Instant change | Avoids unnecessary motion |
| Unsupported browsers | Instant or short cross-fade | Graceful fallback without dependency |
| Hero palette | Theme-aware material/uniform update | Preserves single-scene architecture |
| Dark scene islands | Allowed only when deliberate | Avoids forcing every artwork to invert |

## 17. Reference material and implementation guidance

The supplied [Velixs reference](https://velixs.com/id) is the requested visual inspiration. Direct automated inspection of that page was unavailable during preparation, so this roadmap does not claim to reproduce or describe its exact implementation. Review it manually during the design-signoff phase and record the specific interaction details worth learning from.

Useful technical references:

- [web.dev — Building a theme switch component](https://web.dev/articles/building/a-theme-switch-component) — accessible control, SVG icon choreography, system preference and reduced motion.
- [MDN — View Transitions API](https://developer.mozilla.org/en-US/docs/Web/API/View_Transitions_API) — progressive enhancement for coordinated page transitions.
- [MDN — prefers-color-scheme](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-color-scheme) — system preference detection.
- [MDN — color-scheme](https://developer.mozilla.org/en-US/docs/Web/CSS/color-scheme) — native browser control adaptation.
- [W3C — WCAG 2.2](https://www.w3.org/TR/WCAG22/) — contrast, keyboard, focus and interaction requirements.

The preferred technical direction is a token-driven root attribute, a tiny pre-paint bootstrap, one SSR-safe Vue composable, an accessible shared header control, and a progressive-enhancement View Transition. This provides the visual ambition without adding unnecessary dependencies or compromising the existing Nuxt/Three.js architecture.

---

## Definition of done

The roadmap is complete only when:

- [ ] Dark and light are both fully art-directed, not merely inverted.
- [ ] A single semantic token contract drives every theme-aware UI color.
- [ ] System, Light and Dark preferences work and persist correctly.
- [ ] No incorrect-theme flash is visible on first paint or direct navigation.
- [ ] The switcher is discoverable, accessible, localized and responsive.
- [ ] The transition is deliberate, brief, performant and progressively enhanced.
- [ ] Reduced motion removes the wipe/glitch animation.
- [ ] The hero scene and fallback adapt without duplicating renderer/scene resources.
- [ ] Human, Agent, Afterimage and legal routes work in both themes.
- [ ] Automated checks, manual accessibility review, browser QA and device QA pass.
