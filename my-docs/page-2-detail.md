# My website plan

> **Note for the AI:** Text inside `<!-- -->` is only help and examples for the student. It is not part of this plan. Never use it as a fact. Use only what is written outside it.

<!--
This file follows the "one file per page" way. It covers the Listing Detail page only.
Every answer in parts 1, 2, 3 and 5 was read from the Figma frame "Assignment2-Detail" (1440 x 3026).
Part 4 is not in Figma. Figma shows what a thing looks like, not what it does, so every line in part 4 is a choice to check.
-->

## 1. What pages are you building?

- Listing Detail
  - Address: /listing
  - Tab title: Listing Detail
  - For: showing one stay with its photos, details, bedrooms and price

## 2. Do you have a Figma link for each page?

- Listing Detail: https://www.figma.com/design/uYGL9wNG7uDO6CNxGpj5Er/Assignment2-Airbnb-UI-Kit?node-id=321-2984&m=dev

## 3. What sections does each page have?

**Listing Detail**

1. Navigation: logo (airbnb-logo) on the left. In the middle a search pill with "Anywhere", "Any week", "Add guests" and a round search button. On the right: link "Become a Host", a globe icon button, a menu button with a profile picture. Height 81px.
2. Title row: stay title "Seoul House", subtitle "Entire home in Myeongdong, Seoul, 3 guests · 3 bedrooms · 2 beds · 1 bathrooms". On the right: button "Share" with a share icon, button "Save" with a heart icon.
3. Gallery: 1 big picture on the left and 4 small pictures in 2 rows of 2 on the right, button "Show All Photos" on the last picture. Images:
   - Large left (619×567): seoulhouseimage1-jpg.webp (layer: SeoulHouseimage1)
   - Top-right (311×284): seoulhouseimage2-jpg.webp (layer: SeoulHouseimage2)
   - Bottom-right top (311×284): seoulhouseimage3.jpg (layer: SeoulHouseimage3)
   - Bottom-right bottom (311×284): seoulhouseimage3-jpg.webp (layer: SeoulHouseimage4)
4. Guest favourite box: "Guest favourite" between two leaf pictures, text "One of the most loved homes on Airbnb, according to guests", rating "4.99" with 5 stars, "764" "Reviews".
5. Highlights: 5 rows, each with a small picture, a title and one line of text, then a small line "Learn more about summaries" with an info icon.
6. Translation notice: grey box "Some info has been automatically translated." with the link "Show original".
7. About this place: the first lines of the stay text, then button "Show more".
8. Where you'll sleep: title "Where you'll sleep", 5 bedroom cards in a row (picture, name, bed).
9. Booking card (on the right, next to sections 4 to 8): old price "$500" crossed out, price "$430" "night", rating "4.99", "764 reviews", boxes "CHECK-IN" "2/6/2023", "CHECKOUT" "2/11/2023", "GUESTS" "1 guest", button "Reserve", small text "You won't be charged yet", 4 price lines, "Total before taxes" "$2,300". Under the card: link "Report this listing" with a flag icon.
10. Inspiration: the same as on the Home page.
11. Footer: the same as on the Home page.

**Things the pages show** (stays, menu items, products…)

Highlights (title · text · icon):

- Top 10% of homes · This home is highly ranked based on ratings, reviews and reliability. · icon (trophy/award)
- Near Annac Beach · Annac Beach is about an 8-min walk away, with the coast close by for a seaside outing. · icon (beach)
- Roomy home with a full kitchen · A roomy private home with a full kitchen gives your group space to cook and settle in. · icon (kitchen)
- Guests praise the cleanliness · Guests repeatedly praise the spotless rooms and thoughtful upkeep throughout the home. · icon (sparkle/clean)
- Hosted by Hani · Superhost · 6 years hosting · icon (person/host)

About this place (the lines the Figma shows before "Show more"):

