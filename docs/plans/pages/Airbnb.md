---
kind: page
site: Airbnb
revision: 3
status: approved
source_ref: my-docs/specs/plan.md; my-website/figma/Home.png; my-website/figma/Details.png
facts_complete: true
open_questions: 0
---

```page-spec
{
  "title": "Airbnb",
  "locale": "en",
  "catalog": {
    "Text": { "codeHash": "6a4988876058e71f062874b336212e9d0be9833fcec2949a77409f5818013fd7", "cssHash": "3324044cee78fc329d9cb2df9e9a6eeb153eef8c25f168a79ff797f875a43b5d", "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de", "tokensHash": "6431fd7214e2bcaf3e029f0f05325313e4cbe9de67014d0f05b8d7a9b65a0bbd" },
    "Link": { "codeHash": "9f173f62eeda46e00879a04169e253ca60ed733bdb9a40abd07a84319c6b7206", "cssHash": "b366b4d82603603d34e33c7733be2185ef0f163c1b6da7f22616a14a7a9b48bc", "dependencyHash": "dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894", "tokensHash": "6431fd7214e2bcaf3e029f0f05325313e4cbe9de67014d0f05b8d7a9b65a0bbd" },
    "IconButton": { "codeHash": "74a18609328cc083136d57b58a26fec89587b54e70de3fad5944bcb6487a9068", "cssHash": "a27e8a6f1ab6702d959f2edc200e965706d18d29a474486e29f47995835e56c8", "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de", "tokensHash": "6431fd7214e2bcaf3e029f0f05325313e4cbe9de67014d0f05b8d7a9b65a0bbd" },
    "Tabs": { "codeHash": "17af55844dab84a292b5a4b3ea3587668bca8655d20a3e1cb3856d96a4963ba4", "cssHash": "0a09328c73b881c3275b61a03e9b0608101c65241adda164c5ffa3901f110398", "dependencyHash": "dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894", "tokensHash": "6431fd7214e2bcaf3e029f0f05325313e4cbe9de67014d0f05b8d7a9b65a0bbd" },
    "Search": { "codeHash": "3585ebc4d94cf7b76f9482c4572b3b841e078b7f97db9d48947d18b17240eb39", "cssHash": "5310513f302f1713ef92aef04c8ca68982d09bd07d96bf9a38725cf8ec05da77", "dependencyHash": "0778067baa81a2b6b636b15bcb6f7db028bd535a783ef1ededc6fbf5c9485e3a", "tokensHash": "6431fd7214e2bcaf3e029f0f05325313e4cbe9de67014d0f05b8d7a9b65a0bbd" },
    "Card": { "codeHash": "b6afb317afa6409944b9d912c0c8bd012619c0225ba66d04d2605593e1223676", "cssHash": "4622b6439ee7ace70d3b7e59094db2302975d8bf1de951f810a8c22feabf1c36", "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de", "tokensHash": "6431fd7214e2bcaf3e029f0f05325313e4cbe9de67014d0f05b8d7a9b65a0bbd" },
    "Tag": { "codeHash": "6942312f4c3e594dccfb359cd3a1a35588dcb9cd3817995dc4db473ba9b3a74b", "cssHash": "a409b276e70a6b728991eadcc194764fd530b1abfbb1002bad4971885d816292", "dependencyHash": "dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894", "tokensHash": "6431fd7214e2bcaf3e029f0f05325313e4cbe9de67014d0f05b8d7a9b65a0bbd" },
    "Icon": { "codeHash": "b1dea3d1ba435fed9971acfdfcfabc13406de26beaf0b48f038178cceeb3a525", "cssHash": "90618475f26ad96e8828c508cc9ea804b463da82c89814896a777d24834fe580", "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de", "tokensHash": "6431fd7214e2bcaf3e029f0f05325313e4cbe9de67014d0f05b8d7a9b65a0bbd" },
    "Button": { "codeHash": "da912c8c17936676c2ba2b81b7a5fdf474d449b1a0af1cc1d30aa78eac1ee8f1", "cssHash": "ed428df37ec16685807c85f260315f1b9e9b074defc59352709710921e652c1c", "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de", "tokensHash": "6431fd7214e2bcaf3e029f0f05325313e4cbe9de67014d0f05b8d7a9b65a0bbd" }
  },
  "pages": [
    {
      "name": "Home",
      "path": "/",
      "evidence": "my-docs/specs/plan.md, my-website/figma/Home.png",
      "responsive": "1440px desktop only",
      "sections": [
        {
          "id": "navigation",
          "tag": "header",
          "items": [
            { "id": "logo", "component": "Link", "props": { "href": "/" }, "children": ["airbnb-logo"] },
            { "id": "become-host", "component": "Link", "props": { "href": "#" }, "children": ["Become a Host"] },
            { "id": "globe-btn", "component": "IconButton", "props": { "label": "Language", "variant": "ghost", "size": "sm" } },
            { "id": "menu-btn", "component": "IconButton", "props": { "label": "Menu", "variant": "ghost", "size": "sm" } }
          ]
        },
        {
          "id": "hero",
          "items": [
            { "id": "hero-bg", "image": "home-page-background", "alt": "Travel destination background" },
            { "id": "hero-title", "component": "Text", "props": { "as": "h1", "variant": "title" }, "children": ["Start Your Trip with Airbnb"] },
            { "id": "search", "component": "Search", "props": { "placeholder": "Search destinations" } }
          ]
        },
        {
          "id": "stay-in-seoul",
          "items": [
            { "id": "stay-title", "component": "Text", "props": { "as": "h2", "variant": "title" }, "children": ["Stay in Seoul"] },
            { "id": "chips", "component": "Tag", "props": { "variant": "chip" }, "children": ["Hotels", "Motel", "Guesthouse", "Resort"] },
            { "id": "stay-cards", "component": "Card", "props": { "variant": "stay" }, "children": ["12 stay cards"] }
          ]
        },
        {
          "id": "inspiration",
          "items": [
            { "id": "inspiration-title", "component": "Text", "props": { "as": "h2", "variant": "title" }, "children": ["Inspiration for future getaways"] },
            { "id": "tabs", "component": "Tabs", "props": {}, "children": ["Popular", "Arts & culture", "Beach", "Mountains", "Outdoors", "Things to do", "Travel tips & inspiration", "Airbnb-friendly apartments"] },
            { "id": "place-links", "component": "Link", "props": { "href": "#" }, "children": ["17 place links"] },
            { "id": "show-more", "component": "Button", "props": { "variant": "tertiary" }, "children": ["Show more"] }
          ]
        },
        {
          "id": "footer",
          "tag": "footer",
          "items": [
            { "id": "footer-links", "component": "Link", "props": { "href": "#" }, "children": ["Support", "Hosting", "Airbnb links"] },
            { "id": "footer-text", "component": "Text", "props": { "variant": "body-sm" }, "children": ["© 2026 Airbnb, Inc."] },
            { "id": "social-icons", "component": "IconButton", "props": { "variant": "ghost", "size": "sm" }, "children": ["Facebook", "Twitter", "Instagram"] }
          ]
        }
      ],
      "layout": {
        "navigation": { "height": "80px", "padding": "0 80px", "borderBottom": "1px solid var(--color-border)" },
        "hero": { "padding": "0 80px" },
        "stay-in-seoul": { "padding": "0 80px" },
        "inspiration": { "padding": "0 48px" },
        "footer": { "padding": "48px", "backgroundColor": "var(--color-surface)" }
      }
    },
    {
      "name": "ListingDetail",
      "path": "/listing",
      "evidence": "my-docs/specs/plan.md, my-website/figma/Details.png",
      "responsive": "1440px desktop only",
      "sections": [
        {
          "id": "navigation",
          "tag": "header",
          "items": [
            { "id": "logo", "component": "Link", "props": { "href": "/" }, "children": ["airbnb-logo"] },
            { "id": "become-host", "component": "Link", "props": { "href": "#" }, "children": ["Become a Host"] }
          ]
        },
        {
          "id": "title-row",
          "items": [
            { "id": "listing-title", "component": "Text", "props": { "as": "h1", "variant": "title" }, "children": ["Seoul House"] },
            { "id": "listing-subtitle", "component": "Text", "props": { "variant": "body" }, "children": ["Entire home in Myeongdong, Seoul, 3 guests · 3 bedrooms · 2 beds · 1 bathrooms"] },
            { "id": "share-btn", "component": "Button", "props": { "variant": "tertiary" }, "children": ["Share"] },
            { "id": "save-btn", "component": "Button", "props": { "variant": "tertiary" }, "children": ["Save"] }
          ]
        },
        {
          "id": "gallery",
          "items": [
            { "id": "gallery-images", "component": "Card", "props": { "variant": "gallery" }, "children": ["5 images"] },
            { "id": "show-photos", "component": "Button", "props": { "variant": "secondary" }, "children": ["Show All Photos"] }
          ]
        },
        {
          "id": "guest-favourite",
          "items": [
            { "id": "gf-badge", "component": "Card", "props": { "variant": "badge" }, "children": ["Guest favourite"] },
            { "id": "gf-rating", "component": "Text", "props": {}, "children": ["4.99", "764 reviews"] }
          ]
        },
        {
          "id": "highlights",
          "items": [
            { "id": "highlight-items", "component": "Text", "props": {}, "children": ["5 highlight items"] }
          ]
        },
        {
          "id": "about",
          "items": [
            { "id": "about-text", "component": "Text", "props": {}, "children": ["Listing description"] },
            { "id": "show-more", "component": "Button", "props": { "variant": "tertiary" }, "children": ["Show more"] }
          ]
        },
        {
          "id": "bedrooms",
          "items": [
            { "id": "bedrooms-title", "component": "Text", "props": { "as": "h2", "variant": "title" }, "children": ["Where you'll sleep"] },
            { "id": "bedroom-cards", "component": "Card", "props": { "variant": "bedroom" }, "children": ["5 bedroom cards"] }
          ]
        },
        {
          "id": "booking-card",
          "items": [
            { "id": "booking-content", "component": "Card", "props": { "variant": "booking" }, "children": ["Price, dates, guests, Reserve button"] }
          ]
        },
        {
          "id": "inspiration",
          "items": [
            { "id": "inspiration-title", "component": "Text", "props": { "as": "h2", "variant": "title" }, "children": ["Inspiration for future getaways"] },
            { "id": "tabs", "component": "Tabs", "props": {} },
            { "id": "place-links", "component": "Link", "props": { "href": "#" } }
          ]
        },
        {
          "id": "footer",
          "tag": "footer",
          "items": [
            { "id": "footer-links", "component": "Link", "props": { "href": "#" } },
            { "id": "footer-text", "component": "Text", "props": { "variant": "body-sm" }, "children": ["© 2026 Airbnb, Inc."] }
          ]
        }
      ],
      "layout": {
        "navigation": { "height": "81px", "padding": "0 80px" },
        "title-row": { "padding": "0 80px" },
        "gallery": { "padding": "0 80px" },
        "guest-favourite": { "padding": "0 160px" },
        "highlights": { "padding": "0 160px" },
        "about": { "padding": "0 160px" },
        "bedrooms": { "padding": "0 160px" },
        "inspiration": { "padding": "0 48px" },
        "footer": { "padding": "48px", "backgroundColor": "var(--color-surface)" }
      }
    }
  ]
}
```

