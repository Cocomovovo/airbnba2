---
kind: component
component: Toast
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/uYGL9wNG7uDO6CNxGpj5Er/Assignment2-Airbnb-UI-Kit?node-id=321-2669
facts_complete: true
open_questions: 0
---

# Toast Component Plan

## 1. Request and Applied Rules

- Requested work: Build floating bottom-left toast notification component
- Read common rules: `docs/ai-component-workflow.md` v1.0
- Target code/token version: current tokens.css with Airbnb palette

## 2. Component Role and AI Interpretation

| Item | Confirmed facts and source | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | Toast notification for saved listings | Fixed bottom-left floating card | Confirmed |
| Trigger | After clicking Create in wishlist modal | Shows immediately on save | Confirmed |
| Auto-dismiss | 4 seconds | Fades out automatically | Confirmed |

## 3. Existing Components and Change Scope

- Same-role existing component: None (new component)
- Files to create: `src/components/Toast/Toast.tsx`, `Toast.css`
- Files to update: `src/pages/HomePage.tsx`
- Affected existing usage: WishlistModal save handler

## 4. Public API

| Prop / event | Basis | Default / allowed values | Actual behavior / result |
|---|---|---|---|
| message | Toast text | string | "Saved to {wishlistName}" |
| thumbnailSrc | Listing image | string | 44x44 rounded thumbnail |
| onChange | Change handler | function | Reopens wishlist modal |
| onDismiss | Dismiss handler | function | Hides toast |
| autoDismissMs | Auto-dismiss timing | number (default 4000) | Milliseconds before auto-dismiss |

## 5. User Review

- Approved revision: pending
