# Spec: Airbnb

## User stories

### Story 1 — Search for stays by destination (Priority: P1)

As a traveler, I want to search for stays by destination so that I can find places to stay.

Why P1: The hero section centers on the search bar; the page exists to show search results.

Acceptance scenarios:

1. Given I am on the Home page, When I type a place in the "Where" field and click the search button, Then only stay cards whose place matches the typed word are shown.
2. Given I typed a place that no stay matches, When I click the search button, Then the page shows "No stays found."

### Story 2 — Browse stays in a city (Priority: P1)

As a traveler, I want to browse stays in a specific city so that I can see my options.

Why P1: "Stay in Seoul" shows 12 stay cards with place, price, rating and dates.

Acceptance scenarios:

1. Given I am on the Home page, When the page loads, Then 12 stay cards are shown in 3 rows of 4 under "Stay in Seoul".
2. Given I see a stay card, Then it shows the place, area, dates, price per night and rating.

### Story 3 — Filter stays by type (Priority: P2)

As a traveler, I want to filter stays by type (Hotels, Motel, Guesthouse, Resort) so that I can narrow my choices.

Acceptance scenarios:

1. Given I am on the Home page, When I click a chip, Then that chip becomes selected.
2. Given a chip is selected, When I look at the stay cards, Then the cards do not change.

### Story 4 — Explore inspiration for future trips (Priority: P2)

As a traveler, I want to browse inspiration so that I can find ideas for future getaways.

Acceptance scenarios:

1. Given I am on the Home page, When the page loads, Then 17 place links are shown in 6 columns under "Inspiration for future getaways".
2. Given I see the inspiration tabs, When I click a tab, Then that tab becomes selected and the list does not change.

### Story 5 — Save favorite stays (Priority: P2)

As a traveler, I want to mark stays as favorites so that I can remember places I like.

Acceptance scenarios:

1. Given I see a stay card, When I click the heart, Then the heart turns full or empty.
2. Given I marked a heart and reload the page, When the page loads, Then the heart is empty again (not saved).

### Story 6 — View one stay's details (Priority: P1)

As a traveler, I want to view a stay's details so that I can learn about the property before booking.

Why P1: The Listing Detail page shows photos, description, highlights, host info and a booking card.

Acceptance scenarios:

1. Given I am on the Listing Detail page, When the page loads, Then I see the listing title "Seoul House", a photo gallery with 5 images, and a "Show All Photos" button.
2. Given I am on the Listing Detail page, When I look at the overview, Then I see the Guest favourite badge with rating 4.99 and 764 reviews.
3. Given I am on the Listing Detail page, When I look at the highlights, Then I see 5 highlight items with icons and descriptions.
4. Given I am on the Listing Detail page, When I look at the bedrooms, Then I see 5 bedroom cards in a row.
5. Given I am on the Listing Detail page, When I look at the right side, Then I see a booking card with price $430/night and a Reserve button (display only).

## Edge cases

- Search returns no matches: show "No stays found."
- No inspiration content: always show the 17 demo inspiration links (no empty state needed)

## Functional requirements

- FR-001: The logo MUST go to / when clicked.
- FR-002: The "Where" field MUST accept typed input.
- FR-003: The search button MUST filter stay cards by place. If nothing matches, it MUST show "No stays found."
- FR-004: Filter chips (Hotels, Motel, Guesthouse, Resort) MUST switch the selected chip on click. Cards do not change.
- FR-005: The heart icon on a stay card MUST toggle between full and empty on click. The state is not saved after reload.
- FR-006: Inspiration tabs MUST switch the selected tab on click. The list does not change.
- FR-007: "Check-in", "Check-out" and "Who" fields are display only.
- FR-008: Footer links, language button, currency button and social icons are display only.
- FR-009: "Become a Host" link, globe button and menu button are display only.
- FR-010: "Show more" button in Inspiration is display only.
- FR-011: "Share" button on Listing Detail is display only.
- FR-012: "Save" button on Listing Detail MUST toggle heart full/empty on click. Not saved after reload.
- FR-013: "Show All Photos" button on Listing Detail is display only.
- FR-014: "Show original" link on Listing Detail is display only.
- FR-015: Booking card on Listing Detail is display only.
- FR-016: "Report this listing" link on Listing Detail is display only.

## Key entities

- Stay card: place, area, dates, price per night, rating, picture
- Inspiration place link: place name, rental type
- Listing: title ("Seoul House"), location ("Entire home in Myeongdong, Seoul"), guests (3), bedrooms (3), beds (2), bathrooms (1), rating (4.99), reviews (764), price ($430/night), host ("Hani", Superhost, 6 years), description, highlights (5), bedrooms (5), booking card

## Success criteria

- SC-001: A user can type a destination and see filtered stay results.
- SC-002: A user can see 12 stay cards with place, price, rating and dates.
- SC-003: A user can browse 17 inspiration place links.
- SC-004: A user can view a listing's details including photos, description, highlights, 5 bedrooms and booking card.

## Clarifications

### Session 2026-11-26

- Q: What is the project name? → A: Airbnb (chosen in chat)
- Q: Who are the main users? → A: Travelers looking for stays (chosen in chat)
- Q: What voice and tone should the website use? → A: Friendly and travel-inspired (chosen in chat)
- Q: What three mood words describe the look? → A: Clean, warm, inviting (chosen in chat)
- Q: What is out of scope? → A: User login and accounts (chosen in chat)
- Q: What to show when inspiration has no content? → A: Leave it out for now (chosen in chat)
- Q: How will you know the website works? → A: The 4 criteria are enough (chosen in chat)
- Q: What should the main action color do? → A: All interactive elements — buttons, links, tabs, chips, icons (chosen in chat)
- Q: What should the text colors do? → A: Leave it out for now (chosen in chat)
- Q: What is Page 2? → A: Listing Detail (chosen in chat)
- Q: What is the Listing Detail page for? → A: View one stay's details (chosen in chat)
- Q: What tab title should the browser show? → A: Listing Detail (chosen in chat)
- Q: Which language should the page use? → A: English only (chosen in chat)
- Q: What does the Share button do? → A: Nothing, just shows it (chosen in chat)
- Q: What does the booking card do? → A: Nothing, just shows it (chosen in chat)
- Q: (Figma file updated) → A: Updated to Assignment2-Airbnb-UI-Kit file. Both pages now use English text.
- Q: (Final Figma review) → A: Updated Listing Detail data from final Figma: title "Seoul House", 3 guests/3 bedrooms/2 beds/1 bathroom, rating 4.99/764 reviews, price $430/night, 5 bedrooms, long stay discount -$400, total $2,300.