# Website Assembly Plan

## 1. Request and Applied Rules

- Requested work: Build Home and ListingDetail pages from Figma designs
- Read common rules: `docs/ai-component-workflow.md` v1.0, `docs/ai/work-card.md` v1
- Read spec: `my-docs/specs/plan.md`, `my-docs/specs/spec.md`
- Figma screens: Home (321:2669), Details (321:2984) — captured 2026-12-07
- Target code/token version: current tokens.css with Airbnb palette

## 2. Pages

| Page | Route | Title | Evidence |
|---|---|---|---|
| Home | / | Home | my-docs/specs/plan.md, my-website/figma/Home.png |
| ListingDetail | /listing | Listing Detail | my-docs/specs/plan.md, my-website/figma/Details.png |

## 3. Catalog Parts

| Part | Status | Review scope | Versions |
|---|---|---|---|
| Text | starter, unchanged | full public API | codeHash: 6a4988876058e71f062874b336212e9d0be9833fcec2949a77409f5818013fd7 |
| Link | starter, unchanged | full public API | codeHash: 9f173f62eeda46e00879a04169e253ca60ed733bdb9a40abd07a84319c6b7206 |
| IconButton | starter, unchanged | full public API | codeHash: 74a18609328cc083136d57b58a26fec89587b54e70de3fad5944bcb6487a9068 |
| Tabs | starter, unchanged | full public API | codeHash: 17af55844dab84a292b5a4b3ea3587668bca8655d20a3e1cb3856d96a4963ba4 |
| Search | starter, unchanged | full public API | codeHash: 3585ebc4d94cf7b76f9482c4572b3b841e078b7f97db9d48947d18b17240eb39 |
| Card | starter, unchanged | full public API | codeHash: b6afb317afa6409944b9d912c0c8bd012619c0225ba66d04d2605593e1223676 |
| Tag | starter, unchanged | full public API | codeHash: 6942312f4c3e594dccfb359cd3a1a35588dcb9cd3817995dc4db473ba9b3a74b |
| Icon | starter, unchanged | full public API | codeHash: b1dea3d1ba435fed9971acfdfcfabc13406de26beaf0b48f038178cceeb3a525 |
| Button | **changed** | BLOCKED — needs `pnpm ds:review Button` | codeHash: da912c8c17936676c2ba2b81b7a5fdf474d449b1a0af1cc1d30aa78eac1ee8f1 |

