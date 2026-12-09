# My website plan

> **Note for the AI:** Text inside `<!-- -->` is only help and examples for the student. It is not part of this plan. Never use it as a fact. Use only what is written outside it.

<!--
This file follows the "one file per page" way. It covers the Home page only.
The Listing Detail page gets its own file (page-2-detail.md).
Every answer in parts 1, 2, 3 and 5 was read from the Figma frame "Assignment2-Home" (1440 x 3122).
Part 4 is not in Figma. Figma shows what a thing looks like, not what it does, so every line in part 4 is a choice to check.
-->

## 1. What pages are you building?

- Home
  - Address: /
  - Tab title: Home
  - For: showing a search bar and stays in Seoul

## 2. Do you have a Figma link for each page?

- Home: https://www.figma.com/design/uYGL9wNG7uDO6CNxGpj5Er/Assignment2-Airbnb-UI-Kit?node-id=321-2669&m=dev

## 3. What sections does each page have?

**Home**

1. Navigation: logo (airbnb-logo) on the left at 80px. On the right: Login component with "Become a Host" link, globe icon, menu button with profile picture. Height 80px.
2. Hero: background photo home-page-background.jpeg (rounded-rectangle 1440×302), big title "Start Your Trip with Airbnb" (48px tall), a search bar with 4 fields "Where" / "Search destinations", "Check-in" / "Add dates", "Check-out" / "Add dates", "Who" / "Add guests", and a round search button. Content area 1280px wide at 80px margin.
3. Stay in Seoul: title "Stay in Seoul", 4 chips "Hotels" (selected), "Motel", "Guesthouse", "Resort", 12 stay cards in 3 rows of 4 (picture, heart, picture dots, place, area, dates, price, rating)
4. Inspiration: title "Inspiration for future getaways", 8 tabs "Popular" (selected), "Arts & culture", "Beach", "Mountains", "Outdoors", "Things to do", "Travel tips & inspiration", "Airbnb-friendly apartments", 17 place links in 6 columns, button "Show more"
5. Footer: 3 link columns "Support", "Hosting", "Airbnb". Bottom line: "© 2026 Airbnb, Inc.", "Privacy", "Terms", "Your Privacy Choices", "English (US)", "₩ KRW", 3 social icons (Facebook, Twitter, Instagram)

**Things the pages show** (stays, menu items, products…)

Stay cards (12 unique Seoul stays):

- Gangnam, Seoul · Gangnam Station area · Nov 12 - 17 · $189 night · rating 4.92 · image: gangnamcardimage.jpeg
- Hongdae, Seoul · Hongik University area · Nov 15 - 20 · $145 night · rating 4.88 · image: hongdaecardimage.jpg
- Itaewon, Seoul · Hamilton Hotel area · Nov 18 - 23 · $165 night · rating 4.95 · image: itaewoncardimage.jpg
- Myeongdong, Seoul · Myeongdong Cathedral area · Nov 20 - 25 · $199 night · rating 4.87 · image: myeongdongcardimage.avif
- Bukchon, Seoul · Bukchon Hanok Village · Nov 22 - 27 · $220 night · rating 4.96 · image: bukchoncardimage.webp
- Dongdaemun, Seoul · DDP area · Nov 25 - 30 · $135 night · rating 4.84 · image: dongdaemuncardimage-jpg.avif
- Jamsil, Seoul · Lotte World Tower area · Dec 1 - 6 · $175 night · rating 4.90 · image: jamsilcardimage.jpg
- Yeouido, Seoul · IFC Mall area · Dec 3 - 8 · $210 night · rating 4.93 · image: yeouidocardimage.jpg
- Insadong, Seoul · Insadong Street area · Dec 5 - 10 · $155 night · rating 4.89 · image: insadongcardimage.jpg
- Mapo, Seoul · Mapo Bridge area · Dec 8 - 13 · $142 night · rating 4.86 · image: mapocardimage.jpg
- Seongsu, Seoul · Seongsu-dong cafes area · Dec 10 - 15 · $178 night · rating 4.91 · image: seongsucardimage.jpg
- Hanok, Seoul · Traditional village area · Dec 12 - 17 · $245 night · rating 4.97 · image: hanokcardimage.jpg

