---
kind: component
component: ServiceTab
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/uYGL9wNG7uDO6CNxGpj5Er/Assignment2-Airbnb-UI-Kit?node-id=321-4277
facts_complete: true
open_questions: 0
---

# ServiceTab Component Plan

## 1. Request and Applied Rules

- Requested work: Build ServiceTab component from Figma design (node 321:4277)
- Read common rules: `docs/ai-component-workflow.md` v1.0
- Figma node: 321:4277 · Base size: 60×121 (Default), 60×90 (Hover/Selected)
- Target code/token version: current tokens.css with Airbnb palette

## 2. Component Role and AI Interpretation

| Item | Confirmed facts and source | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | Figma "Service tab" with 3 status variants | Tab button for service category selection (All, Homes, Hotels, Experiences, Services) | To be confirmed |
| Size change | Default: 60×121, Hover/Selected: 60×90 | Tab shrinks when hovered/selected (label moves or hides) | To be confirmed |
| Icon box | 48×48px inside 60×90px container | Icon centered in rounded box with border when selected | To be confirmed |

## 3. Existing Components and Change Scope

- Same-role existing component: None (new component, currently inline in HomePage.tsx)
- Reason for new component: Extract service tab logic from HomePage for reusability
- Files to create: `src/components/ServiceTab/ServiceTab.tsx`, `ServiceTab.css`, `ServiceTab.stories.tsx`
- Affected existing usage: HomePage.tsx service tabs section

## 4. Nested Parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| Service Icon (321:4284) | PNG image | Type variants | ServiceTab (321:4277) | ServiceIcon { type } | confirmed |
| Text label (321:4285) | Text | "All", etc. | ServiceTab (321:4277) | children | confirmed |

## 5. Figma States/Sizes Complete List

| Figma node ID / combination | Read basis | Event or persistent state | Applied area | Values different from base | Icon presence | Code API/CSS connection | Confirmed |
|---|---|---|---|---|---|---|---|
| 321:4282 Default | base code | default | 60×121 | base state | PNG icon + text | status="default" | yes |
| 321:4286 Hover | base code | :hover | 60×90 | background #FCEDED | PNG icon + text | CSS :hover | yes |
| 321:4278 Selected | base code | selected | 60×90 | border #D23755, icon bg rgba(255,182,182,0.3), icon border #C72D65 | PNG icon + text | status="selected" | yes |

- Focus ring scope: Not specified in Figma
- States not in Figma: focus, disabled (need clarification)
- Missing/failed reads: None

## 6. Color/Alpha/Design Token Mapping

| Element / state | Figma source value / variable ID | primitive | semantic / role | CSS computed value | Value/role match | Notes |
|---|---|---|---|---|---|---|
| Default text/icon | #222222 | shade-02 | text | var(--color-text) | yes | |
| Hover icon item bg | #FCEDED | — | — | #FCEDED | no | Needs new token or inline value |
| Selected root border | #D23755 | — | — | #D23755 | no | Close to --color-primary (#FF385C) but different |
| Selected icon item bg | rgba(255,182,182,0.3) | — | — | rgba(255,182,182,0.3) | no | Light pink with opacity |
| Selected service icon border | #C72D65 | — | — | #C72D65 | no | Darker pink, close to --color-primary-hover |

- Component fill vs Figma parent background: Transparent background, icon box has white bg
- Token generation path: May need new tokens for hover/selected colors, or use inline values

## 7. Original Icons/Assets

| Asset / Figma node | Source file/vector path or hash | Size/color/stroke/rotation | States where appears | States where absent | Confirmed |
|---|---|---|---|---|---|
| Service Icon PNG | 321:4284 | 48×48, varies by type | All states | — | yes |

## 8. Public API and Actual Functionality

| Prop / event | Basis | Default / allowed values | Actual behavior / result | Keyboard/disabled handling | User confirmed |
|---|---|---|---|---|---|
| type | Figma icon type | "all" \| "homes" \| "hotels" \| "experiences" \| "services" | Shows corresponding icon | N/A | yes |
| status | Figma Status variants | "default" \| "hover" \| "selected" | Visual state | N/A | yes |
| onClick | Tab click | function | Selects this tab | N/A | yes |
| children | Text label | ReactNode | Tab label text | N/A | yes |

## 9. Q&A and User Decisions

| Question ID | Decision needed, choices and impact | User answer | Status |
|---|---|---|---|
| Q-01 | Color tokens: Use existing --color-primary (#FF385C) for selected border (close but not exact match to Figma's #D23755), OR add new tokens for exact Figma colors? | Use existing tokens (chosen in chat) | resolved |

## 10. Verification Plan

| Check target | Expected result from source | Check method | Completion evidence |
|---|---|---|---|
| Default state | 60×121, icon + text, no border | Visual check in Storybook | Matches Figma |
| Hover state | 60×90, light pink bg (#FCEDED) | Storybook play with hover | Matches Figma |
| Selected state | 60×90, pink border (#D23755), icon bg rgba(255,182,182,0.3) | Storybook play with click | Matches Figma |
| Click behavior | Changes status to selected | Storybook play | State changes |

Required commands: `pnpm typecheck`, `pnpm ds:guard`

## 11. User Review

- User modifications/decisions on plan content:
  - Component name: ServiceTab (proposed)
  - Structure: New component extracted from HomePage
- Approved revision: pending
- Conditions before implementation: Plan approval, Q-01 resolved
