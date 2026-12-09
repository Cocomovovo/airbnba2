---
kind: component
component: Tooltip
revision: 1
status: review-required
source_kind: figma
source_url: https://www.figma.com/design/uYGL9wNG7uDO6CNxGpj5Er/Assignment2-Airbnb-UI-Kit?node-id=25
facts_complete: true
open_questions: 0
---

# Tooltip Component Plan

## 1. Request and Applied Rules

- Requested work: Build Tooltip component from Figma design (node 25)
- Read common rules: `docs/ai-component-workflow.md` v1.0
- Figma node: 25 (Tooltips with light/dark variants)
- Target code/token version: current tokens.css with Airbnb palette

## 2. Component Role and AI Interpretation

| Item | Confirmed facts and source | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | Figma "Tooltips" with light/dark variants | Informational popup with arrow pointer, title/body, × close button | Confirmed |
| Interaction | Hidden by default, opens on click/hover | Toggle visibility with smooth fade + offset | Confirmed |
| Close behavior | × button or click outside | Dismiss tooltip | Confirmed |

## 3. Existing Components and Change Scope

- Same-role existing component: None (new component)
- Files to create: `src/components/Tooltip/Tooltip.tsx`, `Tooltip.css`
- Files to update: `src/pages/ListingDetailPage.tsx`, `src/pages/HomePage.tsx`
- Affected existing usage: Add tooltips to "Learn more about summaries" and booking card fee explanations

## 4. Public API

| Prop / event | Basis | Default / allowed values | Actual behavior / result |
|---|---|---|---|
| variant | Figma variants | "light" \| "dark" | Visual style |
| title | Tooltip title | string | Bold title text |
| children | Tooltip body | ReactNode | Body content |
| trigger | Trigger element | ReactNode | Element that opens tooltip |
| placement | Position | "top" \| "bottom" \| "left" \| "right" | Tooltip position |

## 5. User Review

- Approved revision: pending
