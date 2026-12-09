---
kind: component
component: Card
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/uYGL9wNG7uDO6CNxGpj5Er/Assignment2-Airbnb-UI-Kit?node-id=238-2494
facts_complete: true
open_questions: 0
---

# Card Component Plan

## 1. Request and Applied Rules

- Requested work: Build Card component from Figma design (node 238:2494)
- Read common rules: `docs/ai-component-workflow.md` v1.0
- Figma node: 238:2494 · Base size: 303×387
- Target code/token version: current tokens.css with Airbnb palette

## 2. Component Role and AI Interpretation

| Item | Confirmed facts and source | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | Figma "Card type= Default Card" | Stay card for Home page listings | To be confirmed |
| Clickable area | Full card bounds (303×387) | Entire card is clickable to go to listing detail | To be confirmed |
| Heart icon | 24×24 SVG at top-right (263px, 16px) | Toggle favorite, not persisted | To be confirmed |
| Picture dots | 49×6 ellipses at bottom center (127px, 273px) | Image carousel indicator, display only | To be confirmed |

## 3. Existing Components and Change Scope

- Same-role existing component: `src/components/Card/Card.tsx` (basic card with variants)
- Existing props: `variant?: CardVariant` with options including "stay"
- Reason for update: Current Card is generic; need specific stay card layout matching Figma
- Files to change: `src/components/Card/Card.tsx`, `Card.css`
- Affected existing usage: HomePage.tsx uses `Card variant="stay"`

## 4. Nested Parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| Heart icon (238:2496) | SVG | none | Card (238:2494) | Inline SVG | confirmed |
| Star icon (238:2506) | SVG | none | Card (238:2494) | Inline SVG | confirmed |
| Ellipses (238:2508) | SVG | none | Card (238:2494) | Inline SVG | confirmed |

- Confirmed absence of nested kit components: All icons are inline SVGs from Figma

## 5. Figma States/Sizes Complete List

| Figma node ID / combination | Read basis | Event or persistent state | Applied area | Values different from base | Icon presence | Code API/CSS connection | Confirmed |
|---|---|---|---|---|---|---|---|
| 238:2494 Default Card | base code | default | 303×387 card | base state | heart, star, ellipses | variant="stay" | yes |

- Focus ring scope: Not specified in Figma
- States not in Figma: hover, pressed, focus (need clarification)
- Missing/failed reads: None

## 6. Color/Alpha/Design Token Mapping

| Element / state | Figma source value / variable ID | primitive | semantic / role | CSS computed value | Value/role match | Notes |
|---|---|---|---|---|---|---|
| Image placeholder bg | #B0B0B0 | neutral-06 | — | var(--color-text-disabled) | no | Wrong role; image bg should use --color-surface-raised or similar |
| Location text | #222222 | shade-02 | text | var(--color-text) | yes | |
| Area text | #5E5E5E | neutral-08 | — | needs mapping | no | No semantic token for this muted text color |
| Dates text | #5E5E5E | neutral-08 | — | needs mapping | no | Same as area text |
| Price text | #222222 | shade-02 | text | var(--color-text) | yes | |
| Rating text | #222222 | shade-02 | text | var(--color-text) | yes | |
| Heart stroke | #FFFFFF | shade-01 | on-primary | var(--color-on-primary) | yes | |
| Heart fill opacity | 0.3 | — | — | opacity: 0.3 | yes | |
| Ellipse dots | #DDDDDD | neutral-03 | border | var(--color-border) | yes | |
| Active ellipse dot | #FFFFFF | shade-01 | on-primary | var(--color-on-primary) | yes | |

- Component fill vs Figma parent background: Card has white background, image area is separate
- Token generation path: Need to add mapping for #5E5E5E (Neutral 08) → propose --color-text-muted or use --color-text-secondary

## 7. Original Icons/Assets

| Asset / Figma node | Source file/vector path or hash | Size/color/stroke/rotation | States where appears | States where absent | Confirmed |
|---|---|---|---|---|---|
| imgHeart | 238:2494 | 24×24, fill #222222 0.3 opacity, stroke white 2px | Default | — | yes |
| imgStar1 | 238:2494 | 13.99×13.36, fill #222222 | Default | — | yes |
| imgGroup1 (ellipses) | 238:2494 | 49×6, 5 circles (1 white, 4 #DDDDDD) | Default | — | yes |

## 8. Public API and Actual Functionality

| Prop / event | Basis | Default / allowed values | Actual behavior / result | Keyboard/disabled handling | User confirmed |
|---|---|---|---|---|---|
| image | Figma image area | string (URL) | Shows card image | N/A | yes |
| location | Figma text | string | Location name (e.g., "Groveland, California") | N/A | yes |
| area | Figma text | string | Area description (e.g., "Yosemite National Park") | N/A | yes |
| dates | Figma text | string | Date range (e.g., "Oct 23 - 28") | N/A | yes |
| price | Figma text | number | Price per night (e.g., 289) | N/A | yes |
| rating | Figma text + star | number | Rating value (e.g., 4.91) | N/A | yes |
| isFavorite | Heart state | boolean (default false) | Heart filled/empty | N/A | yes |
| onFavoriteToggle | Heart click | function | Toggles favorite state | N/A | yes |
| onClick | Card click | function | Navigate to listing detail | N/A | to be confirmed |

## 9. Q&A and User Decisions

| Question ID | Decision needed, choices and impact | User answer | Status |
|---|---|---|---|
| Q-01 | Color #5E5E5E (Neutral 08) for area/dates text: use existing --color-text-secondary (#717171) or add new token --color-text-muted (#5E5E5E)? | Use existing token (chosen in chat) | resolved |

## 10. Verification Plan

| Check target | Expected result from source | Check method | Completion evidence |
|---|---|---|---|
| Default state and canvas bg | 303×387 card with image, text, icons | Computed style in Storybook | Matches Figma values |
| Heart icon | 24×24, white stroke, 0.3 opacity fill | Visual check | Matches Figma SVG |
| Star icon | 13.99×13.36, #222222 fill | Visual check | Matches Figma SVG |
| Ellipses | 49×6, 5 circles (1 white, 4 #DDDDDD) | Visual check | Matches Figma SVG |
| Text colors | Location #222222, area/dates #5E5E5E | Computed style | Matches Figma values |
| Click behavior | Card click navigates to listing | Storybook play | Event fires |
| Heart toggle | Click heart toggles state | Storybook play | State changes |

Required commands: `pnpm ai:check Card`, `pnpm ai:verify Card`, `pnpm typecheck`, `pnpm ds:guard`

## 11. User Review

- User modifications/decisions on plan content:
  - Component name: Card (variant="stay")
  - Structure: Single component with specific stay card layout
- Approved revision: pending
- Conditions before implementation: Plan approval, Q-01 resolved
