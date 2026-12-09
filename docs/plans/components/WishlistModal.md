---
kind: component
component: WishlistModal
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/uYGL9wNG7uDO6CNxGpj5Er/Assignment2-Airbnb-UI-Kit?node-id=321-2669
facts_complete: true
open_questions: 0
---

# WishlistModal Component Plan

## 1. Request and Applied Rules

- Requested work: Build Create wishlist modal component from scratch
- Read common rules: `docs/ai-component-workflow.md` v1.0
- Target code/token version: current tokens.css with Airbnb palette

## 2. Component Role and AI Interpretation

| Item | Confirmed facts and source | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | Modal for creating wishlists | Centered white rounded modal with dark backdrop | Confirmed |
| Trigger | Heart button click on listing cards | Opens modal without navigating | Confirmed |
| Save behavior | Creates wishlist, marks heart as saved | Pink fill with white outline | Confirmed |

## 3. Existing Components and Change Scope

- Same-role existing component: None (new component)
- Files to create: `src/components/WishlistModal/WishlistModal.tsx`, `WishlistModal.css`
- Files to update: `src/pages/HomePage.tsx`, `src/pages/ListingDetailPage.tsx`
- Affected existing usage: Heart button click handlers

## 4. Public API

| Prop / event | Basis | Default / allowed values | Actual behavior / result |
|---|---|---|---|
| isOpen | Modal visibility | boolean | Controls modal display |
| onClose | Close handler | function | Dismisses modal without saving |
| onSave | Save handler | function | Saves wishlist name and closes |
| listingTitle | Card title | string | Optional, for context |
| listingImage | Card image | string | Optional, for context |

## 5. User Review

- Approved revision: pending
