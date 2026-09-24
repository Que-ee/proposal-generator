# Proposal Generator — merged source of truth, v1.2

Canonical artifact: `proposal-generator-design-system.html` in this directory. This is the only merged implementation. `../docs/design-system.html` is preserved as the original Claude reference; it is not imported, linked as an implementation, or used to style the canonical showcase. The previous refinement report describes v1.1 and is historical.

## Inspection before editing

| Relevant difference | Orange system | Claude reference | Merge decision |
|---|---|---|---|
| Action colors | Accessible orange, warm neutrals | Blue/periwinkle brand, orange accent | Preserve orange direction |
| Controls | 32 / 40 / 48px | 30 / 36 / 44px | Adopt compact dimensions |
| Textarea | 104px; helper text | 96px; helper and count treatment | 96px with a live 500-character count |
| Chips | 32px, 6px corners | 30px, 4px corners | 30px, 4px, accessible control border |
| Radius scale | 4 / 6 / 8 / 12px | 4 / 8 / 14 / 20px | Preserve smaller orange-system corners |
| Tabs | 24px gaps, thin indicator | 20px gaps, compact label | 20px gaps, 36px control rhythm, same thin indicator |
| Docs | Seven portfolio sections, light guidance | Brand book and per-component contracts | Enrich original seven sections in place |
| Themes | Light-only semantic architecture | Light/dark plus repeated iframe CSS | One warm dark semantic remap; no duplicated components |
| Assets | Embedded Figtree, inline icons | Network fonts and iframe previews | Keep standalone embedded assets |

## Component geometry changed

- `--control-sm`: 32 → 30px; `--control-md`: 40 → 36px; `--control-lg`: 48 → 44px.
- Default button padding: 16 → 12px; small: 12 → 8px; large: 20 → 16px.
- Inputs and selects: explicit 36px height, 12px horizontal inset; fine 1px resting outline and a semantic hover/focus shift.
- `--textarea-min-height`: 104 → 96px; retains vertical resizing and helper text, adds a live count aligned alongside the helper.
- `--chip-height`: 32 → 30px; 6 → 4px radius; 4px internal gap; zero vertical padding; resting border now uses `--border-control` for adequate contrast.
- Tabs: 20px gap, compact 36px rhythm, existing 2px active rule.
- Error and success keep the normal field surface; their semantic border and adjacent message carry state. Disabled states retain the shared muted treatment.
- Touch interfaces retain 44px interactive targets. Geometry is identical between light and dark.
- Existing cards, dialogs, menus, typography, spacing scale, and overall portfolio structure retain their design direction.

## Documentation added / updated

Within the existing seven sections: brand book and principles, content-design rules, semantic-token consumption, deliberate exclusions, layout-token guidance, light/dark mapping table, iconography, and accessibility contract. Every existing primitive now has an expandable purpose/use, consumer-provides, and don't contract next to its existing example. Existing motion, keyboard and state guidance remains.

The system still uses **BASE TOKEN → SEMANTIC TOKEN → COMPONENT**. The only sparkle appears on the labeled **Generate proposal** button. That is a button specimen, not a generator composite.

## Existing primitives preserved

Button, Input, Textarea, Select, Checkbox, Radio, Switch, Badge, Tag/chip, Tooltip, Dropdown menu, Dialog, Toast, Skeleton, Tabs, Separator, Avatar, Icon button. These are the 18 distinct categories in both input files; earlier orange-copy text that said “20” was replaced with “all primitives” to correct the label, not reduce the system. All original element IDs and examples remain. The theme control is an instance of the existing Button primitive.

## Token changes

Light brand/action tokens and `--neutral-50: #FAF8F4` remain unchanged. Existing semantic roles are reused. Added control-padding aliases, layout-role aliases, separate `--foreground-on-destructive` and `--foreground-on-accent` pairs, and immutable warm-charcoal/orange/status bases for dark mapping.

### Changed existing foundation tokens

| Token | Before | After |
|---|---|---|
| `--chip-height` | `32px` | `30px` |
| `--control-lg` | `48px` | `44px` |
| `--control-md` | `40px` | `36px` |
| `--control-sm` | `32px` | `30px` |
| `--textarea-min-height` | `104px` | `96px` |

### Added base and role tokens