## 4. Home Page (/)

### Sections

| Section | Parts | Layout | Copy/Data |
|---|---|---|---|
| Navigation | Link (logo → /, "Become a Host"), IconButton (globe, menu with profile) | 80px height, 80px margins | "Become a Host" |
| Hero | background, Text (h1), Search, IconButton (search button) | 1440×302 bg, 1280×142 content, 80px margins | "Start Your Trip with Airbnb", "Where", "Search destinations", "Check-in", "Add dates", "Check-out", "Who", "Add guests" |
| Stay in Seoul | Text (h2), Tag × 4, Card × 12 (3×4 grid), IconButton (heart) | 80px margins, 22px gap, 40px row gap | 12 stay cards (see data below) |
| Inspiration | Tabs (8), Link × 17 (6 cols), Button ("Show more") | 48px margins, 8px col gap, 24px row gap | "Inspiration for future getaways", 8 tabs, 17 place links |
| Footer | Link × 3 cols, Text, IconButton × 3 (social) | 48px padding, #f7f7f7 bg | Support/Hosting/Airbnb links, © 2026, social icons |

### Stay Cards Data (12 cards)

| # | Location | Area | Dates | Price | Rating |
|---|---|---|---|---|---|
| 1 | Gangnam, Seoul | Gangnam Station area | Nov 12 - 17 | $189 | 4.92 |
| 2 | Hongdae, Seoul | Hongik University area | Nov 15 - 20 | $145 | 4.88 |
| 3 | Itaewon, Seoul | Hamilton Hotel area | Nov 18 - 23 | $165 | 4.95 |
| 4 | Myeongdong, Seoul | Myeongdong Cathedral area | Nov 20 - 25 | $199 | 4.87 |
| 5 | Bukchon, Seoul | Bukchon Hanok Village | Nov 22 - 27 | $220 | 4.96 |
| 6 | Dongdaemun, Seoul | DDP area | Nov 25 - 30 | $135 | 4.84 |
| 7 | Jamsil, Seoul | Lotte World Tower area | Dec 1 - 6 | $175 | 4.90 |
| 8 | Yeouido, Seoul | IFC Mall area | Dec 3 - 8 | $210 | 4.93 |
| 9 | Insadong, Seoul | Insadong Street area | Dec 5 - 10 | $155 | 4.89 |
| 10 | Mapo, Seoul | Mapo Bridge area | Dec 8 - 13 | $142 | 4.86 |
| 11 | Seongsu, Seoul | Seongsu-dong cafes area | Dec 10 - 15 | $178 | 4.91 |
| 12 | Hanok, Seoul | Traditional village area | Dec 12 - 17 | $245 | 4.97 |

