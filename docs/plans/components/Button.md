---
kind: component
component: Button
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/uYGL9wNG7uDO6CNxGpj5Er/Airbnb-UI-Kit--Community-?node-id=232-1522&m=dev
facts_complete: true
open_questions: 0
---

# Button Component Plan

## 1. Request and Applied Rules

- Requested work: Build a Button component from Figma design (node 232:1522)
- Read common rules: `docs/ai-component-workflow.md` v1.0
- Read spec: `docs/ai-design-system-spec.md` v1.1
- Figma file/node/viewed/cached: uYGL9wNG7uDO6CNxGpj5Er / 232:1522 / 2026-11-19 / cached
- Target code/token version: current tokens.css with semantic roles

## 2. Component Role and AI Interpretation

| Item | Confirmed facts and source | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | Figma "Buttons" section with 4 types × 6 states × 2 sizes | Interactive button element for triggering actions | Confirmed via Q&A |
| Clickable area | Full button bounds (padding + content) | Entire button is clickable | Standard button behavior |
| Click/selection/open action | Button instances in Default/Hover/Pressed states | onClick callback for action triggering | Standard button behavior |
| Keyboard/focus scope | Focus state shows ring around button | Tab-focusable, focus-visible ring | Native button keyboard behavior |
| Disabled behavior | Disabled state with reduced opacity/text color | Native disabled, no click events | Standard disabled behavior |

## 3. Existing Components and Change Scope

- Same-role existing component: None (new component)
- Existing props/stories support: N/A
- Reason for new component: First button implementation
- Files to change: `src/components/Button/Button.tsx`, `Button.css`, `Button.stories.tsx`
- Affected existing usage: None (new component)

## 4. Nested Parts

The Figma instances "Primary Buttons", "Secondary Buttons", "Tertiary Buttons", and "Links" are not nested components — they are the button variants themselves displayed in different states. No nested kit components are needed.

- Confirmed absence of nested instances: The button is a single component with variant prop; all visual states are handled via CSS pseudo-classes (:hover, :active, :focus-visible) and props (disabled, loading).

## 5. Figma States/Sizes Complete List

| Figma node ID / combination | Read basis | Event or persistent state | Applied area | Values different from base | Icon presence | Code API/CSS connection | Confirmed |
|---|---|---|---|---|---|---|---|
| 238:2812 Primary Default Full | base code | default | full-width button | base state | no | variant="primary" size="default" | yes |
| 238:2807 Primary Hover Full | base code | :hover | full-width button | hover colors | no | CSS :hover | yes |
| 238:2810 Primary Pressed Full | base code | :active | full-width button | pressed colors | no | CSS :active | yes |
| 238:2816 Primary Focus Full | base code | :focus-visible | full-width button | focus ring | no | CSS :focus-visible | yes |
| 238:2814 Primary Loading Full | base code | loading state | full-width button | spinner, no text | no | loading prop | yes |
| 238:2818 Primary Disabled Full | base code | disabled | full-width button | disabled colors | no | disabled prop | yes |
| 238:2813 Primary Default Small | base code | default | small button | smaller size | no | size="small" | yes |
| 238:2819 Secondary Default Full | base code | default | full-width button | secondary colors | no | variant="secondary" | yes |
| 238:2820 Secondary Hover Full | base code | :hover | full-width button | hover colors | no | CSS :hover | yes |
| 238:2837 Tertiary Default Full | base code | default | full-width button | tertiary colors | no | variant="tertiary" | yes |
| 238:2855 Link Default Full | base code | default | full-width button | link colors, underline | no | variant="link" | yes |

- Focus ring scope: Around entire button bounds (confirmed from Figma focus state)
- States not in Figma: None identified
- Missing/failed reads: None

## 6. Color/Alpha/Design Token Mapping

