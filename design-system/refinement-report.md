# Proposal Generator design-system refinement — v1.1

The standalone HTML retains all seven sections, all 20 primitives, all 48 original button examples/actions, embedded Figtree fonts, the documentation layout, and existing interactions. No application source files were changed. This refinement updates the local HTML; it does not redeploy the earlier Vercel preview.

## Primary palette

| Role | Token | Value |
|---|---|---|
| Vivid brand orange | `--brand-emphasis` | `#FF6701` |
| Red-orange energy | `--brand-energy` | `#FA491F` |
| Primary action / link | `--primary` | `#BD4200` |
| Primary hover | `--primary-hover` | `#A63700` |
| Primary active | `--primary-active` | `#882C00` |
| Selected tint | `--primary-subtle` | `#FFF0E5` |
| Selected hover tint | `--primary-subtle-hover` | `#FFECDF` |
| Yellow accent | `--accent` | `#FFCC01` |
| Warm background | `--background` | `#FAF8F4` |
| Surface | `--surface` | `#FFFDFA` |
| Elevated surface | `--surface-elevated` | `#FFFFFF` |
| Dark typography | `--foreground` | `#241E19` |

## Token architecture

Base → semantic → component. For example, `--brand-orange-700` → `--primary` → `.btn` background; `--red-800` → `--destructive-hover` → `.btn.danger:hover`. Shared semantic roles are consumed directly, without duplicate `button-primary-*` aliases.

Added orange, red-orange, yellow, warm-neutral, status, and shadow-alpha base palettes. Added/normalized primary hover, active, subtle and subtle-hover roles; on-color foregrounds; focus and border roles; destructive interaction states; elevated and muted surfaces; disabled foreground/background/border/indicator; overlay, spinner, and skeleton roles.

Normalized primitive font sizes, weights, line heights, spacing, control and icon sizes, radii, borders, focus offsets, overlay widths, layer order, motion durations, and the toast lifetime. One-off spacings were aligned to the existing 4px rhythm. Tiny checkmark and switch geometry has dedicated reusable tokens where rounding would impair alignment.

Swatch labels and the live contrast disclosure resolve from the active CSS tokens. The neutral ramp intentionally references base tokens because it documents the base layer.

## Raw values removed

- **61 raw color occurrences → 0** in stylesheet rules outside `:root` and inline style attributes. This includes white literals, the former blue/lilac palette, selected chips, destructive hover/active colors, reading surfaces, icon borders, spinner track, and backdrop.
- **200 raw dimension/time occurrences → 0** in primitive CSS selectors, including responsive variants. Replaced by shared foundation or component-size tokens.
- Inline style dimensions now use tokens too; swatch color fills reference semantic tokens or the documented neutral base scale.
- Primitive styles have no direct base-color references. Shadow recipes in the foundation layer consume base alpha values and are exposed as reusable elevation tokens.
- Renamed `.badge.blue` to `.badge.primary`; removed the blue-specific token vocabulary.

## Accessibility adjustments

The vivid orange `#FF6701` has only **2.92:1** contrast with white, so it is used with dark ink for brand emphasis. Primary actions use `#BD4200` with white at **5.33:1**. Red-orange `#FA491F` is also paired with dark ink, not white small text.

The selected-hover tint was refined from `#FFE3CE` to `#FFECDF`, raising orange text contrast from 4.34:1 to **4.65:1**. Disabled controls use solid, readable text rather than blanket opacity; disabled behavior remains native. Destructive red remains distinct from brand orange. Focus uses a 2px action-orange outline with a 3px offset. Status badges keep text/icons alongside color.

| Pair | Ratio | Target | Result |
|---|---:|---:|---|
| White on primary | 5.33:1 | 4.5:1 | Pass |
| White on primary hover | 6.63:1 | 4.5:1 | Pass |
| White on primary active | 8.72:1 | 4.5:1 | Pass |
| Primary on warm background | 5.02:1 | 4.5:1 | Pass |
| Selected chip / badge | 4.78:1 | 4.5:1 | Pass |
| Selected chip hover | 4.65:1 | 4.5:1 | Pass |
| Focus ring on surface | 5.25:1 | 3:1 | Pass |
| Focus ring on background | 5.02:1 | 3:1 | Pass |
| Control outline on surface | 3.79:1 | 3:1 | Pass |
| Disabled label on fill | 4.87:1 | 4.5:1 | Pass |
| Destructive label on surface | 6.14:1 | 4.5:1 | Pass |
| White on destructive | 6.23:1 | 4.5:1 | Pass |
| White on destructive hover | 8.22:1 | 4.5:1 | Pass |
| White on destructive active | 10.60:1 | 4.5:1 | Pass |
| Error badge | 5.44:1 | 4.5:1 | Pass |
| Success badge | 6.10:1 | 4.5:1 | Pass |
| Warning badge | 6.27:1 | 4.5:1 | Pass |
| Accent / avatar on yellow | 6.26:1 | 4.5:1 | Pass |
| Accent badge on tint | 8.70:1 | 4.5:1 | Pass |
| Muted body text on background | 5.59:1 | 4.5:1 | Pass |
| Ink on vivid orange | 5.64:1 | 4.5:1 | Pass |
| Ink on red-orange | 4.74:1 | 4.5:1 | Pass |