### Inspiration Links (17 under "Popular" tab)

Washington · Apartment rentals, West Palm Beach · Cottage rentals, Savannah · Villa rentals, Manhattan · Vacation rentals, Kansas City · Apartment rentals, Destin · House rentals, Amsterdam · Cabin rentals, St. Petersburg · Vacation rentals, Las Vegas · House rentals, Cartagena · Villa rentals, Milan · Condo rentals, Pocono Mountains · Monthly Rentals, Sacramento · Apartment rentals, Jersey City · House rentals, Broken Bow · Cottage rentals, Osaka · House rentals, Sarasota · House rentals

### Bindings

- Search: filter stay cards by place name, show "No stays found." when no match
- Heart (stay card): toggle full/empty, not persisted
- Chips: switch selected, cards don't change
- Tabs: switch selected, list doesn't change

## 5. ListingDetail Page (/listing)

### Sections

| Section | Parts | Layout | Copy/Data |
|---|---|---|---|
| Navigation | Link (logo → /, "Become a Host"), IconButton (globe, menu) | 81px height, 80px margins | "Become a Host" |
| Title row | Text (h1, subtitle), Button (Share), Button (Save) | 80px margins | "Seoul House", "Entire home in Myeongdong, Seoul, 3 guests · 3 bedrooms · 2 beds · 1 bathrooms", "Share", "Save" |
| Gallery | 5 images grid, Button ("Show All Photos") | 567px tall, 13.7px corners | "Show All Photos" |
| Guest favourite | Card (badge, rating, reviews) | — | "Guest favourite", "One of the most loved homes on Airbnb, according to guests", "4.99", "764", "Reviews" |
| Highlights | Text × 5 items with icons | 160px margins | 5 highlight items (see copy below) |
| Translation notice | Text, Link ("Show original") | grey box | "Some info has been automatically translated.", "Show original" |
| About this place | Text, Button ("Show more") | 160px margins | Listing description (see copy below) |
| Where you'll sleep | Text (h2), Card × 5 | 16px gap | "Where you'll sleep", 5 bedroom cards |
| Booking card | Card (price, dates, guests, Reserve) | 373×532, 12px corners, shadow | $500→$430/night, 4.99, 764 reviews, dates, guests, "Reserve", price breakdown |
| Inspiration | Same as Home | Same as Home | Same as Home |
| Footer | Same as Home | Same as Home | Same as Home |

