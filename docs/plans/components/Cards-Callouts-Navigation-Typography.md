---
kind: component
components: [Card, Callout, Navigation]
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/uYGL9wNG7uDO6CNxGpj5Er/Assignment2-Airbnb-UI-Kit?node-id=232-1780
facts_complete: true
open_questions: 0
---

# Card, Callout, Navigation Components Plan

## 1. Request and Applied Rules

- Requested work: Build Card, Callout, and Navigation components from Figma designs
- Read common rules: `docs/ai-component-workflow.md` v1.0
- Figma nodes: Cards (232:1780), Callouts (235:2642), Navigation (234:2096), Typography (245:3517)
- Target code/token version: current tokens.css with Airbnb palette

## 2. Component Roles and AI Interpretation

| Item | Confirmed facts and source | AI interpretation | User confirmation |
|---|---|---|---|
| Card role | Figma "Cards" section with 6 card sizes | Display information in compact format | Confirmed: One Card with variants |
| Callout role | Figma "Callouts" section with icons and boxes | Highlight important information | To be confirmed |
| Navigation role | Figma "Navigation" section with 3 sizes | Help users move between pages | To be confirmed |
| Typography | Figma "Typography" section with text styles | Text style reference (no component needed) | Informational only |

## 3. Card Component

### Variants (from Figma 232:1780)

| Variant | Size | Use case | Colors |
|---|---|---|---|
| Stay card | 303×387 | Home page stay listings | Image, heart icon, location, area, dates, price, rating |
| Booking card | 373×532 | Listing Detail booking sidebar | Price, dates, guests, Reserve button, price breakdown |
| Bedroom card | 324×429 | Listing Detail bedroom cards | Image, bedroom name, bed info |
| Guest favourite | 319×268 | Listing Detail badge | Badge, rating, reviews |
| Highlight card | 327×289 | Listing Detail highlights | Icon, title, description |
| Inspiration card | 477×509 | Inspiration place links | Place name, rental type |

### Colors (from Figma)
- Text: Shade 02 (#222222) → `var(--color-text)`
- Secondary text: Neutral 07 (#717171) → `var(--color-text-secondary)`
- Disabled text: Neutral 06 (#B0B0B0) → `var(--color-text-disabled)`
- Muted text: Neutral 08 (#5E5E5E)
- Background: Shade 01 (#FFFFFF) → `var(--color-bg)`
- Border: Neutral 03 (#DDDDDD) → `var(--color-border)`
- Success/Discounts: Discounts (#008A05) → `var(--color-success)`
- Primary: Primary 02 (#FF385C) → `var(--color-primary)`
- Shadow: Elevation 03 (DROP_SHADOW, #0000001F, offset 0,6, radius 16)

### Text Styles
- Body Copy/14pt Regular: 14px, weight 400
- Body Copy/14pt Semibold: 14px, weight 590
- Body Copy/16pt Regular: 16px, weight 400
- Body Copy/16pt Semibold: 16px, weight 590
- Body Copy/16pt Regular Underlined: 16px, weight 400, underlined
- Header/22pt Semibold: 22px, weight 590
- Mirco Text/10pt Semibold: 10px, weight 590

### API
```tsx
interface CardProps {
  variant?: "stay" | "booking" | "bedroom" | "badge" | "highlight" | "inspiration";
  children?: ReactNode;
  className?: string;
}
```

## 4. Callout Component

### Variants (from Figma 235:2642)
- Callout Icons: 32×32 icon buttons (3 instances)
- Callouts: 349×86 and 361×165 boxes

### API (proposed)
```tsx
interface CalloutProps {
  variant?: "info" | "warning" | "success";
  icon?: ReactNode;
  children?: ReactNode;
  className?: string;
}
```

## 5. Navigation Component

### Variants (from Figma 234:2096)
- Main Navigation: 1440×81 (full width, for pages)
- Compact Navigation: 352×48 (compact, for mobile/secondary)
- Extended Navigation: 743×63 (with search pill)

### API (proposed)
```tsx
interface NavigationProps {
  variant?: "main" | "compact" | "extended";
  children?: ReactNode;
  className?: string;
}
```

## 6. Typography Reference (from Figma 245:3517)

This is a reference section showing text styles, not a component to build. The text styles are already in tokens.css as `--text-type-*` tokens.

### Text Styles Mapping
- Header: 26px, weight 590 → `--text-type-header-22pt-semibold` (close match)
- Body Text (large): 19px, 24px, 21px → Various sizes
- Body Text (medium): 16px, 17px → `--text-body-1` (16px)
- Body Text (small): 14px → `--text-body-2` (14px)
- Micro Text: 10px, 12px → `--text-type-mirco-text-10pt-semibold`

## 7. Nested Parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| Card (238:2546) | unknown | none confirmed | Cards (232:1780) | Card { variant="stay" } | confirmed |
| Card (238:2547) | unknown | none confirmed | Cards (232:1780) | Card { variant="booking" } | confirmed |
| Card (238:2548) | unknown | none confirmed | Cards (232:1780) | Card { variant="inspiration" } | confirmed |
| Card (238:2549) | unknown | none confirmed | Cards (232:1780) | Card { variant="bedroom" } | confirmed |
| Card (238:2550) | unknown | none confirmed | Cards (232:1780) | Card { variant="stay" } | confirmed |
| Card (238:2551) | unknown | none confirmed | Cards (232:1780) | Card { variant="highlight" } | confirmed |
| Callout Icons (238:3067-3069) | unknown | none confirmed | Callouts (235:2642) | IconButton { size="sm" } | confirmed |
| Callouts (238:3070-3071) | unknown | none confirmed | Callouts (235:2642) | Callout (new component) | confirmed |
| Navigation (239:2831-2833) | unknown | none confirmed | Navigation (234:2096) | Navigation (new component) | confirmed |

## 8. Q&A

| Question ID | Decision needed | Student answer | Status |
|---|---|---|---|
| Q-01 | Card variants: Are the 6 Figma cards correctly mapped to stay/booking/bedroom/badge/highlight/inspiration? | Yes, mapping is correct (chosen in chat) | resolved |

## 9. Verification Plan

| Check target | Expected result | Check method |
|---|---|---|
| Card variants render | All 6 card types display correctly | Storybook visual check |
| Card colors match Figma | Colors use semantic tokens | Computed style check |
| Callout renders | Icon + box layout | Storybook visual check |
| Navigation variants | 3 sizes render correctly | Storybook visual check |
| Typography tokens | Text styles match Figma | Storybook Foundation → Typography |

Required commands: `pnpm typecheck`, `pnpm ds:guard`