Ratios are calculated from the actual token values using sRGB relative luminance, not inferred from color names. These checks cover the listed pairings; they are not a claim of complete WCAG certification.

## Remaining literals and why

- Raw color values exist only in **base palette declarations**. Raw foundation measurements and shadow offsets belong in the token definitions themselves.
- Documentation-only geometry retains fixed sidebar widths, specimen/table proportions, layout breakpoints, and responsive showcase adjustments to preserve the existing canvas. They are not reusable product components. Native CSS media-query conditions use literal breakpoint values.
- SVG path/viewBox coordinates, checkmark rotations, `0`, `100%`, flex/grid ratios, and visibility endpoints are structural geometry, not theme choices.
- Embedded `@font-face` weight metadata and binary font data remain literal by specification.
- Written hex/size examples and palette guidance remain documentation. Actual swatch values and reported live contrast are generated from tokens. JavaScript color-conversion constants and scheduling bookkeeping remain algorithmic values; the user-facing toast lifetime is tokenized.

## Verification

- Seven sections and all 20 primitive categories preserved; original 48 button elements remain.
- All referenced CSS variables resolve; JavaScript parses and the browser reports no script errors.
- Desktop and 390px mobile layouts reviewed; no page-level horizontal overflow. The state matrix retains its intentional internal scroll area on compact screens.
- Dialog opening, focus wrap, Escape dismissal, menu opening/dismissal, tab changes, validation error/success, and toast feedback checked in the browser.
- Existing unrelated edits in application files were left untouched.

## Token change inventory

123 added names, 23 existing names changed, 9 legacy names retired/renamed. The final set has 185 tokens across palette, semantic roles, and foundation metrics.

### Added

