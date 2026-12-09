---
kind: component
components: [UserMenu, LanguageMenu]
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/uYGL9wNG7uDO6CNxGpj5Er/Assignment2-Airbnb-UI-Kit?node-id=519-2864
facts_complete: true
open_questions: 0
---

# UserMenu & LanguageMenu Component Plan

## 1. Request and Applied Rules

- Requested work: Build UserMenu and LanguageMenu components from Figma designs
- Figma nodes: 519-2864, 519-2896, 520-3285, 520-3347, 519-2907, 519-2936, 520-3354
- Target code/token version: current tokens.css with Airbnb palette

## 2. Component Roles

| Component | Role | Items |
|---|---|---|
| UserMenu | Dropdown menu from profile avatar | Wishlists, Trips, Messages, Notifications, Help Center |
| LanguageMenu | Dropdown menu from globe icon | English, 繁體中文，日本語，한국어 |

## 3. Files to Create/Update

- Create: `src/components/UserMenu/UserMenu.tsx`, `UserMenu.css`, `UserMenu.stories.tsx`
- Create: `src/components/LanguageMenu/LanguageMenu.tsx`, `LanguageMenu.css`, `LanguageMenu.stories.tsx`
- Update: `src/pages/HomePage.tsx` (integrate UserMenu into header)
- Update: `src/pages/ListingDetailPage.tsx` (integrate UserMenu into header)

## 4. State Variants

Both components support: Default, Hover, Pressed, Selected states with 180ms transitions.

## 5. User Review

- Approved revision: pending
