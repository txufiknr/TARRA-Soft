# Design System

This document defines the styling contract for the TARRA Soft website. Its purpose is to keep future pages and components visually consistent without forcing every page into the same layout or visual treatment.

The implementation source of truth is `app/assets/css/tokens.css`. This document explains how to use it.

## 1. Source-of-truth rules

1. **Tokens own shared design decisions.** Color, typography, spacing, radii, shadows, gradients, and motion values belong in `tokens.css` when they are reused or represent a system-wide decision.
2. **Components consume semantic tokens.** Component styles should use semantic variables such as `--color-text-primary`, not choose their own dark- or light-theme palette.
3. **Themes change token values, not component styles.** Dark is the default/no-JavaScript fallback. Light mode overrides semantic tokens under `:root[data-theme="light"]`.
4. **Components own composition.** Component stylesheets own layout, sizing, positioning, responsive behavior, and one-off visual geometry.
5. **No compensating theme patches by default.** `theme-overrides.css` is reserved for genuine exceptions or legacy components awaiting migration. Do not add a light-mode selector simply to restate a semantic color.
6. **Avoid premature abstraction.** One-off art direction can use a local value when it is genuinely unique. Promote it to a token when it becomes shared or expresses a reusable design decision.
7. **Preserve intentional page identity.** Portfolio, product, and concept pages may have distinct compositions, but must share the same semantic foundation and type/spacing primitives.

## 2. Token layers

### Primitive palette

The `--palette-*` variables are raw color ingredients. Use them to define semantic tokens; avoid using them directly in component styles.

### Semantic color contract

Use these semantic tokens in UI styles:

| Token | Intended use |
| --- | --- |
| `--color-canvas` | Main page background |
| `--color-canvas-raised` | Elevated page surfaces |
| `--color-surface` / `--color-surface-raised` | Cards, panels, and nested surfaces |
| `--color-surface-inset` | Inset or recessed surfaces |
| `--color-text-primary` | Main headings and body copy |
| `--color-text-secondary` | Supporting copy |
| `--color-text-muted` | Metadata and low-emphasis labels |
| `--color-text-inverse` | Text on inverse surfaces |
| `--color-link` / `--color-link-hover` | Links and interactive text |
| `--color-border` / `--color-border-strong` | Component boundaries |
| `--color-divider` | Subtle separators |
| `--color-accent-primary` / `--color-accent-secondary` | Brand emphasis and accents |
| `--color-accent-soft` | Tinted backgrounds |
| `--color-focus` | Keyboard focus indicators |
| `--color-success`, `--color-warning`, `--color-danger`, `--color-info` | Status and feedback |
| `--color-overlay` / `--color-scrim` | Overlays and modal backdrops |

Use the existing scene, glow, shadow, and gradient tokens for decorative effects where they fit. If a reusable effect is missing, define it centrally rather than duplicating slightly different values.

## 3. Typography

Use the shared font families:

- `--font-display` for display and editorial headings.
- `--font-body` for interface and reading text.
- `--font-mono` for technical labels, metadata, and instrumentation-style details.

Use the type scale instead of introducing arbitrary font sizes:

| Token | Intended use |
| --- | --- |
| `--type-display-xl`, `--type-display-lg` | Hero/display headings |
| `--type-heading-md` | Section and feature headings |
| `--type-stat` | Large metrics |
| `--type-body-lg`, `--type-body-md`, `--type-body-sm` | Body copy |
| `--type-label` | Labels and compact UI text |
| `--type-meta` | Metadata and technical captions |
| `--type-micro` | Very small, intentionally secondary labels only |

A component may use `clamp()` for a genuinely component-specific responsive heading, but prefer the shared scale when the hierarchy matches. Do not reduce value text when only a metadata label needs to be smaller.

## 4. Spacing, shape, and motion

Use the `--space-*` scale for repeated gaps and padding decisions. Use `--radius-control`, `--radius-card`, and `--radius-panel` for shared corner treatments. Use `--motion-fast`, `--motion-standard`, and `--motion-emphasis` for interaction timing.

These are starting primitives, not a requirement to force every layout onto a rigid grid. Unique compositions may use responsive values where needed.

## 5. Component stylesheet conventions

- Keep styles with their owning feature stylesheet; keep shared tokens in `tokens.css`.
- Prefer semantic color variables and shared type/spacing/motion tokens.
- Keep selectors scoped to the component or page they style.
- Avoid repeating the same declaration across theme selectors.
- Use `color-mix()` with semantic tokens for derived tints and borders where appropriate.
- Use `:focus-visible` and `--color-focus` for keyboard-visible focus.
- Respect `prefers-reduced-motion` for non-essential animation.
- Do not create a new token for every isolated pixel value. Tokens represent shared intent, not a substitute for all CSS values.

## 6. Theme implementation

The default `:root` values in `tokens.css` define the dark theme and safe fallback. The `:root[data-theme="light"]` block overrides the semantic values. Component styles should normally work in both themes without knowing which theme is active.

When adding a component:
1. Build it using semantic color tokens.
2. Check it in both dark and light themes.
3. Add a theme-specific rule only if the component has a real visual exception that cannot be expressed through the semantic contract.
4. If the exception is reusable, add or refine a token instead.

## 7. Incremental migration policy

The existing site contains legacy styles with hardcoded colors and typography, especially in older home-page sections and `theme-overrides.css`. Do not rewrite these wholesale just to satisfy this document. Migrate them in small, reviewable changes:

1. Replace hardcoded UI colors with the closest semantic token.
2. Move reusable typography values to the shared type scale.
3. Remove theme overrides made redundant by semantic tokens.
4. Keep art-direction colors local only when they are intentionally part of an illustration or scene.
5. Verify dark and light themes, responsive layouts, and reduced-motion behavior after each migration.

New code should follow this contract immediately. Existing code is considered compliant as it is migrated, not merely because this document exists.

## 8. Review checklist

Before merging a visual change, verify:

- [ ] Shared colors come from semantic tokens.
- [ ] Both dark and light themes retain readable contrast.
- [ ] Typography uses the shared scale where appropriate.
- [ ] Repeated spacing, radii, and motion use shared primitives.
- [ ] No duplicate theme override was added unnecessarily.
- [ ] Responsive behavior remains intentional.
- [ ] Keyboard focus and reduced-motion behavior remain usable.
- [ ] Unique decorative art direction has not been flattened into generic UI styling.