| Token | Definition |
|---|---|
| `--accent-subtle` | `var(--yellow-50)` |
| `--amber-700` | `#785411` |
| `--avatar-lg` | `44px` |
| `--avatar-md` | `36px` |
| `--avatar-sm` | `28px` |
| `--border-accent` | `var(--yellow-900)` |
| `--border-focus` | `var(--primary)` |
| `--border-hover` | `var(--neutral-600)` |
| `--border-selected` | `var(--primary)` |
| `--border-width` | `1px` |
| `--brand-emphasis` | `var(--brand-orange-500)` |
| `--brand-energy` | `var(--brand-red-orange-500)` |
| `--brand-orange-100` | `#FFECDF` |
| `--brand-orange-50` | `#FFF0E5` |
| `--brand-orange-500` | `#FF6701` |
| `--brand-orange-700` | `#BD4200` |
| `--brand-orange-800` | `#A63700` |
| `--brand-orange-900` | `#882C00` |
| `--brand-red-orange-500` | `#FA491F` |
| `--chip-height` | `32px` |
| `--choice-check-height` | `4px` |
| `--choice-check-width` | `7px` |
| `--choice-size` | `18px` |
| `--destructive-active` | `var(--red-900)` |
| `--destructive-hover` | `var(--red-800)` |
| `--dialog-specimen-width` | `390px` |
| `--dialog-width` | `420px` |
| `--disabled-background` | `var(--neutral-100)` |
| `--disabled-border` | `var(--neutral-300)` |
| `--disabled-foreground` | `var(--neutral-500)` |
| `--disabled-indicator` | `var(--neutral-400)` |
| `--duration-skeleton` | `1800ms` |
| `--duration-spinner` | `800ms` |
| `--duration-toast` | `6000ms` |
| `--focus-offset` | `3px` |
| `--focus-ring` | `var(--primary)` |
| `--focus-width` | `2px` |
| `--font-size-meta` | `11px` |
| `--font-size-micro` | `10px` |
| `--foreground-inverse` | `var(--neutral-0)` |
| `--foreground-muted` | `var(--neutral-500)` |
| `--foreground-on-brand` | `var(--neutral-900)` |
| `--foreground-on-primary` | `var(--neutral-0)` |
| `--foreground-secondary` | `var(--neutral-600)` |
| `--green-50` | `#EBF3E9` |
| `--green-700` | `#326443` |
| `--icon-lg` | `18px` |
| `--icon-md` | `16px` |
| `--icon-sm` | `14px` |
| `--icon-stroke` | `1.7` |
| `--icon-xs` | `12px` |
| `--indicator-stroke` | `1.8px` |
| `--ink-alpha-03` | `#241E1908` |
| `--ink-alpha-04` | `#241E190A` |
| `--ink-alpha-07` | `#241E1912` |
| `--ink-alpha-14` | `#241E1924` |
| `--ink-alpha-40` | `#241E1966` |
| `--layer-navigation` | `5` |
| `--layer-popover` | `6` |
| `--layer-skip-link` | `20` |
| `--layer-toast` | `30` |
| `--layer-tooltip` | `3` |
| `--leading-copy` | `1.6` |
| `--line-body` | `26px` |
| `--line-caption` | `18px` |
| `--line-dialog` | `24px` |
| `--line-display` | `52px` |
| `--line-label` | `20px` |
| `--line-page` | `40px` |
| `--line-section` | `32px` |
| `--line-small` | `22px` |
| `--menu-width` | `220px` |
| `--neutral-25` | `#FFFDFA` |
| `--overlay-backdrop` | `var(--ink-alpha-40)` |
| `--popover-gap` | `8px` |
| `--primary` | `var(--brand-orange-700)` |
| `--primary-active` | `var(--brand-orange-900)` |
| `--primary-hover` | `var(--brand-orange-800)` |
| `--primary-subtle` | `var(--brand-orange-50)` |
| `--primary-subtle-hover` | `var(--brand-orange-100)` |
| `--radio-dot-size` | `6px` |
| `--red-50` | `#FBECEE` |
| `--red-700` | `#B42D37` |
| `--red-800` | `#95232C` |
| `--red-900` | `#781B24` |
| `--separator-vertical-height` | `24px` |
| `--shadow-control` | `0 1px 2px var(--ink-alpha-03)` |
| `--shadow-hover-ring` | `0 0 0 var(--focus-offset) var(--surface-muted)` |
| `--skeleton-avatar-size` | `36px` |
| `--skeleton-background` | `var(--neutral-100)` |
| `--skeleton-line-height` | `10px` |
| `--skeleton-opacity-min` | `.55` |
| `--space-half` | `2px` |
| `--spinner-size` | `14px` |
| `--spinner-stroke` | `1.5px` |
| `--spinner-track` | `var(--white-alpha-35)` |
| `--surface-active` | `var(--neutral-100)` |
| `--surface-hover` | `var(--neutral-50)` |
| `--surface-muted` | `var(--neutral-100)` |
| `--switch-height` | `20px` |
| `--switch-thumb` | `14px` |
| `--switch-touch-height` | `24px` |
| `--switch-touch-travel` | `19px` |
| `--switch-touch-width` | `40px` |
| `--switch-travel` | `13px` |
| `--switch-width` | `34px` |
| `--tab-panel-min-height` | `56px` |
| `--text-dialog` | `18px` |
| `--textarea-min-height` | `104px` |
| `--toast-live-width` | `380px` |
| `--toast-width` | `400px` |
| `--tooltip-arrow-size` | `4px` |
| `--tooltip-background` | `var(--neutral-900)` |
| `--touch-target` | `44px` |
| `--tracking-dialog` | `-.02em` |
| `--weight-bold` | `700` |
| `--weight-medium` | `500` |
| `--weight-regular` | `400` |
| `--weight-semibold` | `600` |
| `--white-alpha-35` | `#FFFFFF59` |
| `--yellow-50` | `#FFF5D6` |
| `--yellow-500` | `#FFCC01` |
| `--yellow-900` | `#584300` |
### Changed

| Token | Definition |
|---|---|
| `--accent` | `var(--yellow-500)` |
| `--accent-foreground` | `var(--yellow-900)` |
| `--destructive` | `var(--red-700)` |
| `--destructive-subtle` | `var(--red-50)` |
| `--neutral-100` | `#EEE8E0` |
| `--neutral-200` | `#DED6CD` |
| `--neutral-300` | `#C9BEB2` |
| `--neutral-400` | `#8C8075` |
| `--neutral-50` | `#FAF8F4` |
| `--neutral-500` | `#6D6259` |
| `--neutral-600` | `#594F47` |
| `--neutral-700` | `#473E37` |
| `--neutral-800` | `#342C26` |
| `--neutral-900` | `#241E19` |
| `--shadow-1` | `0 2px 6px var(--ink-alpha-04),0 1px 2px var(--ink-alpha-03)` |
| `--shadow-2` | `0 8px 24px var(--ink-alpha-07),0 2px 6px var(--ink-alpha-03)` |
| `--shadow-3` | `0 24px 64px var(--ink-alpha-14),0 4px 12px var(--ink-alpha-04)` |
| `--success` | `var(--green-700)` |
| `--success-subtle` | `var(--green-50)` |
| `--surface` | `var(--neutral-25)` |
| `--surface-elevated` | `var(--neutral-0)` |
| `--warning` | `var(--amber-700)` |
| `--warning-subtle` | `var(--yellow-50)` |
### Retired aliases

`--brand-active`, `--brand-hover`, `--brand-primary`, `--brand-subtle`, `--disabled-bg`, `--disabled-fg`, `--focus`, `--muted-foreground`, `--on-brand`. New names replace them rather than coexisting as duplicate aliases.