| Token | Definition |
|---|---|
| `--amber-300` | `#EAC773` |
| `--amber-dark-900` | `#332A16` |
| `--black-alpha-60` | `#00000099` |
| `--charcoal-100` | `#F3EBE2` |
| `--charcoal-300` | `#CBBCAF` |
| `--charcoal-500` | `#9D8C7C` |
| `--charcoal-700` | `#51453A` |
| `--charcoal-800` | `#352D26` |
| `--charcoal-850` | `#2B2520` |
| `--charcoal-900` | `#211D19` |
| `--charcoal-950` | `#171411` |
| `--control-padding-lg` | `var(--space-4)` |
| `--control-padding-sm` | `var(--space-2)` |
| `--control-padding-x` | `var(--space-3)` |
| `--foreground-on-accent` | `var(--accent-foreground)` |
| `--foreground-on-destructive` | `var(--foreground-on-primary)` |
| `--green-300` | `#8CCD9A` |
| `--green-dark-900` | `#182B20` |
| `--layout-grid-gap` | `var(--space-6)` |
| `--layout-gutter` | `var(--space-8)` |
| `--layout-gutter-small` | `var(--space-4)` |
| `--layout-section` | `var(--space-12)` |
| `--layout-shell` | `1344px` |
| `--orange-100` | `#FFCCA8` |
| `--orange-200` | `#FFB483` |
| `--orange-300` | `#FF9A5C` |
| `--orange-dark-800` | `#47291A` |
| `--orange-dark-900` | `#3B2418` |
| `--red-100` | `#FFD0D4` |
| `--red-200` | `#F6ADB2` |
| `--red-300` | `#F08F97` |
| `--red-dark-900` | `#391F24` |

## Dark semantic remap

Only semantic colors change under `:root[data-theme="dark"]`; component geometry and immutable base scales remain shared. No blue-black or periwinkle palette is imported.

| Role | Dark source | Resolved value |
|---|---|---|
| `--background` | `var(--charcoal-950)` | `#171411` |
| `--surface` | `var(--charcoal-900)` | `#211D19` |
| `--surface-elevated` | `var(--charcoal-850)` | `#2B2520` |
| `--surface-muted` | `var(--charcoal-800)` | `#352D26` |
| `--surface-hover` | `var(--charcoal-850)` | `#2B2520` |
| `--surface-active` | `var(--charcoal-800)` | `#352D26` |
| `--foreground` | `var(--charcoal-100)` | `#F3EBE2` |
| `--foreground-muted` | `var(--charcoal-300)` | `#CBBCAF` |
| `--foreground-secondary` | `var(--charcoal-300)` | `#CBBCAF` |
| `--foreground-inverse` | `var(--charcoal-950)` | `#171411` |
| `--primary` | `var(--orange-300)` | `#FF9A5C` |
| `--primary-hover` | `var(--orange-200)` | `#FFB483` |
| `--primary-active` | `var(--orange-100)` | `#FFCCA8` |
| `--primary-subtle` | `var(--orange-dark-900)` | `#3B2418` |
| `--primary-subtle-hover` | `var(--orange-dark-800)` | `#47291A` |
| `--foreground-on-primary` | `var(--charcoal-950)` | `#171411` |
| `--foreground-on-destructive` | `var(--charcoal-950)` | `#171411` |
| `--foreground-on-accent` | `var(--yellow-900)` | `#584300` |
| `--accent-foreground` | `var(--amber-300)` | `#EAC773` |
| `--accent-subtle` | `var(--amber-dark-900)` | `#332A16` |
| `--border` | `var(--charcoal-700)` | `#51453A` |
| `--border-subtle` | `var(--charcoal-700)` | `#51453A` |
| `--border-control` | `var(--charcoal-500)` | `#9D8C7C` |
| `--border-hover` | `var(--charcoal-300)` | `#CBBCAF` |
| `--border-selected` | `var(--primary)` | `#FF9A5C` |
| `--border-focus` | `var(--primary)` | `#FF9A5C` |
| `--focus-ring` | `var(--primary)` | `#FF9A5C` |
| `--success` | `var(--green-300)` | `#8CCD9A` |
| `--success-subtle` | `var(--green-dark-900)` | `#182B20` |
| `--warning` | `var(--amber-300)` | `#EAC773` |
| `--warning-subtle` | `var(--amber-dark-900)` | `#332A16` |
| `--destructive` | `var(--red-300)` | `#F08F97` |
| `--destructive-hover` | `var(--red-200)` | `#F6ADB2` |
| `--destructive-active` | `var(--red-100)` | `#FFD0D4` |
| `--destructive-subtle` | `var(--red-dark-900)` | `#391F24` |
| `--disabled-background` | `var(--charcoal-800)` | `#352D26` |
| `--disabled-foreground` | `var(--charcoal-300)` | `#CBBCAF` |
| `--disabled-border` | `var(--charcoal-500)` | `#9D8C7C` |
| `--disabled-indicator` | `var(--charcoal-500)` | `#9D8C7C` |
| `--tooltip-background` | `var(--charcoal-100)` | `#F3EBE2` |
| `--skeleton-background` | `var(--charcoal-800)` | `#352D26` |
| `--overlay-backdrop` | `var(--black-alpha-60)` | `#00000099` |