- Hyeolgam | @stay_2572
- This is stay 2572, located on the way to Annac Coffee Street.
- We will try to provide a complete 'rest' for our guests.
- Stay 2572 provides a 40-pyeong space used by the host as a private house.
- (This is for 4 people)
- [Check-in and check-out time]
- Check-in: 15:00/Check-out: 11:00 (The check-in and check-out times are the promise of the host and the guest.)
- Early check-in and late check-out are not possible because it takes a lot of time to clean the accommodation. Thank you for your understanding.
- [Guest spaces/facilities]
- Bedroom 1, two air, Netflix, (host account available)
- Self-catering kitchen facilities (induction, microwave, water purifier, plates, utensils, etc.)
- Parking available, elevator available (indoor)
- Hair dryer, conditioner, body wash, toothpaste, towel, etc.

Bedrooms:

- Bedroom 1 · 1 queen bed · image: bedroom1image.png (layer: Image (Bedroom1, 1 Queen sized bed))
- Bedroom 2 · 1 queen bed · image: bedroom2image.png (layer: Image (Bedroom 2))
- Bedroom 3 · 1 queen bed · image: bedroom3image.png (layer: image 1)
- Bedroom 4 · 1 queen bed · image: bedroom4image.png (layer: image 2)
- Bedroom 5 · 2 queen bed · image: bedroom5image.png (layer: Image (Bedroom 2))

Price lines in the booking card:

- 500 x 5 nights · $2,500
- Long stay discount · -$400
- Cleaning fee · $200
- Service fee · $0

Photos:

- 5 photos of the stay: seoulhouseimage1-jpg.webp, seoulhouseimage2-jpg.webp, seoulhouseimage3.jpg, seoulhouseimage3-jpg.webp

## 4. What does each section do?

**Listing Detail**

- Navigation, logo: goes to /
- Navigation, search pill: nothing, just shows it
- Navigation, "Become a Host" link, globe button, menu button: nothing, just shows them
- Title row, "Share" button: nothing, just shows it
- Title row, "Save" button: the heart turns full or empty when clicked. Not saved after the page reloads.
- Gallery, a picture: nothing, just shows it
- Gallery, "Show All Photos" button: nothing, just shows it
- Guest favourite box: nothing, just shows it
- Highlights, a row: nothing, just shows it
- Highlights, "Learn more about summaries": nothing, just shows it
- Translation notice, "Show original" link: nothing, just shows it
- About this place, "Show more" button: nothing, just shows it
- Where you'll sleep, a bedroom card: nothing, just shows it
- Booking card, "CHECK-IN", "CHECKOUT" and "GUESTS" boxes: nothing, just shows them
- Booking card, "Reserve" button: nothing, just shows it
- Booking card, price lines: nothing, just shows them
- Booking card, "Report this listing" link: nothing, just shows it
- Inspiration and Footer: the same as on the Home page

> **Rule for the AI:** If the Figma design shows something people can use (a button, link, icon, input box, tab, toggle…) and this part doesn't say what it does, **don't guess.** Write it as a question (`[NEEDS CLARIFICATION]`) and ask me with choices before building it. "Leave it out for now" is a fine choice.

## 5. Do you have design rules?

- Left and right page margin: 80px for the Navigation, Title row and Gallery. 160px for sections 4 to 9. 48px in Inspiration and Footer.
- Space between sections: content flows vertically with appropriate spacing. In the left column the sections are split by a thin line with 32px or 48px above and below it.
- Space between cards (gap): 9px between photos, 16px between bedroom cards, 24px between highlight rows.
- Widest content: 1280px for the Gallery, 1120px for sections 4 to 9 (left column 653px, booking card 373px).
- Cards in one row: 5 bedroom cards in a horizontal scroll row. Photos: 1 big picture and 4 small pictures in 2 rows of 2.
- Other rules:
  - Navigation height: 81px.
  - The Gallery block is 567px tall, rounded corners 13.7px.
  - The booking card is 373px wide and 532px tall, with 12px corners and a soft shadow.
  - Corners: 12px on boxes and the "Show more" button, 8px on bedroom pictures, the "Reserve" button and the grey notice box.
  - Reserve button: gradient from #D33B53 to #C72D65, 8px border-radius, white text.
  - There are 250px of empty space between the last section and Inspiration.
  - This page is designed for a computer only (1440px).

> **Rule for the AI:** For every rule left empty here, use what the Figma design of that page shows: its layout, spacing and sizes, as in the Figma code (CSS). Don't make up values. If a page has no Figma link and the rule is empty, ask me. Colors and fonts always come from my Figma file through the kit's tokens.
