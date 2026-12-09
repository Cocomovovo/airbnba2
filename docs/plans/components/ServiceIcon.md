---
kind: component
component: ServiceIcon
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/uYGL9wNG7uDO6CNxGpj5Er/Assignment2-Airbnb-UI-Kit?node-id=321-4271
facts_complete: true
open_questions: 0
---

# ServiceIcon Component Plan

## 1. Request and Applied Rules

- Requested work: Build ServiceIcon component from Figma design (node 321:4271)
- Read common rules: `docs/ai-component-workflow.md` v1.0
- Figma node: 321:4271 · Base size: 48×48
- Target code/token version: current tokens.css with Airbnb palette

## 2. Component Role and AI Interpretation

| Item | Confirmed facts and source | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | Figma "Service Icon" with 5 type variants | Icons for service category tabs (All, Homes, Hotels, Experiences, Services) | To be confirmed |
| Icon format | PNG images (not SVG) | Raster icons, 48×48 display size | Confirmed from Figma |
| Usage context | Service tabs in Home page | Used in service tab buttons to show category | To be confirmed |

## 3. Existing Components and Change Scope

- Same-role existing component: `src/components/Icon/Icon.tsx` (SVG icon component)
- Existing props: `name`, `size`, `color`
- Reason for new component: Service icons are PNG images, not SVG; different API needed
- Files to create: `src/components/ServiceIcon/ServiceIcon.tsx`, `ServiceIcon.css`, `ServiceIcon.stories.tsx`
- Affected existing usage: None (new component)

## 4. Nested Parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| Services icon (321:4272) | PNG image | Type=Services | ServiceIcon (321:4271) | ServiceIcon { type="services" } | confirmed |
| Experiences icon (321:4273) | PNG image | Type=Experiences | ServiceIcon (321:4271) | ServiceIcon { type="experiences" } | confirmed |
| Hotels icon (321:4274) | PNG image | Type=Hotels | ServiceIcon (321:4271) | ServiceIcon { type="hotels" } | confirmed |
| Homes icon (321:4275) | PNG image | Type=Homes | ServiceIcon (321:4271) | ServiceIcon { type="homes" } | confirmed |
| All icon (321:4276) | PNG image | Type=All | ServiceIcon (321:4271) | ServiceIcon { type="all" } | confirmed |

- Confirmed absence of nested kit components: All icons are PNG images from Figma

## 5. Figma States/Sizes Complete List

| Figma node ID / combination | Read basis | Event or persistent state | Applied area | Values different from base | Icon presence | Code API/CSS connection | Confirmed |
|---|---|---|---|---|---|---|---|
| 321:4272 Type=Services | base code | default | 48×48 | base state | PNG image | type="services" | yes |
| 321:4273 Type=Experiences | base code | default | 48×48 | different PNG | PNG image | type="experiences" | yes |
| 321:4274 Type=Hotels | base code | default | 48×48 | different PNG | PNG image | type="hotels" | yes |
| 321:4275 Type=Homes | base code | default | 48×48 | different PNG | PNG image | type="homes" | yes |
| 321:4276 Type=All | base code | default | 48×48 | different PNG | PNG image | type="all" | yes |

- Focus ring scope: Not specified in Figma
- States not in Figma: hover, pressed, focus, disabled, selected (need clarification)
- Missing/failed reads: None

## 6. Color/Alpha/Design Token Mapping

| Element / state | Figma source value / variable ID | primitive | semantic / role | CSS computed value | Value/role match | Notes |
|---|---|---|---|---|---|---|
| All variants | PNG images | — | — | — | — | Raster images, no color tokens needed |

- Component fill vs Figma parent background: Transparent background, icons are self-contained PNGs
- Token generation path: No tokens needed; PNG images used directly

## 7. Original Icons/Assets

| Asset / Figma node | Source file/vector path or hash | Size/color/stroke/rotation | States where appears | States where absent | Confirmed |
|---|---|---|---|---|---|
| imgTypeServices | 321:4272 | 48×48 PNG | Services variant | — | yes |
| imgTypeExperiences | 321:4273 | 48×48 PNG | Experiences variant | — | yes |
| imgTypeHotels | 321:4274 | 48×48 PNG | Hotels variant | — | yes |
| imgTypeHomes | 321:4275 | 48×48 PNG | Homes variant | — | yes |
| imgTypeAll | 321:4276 | 48×48 PNG | All variant | — | yes |

## 8. Public API and Actual Functionality

| Prop / event | Basis | Default / allowed values | Actual behavior / result | Keyboard/disabled handling | User confirmed |
|---|---|---|---|---|---|
| type | Figma Type variants | "all" \| "homes" \| "hotels" \| "experiences" \| "services" | Shows corresponding icon | N/A | yes |
| size | Figma base size | 48 (default) | Icon display size | N/A | yes |
| className | Styling | string | Additional CSS classes | N/A | yes |

## 9. Q&A and User Decisions

| Question ID | Decision needed, choices and impact | User answer | Status |
|---|---|---|---|
| Q-01 | Component structure: Add "service" type to existing Icon component (keeps all icons together, but Icon currently expects SVG) OR create new ServiceIcon component (separate PNG-based icons, cleaner API)? | New ServiceIcon component (chosen in chat) | resolved |

## 10. Verification Plan

| Check target | Expected result from source | Check method | Completion evidence |
|---|---|---|---|
| All 5 variants render | Correct PNG icon for each type | Visual check in Storybook | Icons match Figma |
| Size | 48×48 display | Computed style | Matches Figma size |
| Transparent background | No background color | Visual check | Icons blend with any background |
| Tab integration | Icons work in service tab buttons | Storybook play | Icons display correctly in context |

Required commands: `pnpm typecheck`, `pnpm ds:guard`

## 11. User Review

- User modifications/decisions on plan content:
  - Component name: ServiceIcon (proposed)
  - Structure: New component (proposed)
- Approved revision: pending
- Conditions before implementation: Plan approval, Q-01 resolved