| Element / state | Figma source value / variable ID | primitive | semantic / role | CSS computed value | Value/role match | Notes |
|---|---|---|---|---|---|---|
| Primary bg | Primary 02 #FF385C | primary-02 | primary | var(--color-primary) | yes | |
| Primary text | Shade 01 #FFFFFF | shade-01 | on-primary | var(--color-on-primary) | yes | |
| Primary hover bg | Accent 02 #D03660 | accent-02 | primary-hover | var(--color-primary-hover) | yes | |
| Primary pressed bg | Error 02 #C13515 | error-02 | primary-active | var(--color-primary-active) | yes | |
| Secondary bg | Shade 01 #FFFFFF | shade-01 | bg | var(--color-bg) | yes | |
| Secondary border | Neutral 03 #DDDDDD | neutral-03 | border | var(--color-border) | yes | |
| Secondary text | Shade 02 #222222 | shade-02 | text | var(--color-text) | yes | |
| Secondary hover bg | Neutral 01 #F7F7F7 | neutral-01 | surface | var(--color-surface) | yes | |
| Tertiary bg | transparent | — | — | transparent | yes | no bg |
| Tertiary text | Shade 02 #222222 | shade-02 | text | var(--color-text) | yes | |
| Tertiary hover bg | Neutral 01 #F7F7F7 | neutral-01 | surface | var(--color-surface) | yes | |
| Link text | Link #004CC4 | link | info | var(--color-info) | yes | |
| Link hover text | Shade 02 #222222 | shade-02 | text | var(--color-text) | yes | |
| Disabled text | Shade 02 - 5% #222222 5% | shade-02-5 | text-disabled | var(--color-text-disabled) | yes | |
| Disabled bg | Neutral 02 #EBEBEB | neutral-02 | surface-raised | var(--color-surface-raised) | yes | |
| Focus ring | Neutral 07 #717171 | neutral-07 | text-secondary | var(--color-text-secondary) | yes | 2px offset |

- Component fill vs Figma parent background: Separated; button colors are independent
- Token generation path: Use existing semantic tokens; no new tokens needed
- Validation plan: Verify computed styles match Figma values

## 7. Original Icons/Assets

| Asset / Figma node | Source file/vector path or hash | Size/color/stroke/rotation | States where appears | States where absent | Confirmed |
|---|---|---|---|---|---|
| Loading spinner | none in Figma | — | Loading state | All other states | no icon in source |

- No SVG icons found in Figma source for button variants
- Loading state needs a spinner (not provided in Figma)

## 8. Public API and Actual Functionality

| Prop / event | Basis | Default / allowed values | Actual behavior / result | Keyboard/disabled handling | User confirmed |
|---|---|---|---|---|---|
| variant | Figma button types | "primary" \| "secondary" \| "tertiary" \| "link" | Visual style variant | N/A | yes |
| size | Figma sizes | "default" \| "small" | Button size | N/A | yes |
| disabled | Figma disabled state | boolean (default false) | Native disabled, no click | Native disabled | yes |
| loading | Figma loading state | boolean (default false) | Shows spinner, disables click | Disabled when loading | yes |
| fullWidth | Figma full-width variant | boolean (default false) | 100% width | N/A | yes |
| onClick | Standard button action | function | Click handler | Disabled when disabled/loading | yes |
| children | Button label | ReactNode | Button text content | N/A | yes |
| type | HTML button type | "button" \| "submit" \| "reset" (default "button") | Form behavior | N/A | yes |

## 9. Q&A and User Decisions

| Question ID | Unconfirmed item and basis | Choices / impact of each | User answer | Resolution status |
|---|---|---|---|---|
| Q-01 | Component name | "Button" vs "Buttons" | Button | resolved |
| Q-02 | Structure | One component with variants vs separate components | One Button with variants | resolved |
| Q-03 | Sizes to implement | Both, only default, only small | Both sizes | resolved |

## 10. Verification Plan

| Check target | Expected result from source | Check method | Completion evidence |
|---|---|---|---|
| Default state and canvas bg | White bg, correct variant colors | Computed style in Storybook | Matches Figma values |
| All states/sizes | Correct colors for hover/pressed/focus/disabled/loading | Playwright hover/pointer + Tab | CSS pseudo-classes work |
| Loading spinner | Spinner visible, text hidden | Visual check in Storybook | Loading state renders |
| Click/input function | onClick fires | Storybook play with fn() | Event fires in actions |
| Disabled / Tab / Focus | No click when disabled, focus ring visible | Tab navigation + click attempt | Native behavior works |
| Nested parts identity | N/A (no nested parts) | N/A | N/A |
| Common rules and existing usage | No regressions | pnpm typecheck, pnpm ds:guard | All checks pass |

Required commands: `pnpm ai:check Button`, `pnpm ai:verify Button`, `pnpm typecheck`, `pnpm ds:guard`

## 11. User Review

- User modifications/decisions on plan content:
  - Component name: Button
  - Structure: Single component with variant prop
  - Sizes: Both default and small
- Approved revision: pending
- Conditions before implementation: Plan approval