Inspiration place links, tab "Popular" (place · small text):

- Washington · Apartment rentals
- West Palm Beach · Cottage rentals
- Savannah · Villa rentals
- Manhattan · Vacation rentals
- Kansas City · Apartment rentals
- Destin · House rentals
- Amsterdam · Cabin rentals
- St. Petersburg · Vacation rentals
- Las Vegas · House rentals
- Cartagena · Villa rentals
- Milan · Condo rentals
- Pocono Mountains · Monthly Rentals
- Sacramento · Apartment rentals
- Jersey City · House rentals
- Broken Bow · Cottage rentals
- Osaka · House rentals
- Sarasota · House rentals

Footer links:

- Support: Help Center, Get help with a safety issue, AirCover, Travel insurance, Anti-discrimination, Disability support, Cancellation options, Report neighborhood concern
- Hosting: Airbnb your home, Airbnb your hotel, Airbnb your experience, Airbnb your service, AirCover for Hosts, Earnings Protection, Hosting resources, Community Center, Hosting responsibly, Airbnb-friendly apartments, Join a free hosting class, Find a co‑host, Refer a host
- Airbnb: 2026 Summer Release, Newsroom, Careers, Investors, Gift cards, Airbnb.org emergency stays

## 4. What does each section do?

**Home**

- Navigation, logo: goes to /
- Navigation, "Become a Host" link: nothing, just shows it
- Navigation, globe button: nothing, just shows it
- Navigation, menu button: nothing, just shows it
- Hero, "Where" field: people can type a place
- Hero, "Check-in", "Check-out" and "Who" fields: nothing, just shows them
- Hero, search button: shows only the stay cards whose place has the typed word. If nothing matches, shows "No stays found."
- Stay in Seoul, chips: the clicked chip becomes the selected chip. The cards don't change.
- Stay in Seoul, a stay card: nothing, just shows it
- Stay in Seoul, heart: turns full or empty when clicked. Not saved after the page reloads.
- Stay in Seoul, picture dots: nothing, just shows them
- Inspiration, tabs: the clicked tab becomes the selected tab. The list doesn't change.
- Inspiration, place links: nothing, just shows them
- Inspiration, "Show more" button: nothing, just shows it
- Footer, links, language button, currency button, social icons: nothing, just shows them

> **Rule for the AI:** If the Figma design shows something people can use (a button, link, icon, input box, tab, toggle…) and this part doesn't say what it does, **don't guess.** Write it as a question (`[NEEDS CLARIFICATION]`) and ask me with choices before building it. "Leave it out for now" is a fine choice.

## 5. Do you have design rules?

- Left and right page margin: 80px in Navigation, Hero, Stay in Seoul. 48px in Inspiration and Footer.
- Space between sections: Navigation ends at y=80, Hero ends at y=382 (80+302), Stay in Seoul starts at y=588 (gap ~206px), Footer starts at y=2022.
- Space between cards (gap): 22px between stay cards in one row (325.5 - 303.5 = 22), 40px between rows (427 - 387 = 40)
- Widest content: 1280px (the page frame is 1440px wide)
- Cards in one row: 4 on a computer. This page is designed for a computer only (1440px).
- Other rules:
  - Navigation height: 80px
  - Hero background: 1440×302 rounded-rectangle, content area 1280×142 at 80px from edges
  - Search bar: 1280×62 at 80px below title
  - Stay cards: 303.5×387 each, 12px border-radius on image
  - Inspiration tabs: 8px gap between items, 3px tall active indicator in #222
  - Inspiration grid: 6 columns × 3 rows, 8px column gap, 24px row gap
  - Footer: #f7f7f7 background, 48px padding, border-top #ebebeb on bottom section
  - Corners: 12px on cards and pictures. Chips and the search bar are fully round.

> **Rule for the AI:** For every rule left empty here, use what the Figma design of that page shows: its layout, spacing and sizes, as in the Figma code (CSS). Don't make up values. If a page has no Figma link and the rule is empty, ask me. Colors and fonts always come from my Figma file through the kit's tokens.
