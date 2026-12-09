---
kind: component
component: Toggle
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/uYGL9wNG7uDO6CNxGpj5Er/Assignment2-Airbnb-UI-Kit?node-id=234-4190
facts_complete: true
open_questions: 0
---

# Toggle Component Plan

## 1. Request and Applied Rules

- Requested work: Build Toggle component from Figma design (node 234:4190)
- Read common rules: `docs/ai-component-workflow.md` v1.0
- Figma node: 234:4190 · Base size: 48×32
- Target code/token version: current tokens.css with Airbnb palette

## 2. Component Role and AI Interpretation

| Item | Confirmed facts and source | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | Figma "Toggle" with On/Off states | Binary toggle switch for settings/preferences | To be confirmed |
| Size | 48×32 (Default/Hover), 52×36 (Focus) | Standard toggle size with focus ring expansion | Confirmed from Figma |
| Check icon | 16×16 checkmark in On state | Visual indicator when toggle is on | Confirmed from Figma |

## 3. Existing Components and Change Scope

- Same-role existing component: None (new component)
- Files to create: `src/components/Toggle/Toggle.tsx`, `Toggle.css`, `Toggle.stories.tsx`
- Affected existing usage: None (new component)

## 4. Nested Parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| Rectangle (track) | Shape | — | Toggle | Background track | confirmed |
| Circle (thumb) | Shape | — | Toggle | Draggable thumb | confirmed |
| Check icon | SVG | On state only | Toggle | Checkmark indicator | confirmed |

## 5. Figma States/Sizes Complete List

| Figma node ID / combination | Read basis | Event or persistent state | Applied area | Values different from base | Icon presence | Code API/CSS connection | Confirmed |
|---|---|---|---|---|---|---|---|
| 213:2156 Default, Off | base code | default | 48×32 | base state | no check | status=false | yes |
| 213:2153 Default, On | base code | default | 48×32 | track #222222, thumb right | check visible | status=true | yes |
| 213:2154 Hover, Off | base code | :hover | 48×32 | track #717171 | no check | status=false | yes |
| 213:2152 Hover, On | base code | :hover | 48×32 | track #222222, thumb right | check visible | status=true | yes |
| 213:2155 Focus, Off | base code | :focus-visible | 52×36 | border #222222 | no check | status=false | yes |
| 213:2151 Focus, On | base code | :focus-visible | 52×36 | border #222222 | check visible | status=true | yes |

## 6. Color/Alpha/Design Token Mapping

| Element / state | Figma source value / variable ID | primitive | semantic / role | CSS computed value | Value/role match | Notes |
|---|---|---|---|---|---|---|
| Track Off | #B0B0B0 | neutral-06 | — | #B0B0B0 | no | Needs mapping |
| Track On | #222222 | shade-02 | text | var(--color-text) | yes | |
| Track Hover Off | #717171 | neutral-07 | text-secondary | var(--color-text-secondary) | yes | |
| Thumb | #FFFFFF | shade-01 | bg | var(--color-bg) | yes | |
| Focus border | #222222 | shade-02 | text | var(--color-text) | yes | |
| Check icon | #222222 | shade-02 | text | var(--color-text) | yes | |

## 7. Public API and Actual Functionality

| Prop / event | Basis | Default / allowed values | Actual behavior / result | Keyboard/disabled handling | User confirmed |
|---|---|---|---|---|---|
| checked | Toggle state | boolean (default false) | On/Off visual state | N/A | yes |
| onChange | Toggle click | function | Toggles checked state | N/A | yes |
| disabled | Disabled state | boolean (default false) | Disabled appearance | Native disabled | yes |

## 8. Verification Plan

| Check target | Expected result from source | Check method | Completion evidence |
|---|---|---|---|
| Default Off | Gray track (#B0B0B0), thumb left | Visual check | Matches Figma |
| Default On | Dark track (#222222), thumb right, check visible | Visual check | Matches Figma |
| Hover Off | Darker gray track (#717171) | Storybook play with hover | Matches Figma |
| Focus | 52×36 with #222222 border | Storybook play with Tab | Matches Figma |
| Click toggles | Changes between On/Off | Storybook play | State changes |

Required commands: `pnpm typecheck`, `pnpm ds:guard`

## 9. User Review

- Approved revision: pending
- Conditions before implementation: Plan approval