## Accessibility checks

Calculated from the resolved sRGB token values in both themes. Text target 4.5:1; essential borders and focus rings 3:1. Every listed pair passes. This is a pairwise contrast and interaction verification, not a complete WCAG certification.

| Pair | Light | Dark | Minimum |
|---|---:|---:|---:|
| Primary label | 5.33:1 | 8.76:1 | 4.5:1 |
| Primary hover label | 6.63:1 | 10.58:1 | 4.5:1 |
| Primary active label | 8.72:1 | 12.63:1 | 4.5:1 |
| Selected chip | 4.78:1 | 6.91:1 | 4.5:1 |
| Selected chip hover | 4.65:1 | 6.27:1 | 4.5:1 |
| Disabled label | 4.87:1 | 7.30:1 | 4.5:1 |
| Destructive label | 6.23:1 | 7.93:1 | 4.5:1 |
| Destructive hover | 8.22:1 | 10.08:1 | 4.5:1 |
| Destructive active | 10.60:1 | 13.30:1 | 4.5:1 |
| Error label | 6.14:1 | 7.24:1 | 4.5:1 |
| Error badge | 5.44:1 | 6.51:1 | 4.5:1 |
| Success badge | 6.10:1 | 8.05:1 | 4.5:1 |
| Warning badge | 6.27:1 | 8.71:1 | 4.5:1 |
| Accent badge | 8.70:1 | 8.71:1 | 4.5:1 |
| Solid accent / avatar | 6.26:1 | 6.26:1 | 4.5:1 |
| Tooltip | 16.47:1 | 15.54:1 | 4.5:1 |
| foreground on background | 15.53:1 | 15.54:1 | 4.5:1 |
| foreground-muted on background | 5.59:1 | 9.92:1 | 4.5:1 |
| border-control on background | 3.63:1 | 5.66:1 | 3:1 |
| focus-ring on background | 5.02:1 | 8.76:1 | 3:1 |
| foreground on surface | 16.22:1 | 14.18:1 | 4.5:1 |
| foreground-muted on surface | 5.84:1 | 9.05:1 | 4.5:1 |
| border-control on surface | 3.79:1 | 5.16:1 | 3:1 |
| focus-ring on surface | 5.25:1 | 7.99:1 | 3:1 |
| foreground on surface-elevated | 16.47:1 | 12.82:1 | 4.5:1 |
| foreground-muted on surface-elevated | 5.93:1 | 8.18:1 | 4.5:1 |
| border-control on surface-elevated | 3.85:1 | 4.66:1 | 3:1 |
| focus-ring on surface-elevated | 5.33:1 | 7.22:1 | 3:1 |
| foreground on surface-muted | 13.54:1 | 11.44:1 | 4.5:1 |
| foreground-muted on surface-muted | 4.87:1 | 7.30:1 | 4.5:1 |
| border-control on surface-muted | 3.16:1 | 4.17:1 | 3:1 |
| focus-ring on surface-muted | 4.38:1 | 6.45:1 | 3:1 |

Browser checks: default/small/large buttons measured 36/30/44px; fields 36px; textarea 96px; chips 30px. Theme switching updates colors and live contrast labels. Character counts update as typed. Dialog focus wrap and Escape dismissal, menu arrow keys, tab switching, and validation error/success work in dark mode. Desktop and 390px mobile page boundaries were checked. No script errors were reported.

## Claude styling intentionally not adopted

- Blue/periwinkle branding, blue focus rings, blue-black surfaces, and blue selected states.
- Larger 8/14/20px corner scale, network-dependent fonts, duplicated iframe styles or dark components.
- Filter-based destructive hover colors; explicit semantic hover/active tokens remain.
- Weaker 3:1 disabled text: readable disabled labels retain at least 4.5:1 in both themes.
- A new typography scale, metric primitive, pill badges, avatar groups, or product-specific confirmation examples.

No new primitive category, composite, product template, gradient, neon, or glass treatment was introduced. No blue brand token is defined or referenced in the active canonical artifact. The untouched Claude input retains its historical palette for reference only. Application source files and the prior Vercel deployment were not changed.