### Highlights Copy

1. "Top 10% of homes" / "This home is highly ranked based on ratings, reviews and reliability."
2. "Near Annac Beach" / "Annac Beach is about an 8-min walk away, with the coast close by for a seaside outing."
3. "Roomy home with a full kitchen" / "A roomy private home with a full kitchen gives your group space to cook and settle in."
4. "Guests praise the cleanliness" / "Guests repeatedly praise the spotless rooms and thoughtful upkeep throughout the home."
5. "Hosted by Hani" / "Superhost · 6 years hosting" / "Learn more about summaries"

### About This Place Copy

"Hyeolgam | @stay_2572", "This is stay 2572, located on the way to Annac Coffee Street.", "We will try to provide a complete 'rest' for our guests.", "Stay 2572 provides a 40-pyeong space used by the host as a private house.", "(This is for 4 people)", "[Check-in and check-out time]", "Check-in: 15:00/Check-out: 11:00 (The check-in and check-out times are the promise of the host and the guest.)", "Early check-in and late check-out are not possible because it takes a lot of time to clean the accommodation. Thank you for your understanding.", "[Guest spaces/facilities]", "Bedroom 1, two air, Netflix, (host account available)", "Self-catering kitchen facilities (induction, microwave, water purifier, plates, utensils, etc.)", "Parking available, elevator available (indoor)", "Hair dryer, conditioner, body wash, toothpaste, towel, etc.", "Show more"

### Bedrooms (5 cards)

Bedroom 1: 1 queen bed, Bedroom 2: 1 queen bed, Bedroom 3: 1 queen bed, Bedroom 4: 1 queen bed, Bedroom 5: 2 queen bed

### Booking Card Data

- Price: $500 (crossed out) → $430/night
- Rating: 4.99, 764 reviews
- Check-in: 2/6/2023, Checkout: 2/11/2023
- Guests: 1 guest
- Reserve button (gradient #D33B53 to #C72D65)
- "You won't be charged yet"
- 500 × 5 nights: $2,500
- Long stay discount: -$400
- Cleaning fee: $200
- Service fee: $0
- Total before taxes: $2,300
- "Report this listing" link

### Bindings

- Save button: toggle heart full/empty, not persisted
- All other elements: display only

## 6. Design Rules

### Home
- Margins: 80px (Nav, Hero, Stay), 48px (Inspiration, Footer)
- Nav height: 80px
- Hero: 1440×302 bg, 1280×142 content
- Search bar: 1280×62
- Stay cards: 303.5×387, 22px gap, 40px row gap
- Inspiration: 6 cols × 3 rows, 8px col gap, 24px row gap
- Footer: #f7f7f7 bg, 48px padding

### ListingDetail
- Margins: 80px (Nav, Title, Gallery), 160px (main content), 48px (Inspiration, Footer)
- Nav height: 81px
- Gallery: 567px tall, 13.7px corners
- Booking card: 373×532, 12px corners, shadow
- Bedrooms: 5 in row, 16px gap
- Reserve button: gradient #D33B53→#C72D65, 8px radius, white text
- 250px space before Inspiration

## 7. Blockers

**Button part needs review**: The Button component was updated to match Airbnb Figma design. Before pages can use it, you must run `pnpm ds:review Button` in your terminal to create a review record.

## 8. Q&A

| Question ID | Decision needed | Student answer | Status |
|---|---|---|---|
| Q-01 | Button part is blocked — run `pnpm ds:review Button` first? | Pending | open |

## 9. User Review

- Plan contents: 2 pages (Home /, ListingDetail /listing) with all sections, copy, data, and layout from specs
- Blocker: Button needs `pnpm ds:review Button` before use
- Approved revision: pending
