# Plan

## Design system (Storybook)

### Brand

- Figma file: https://www.figma.com/design/uYGL9wNG7uDO6CNxGpj5Er/Assignment2-Airbnb-UI-Kit
- Mood words: Clean, warm, inviting

### Token intent

- Main action: Used for all interactive elements — buttons, links, tabs, chips, icons
- Text: Leave out for now (comes from Figma tokens later)
- Notes from the documents: Colors and fonts come from the Figma file.

### Parts

| Part | Used for | Stories / FR |
|---|---|---|
| Text | Headings, labels, prices, all text content | Story 1–6, FR-001 to FR-012 |
| Link | Footer links, "Become a Host", logo, inspiration place links, "Show original", "Report this listing" | FR-001, FR-010, FR-011 |
| IconButton | Globe button, menu button, heart (favorite/Save), Share icon | FR-005, FR-011 |
| Tabs | Inspiration tabs (8 tabs) | FR-006 |
| Search | "Where" field in the hero search bar | Story 1, FR-002 |
| Card | Stay cards, Booking card, Bedroom cards | Story 2, Story 6 |
| Tag | Filter chips (Hotels, Motel, Guesthouse, Resort) | Story 3, FR-004 |
| Icon | Picture dots, social icons, highlight icons, flag icon | FR-002 |
| Button | "Show more", "Reserve", "Show All Photos", "Show original" | FR-009, FR-012 |

## Website

### Pages

| Page | Route | Title | What it's for | Stories / FR |
|---|---|---|---|---|
| Home | / | Home | Showing a search bar and stays in Seoul | Story 1, 2, 3, 4, 5 |
| ListingDetail | /listing | Listing Detail | Showing one stay's details: photos, description, highlights, host info and a booking card | Story 6 |

### Sections and copy

#### Home (/)

Figma: https://www.figma.com/design/uYGL9wNG7uDO6CNxGpj5Er/Assignment2-Airbnb-UI-Kit?node-id=321-2669&m=dev

| Section | Parts | Copy (exact words) |
|---|---|---|
| Navigation | Link (logo, "Become a Host"), IconButton (globe, menu with profile picture) | "Become a Host" |
| Hero | background photo home-page-background.jpeg, Text (title), Search ("Where" / "Search destinations", "Check-in" / "Add dates", "Check-out" / "Add dates", "Who" / "Add guests"), IconButton (round search button) | "Start Your Trip with Airbnb", "Where", "Search destinations", "Check-in", "Add dates", "Check-out", "Who", "Add guests" |
| Stay in Seoul | Text (title), Tag (4 chips), Card × 12 (3 rows of 4), IconButton (heart) | See stay cards data below |
| Inspiration | Tabs (8 tabs), Link × 17 (6 columns), Button ("Show more") | "Inspiration for future getaways", "Popular", "Arts & culture", "Beach", "Mountains", "Outdoors", "Things to do", "Travel tips & inspiration", "Airbnb-friendly apartments", "Show more", "Washington", "Apartment rentals", "West Palm Beach", "Cottage rentals", "Savannah", "Villa rentals", "Manhattan", "Vacation rentals", "Kansas City", "Apartment rentals", "Destin", "House rentals", "Amsterdam", "Cabin rentals", "St. Petersburg", "Vacation rentals", "Las Vegas", "House rentals", "Cartagena", "Villa rentals", "Milan", "Condo rentals", "Pocono Mountains", "Monthly Rentals", "Sacramento", "Apartment rentals", "Jersey City", "House rentals", "Broken Bow", "Cottage rentals", "Osaka", "House rentals", "Sarasota", "House rentals" |
| Footer | Link (3 columns), Text (bottom line), IconButton (social icons × 3) | "Support", "Hosting", "Airbnb", "Help Center", "Get help with a safety issue", "AirCover", "Travel insurance", "Anti-discrimination", "Disability support", "Cancellation options", "Report neighborhood concern", "Airbnb your home", "Airbnb your hotel", "Airbnb your experience", "Airbnb your service", "AirCover for Hosts", "Earnings Protection", "Hosting resources", "Community Center", "Hosting responsibly", "Airbnb-friendly apartments", "Join a free hosting class", "Find a co‑host", "Refer a host", "2026 Summer Release", "Newsroom", "Careers", "Investors", "Gift cards", "Airbnb.org emergency stays", "© 2026 Airbnb, Inc.", "Privacy", "Terms", "Your Privacy Choices", "English (US)", "₩ KRW" |

**Stay cards data (12 cards):**

| # | Location | Area | Dates | Price | Rating | Image |
|---|---|---|---|---|---|---|
| 1 | Gangnam, Seoul | Gangnam Station area | Nov 12 - 17 | $189 | 4.92 | gangnamcardimage.jpeg |
| 2 | Hongdae, Seoul | Hongik University area | Nov 15 - 20 | $145 | 4.88 | hongdaecardimage.jpg |
| 3 | Itaewon, Seoul | Hamilton Hotel area | Nov 18 - 23 | $165 | 4.95 | itaewoncardimage.jpg |
| 4 | Myeongdong, Seoul | Myeongdong Cathedral area | Nov 20 - 25 | $199 | 4.87 | myeongdongcardimage.avif |
| 5 | Bukchon, Seoul | Bukchon Hanok Village | Nov 22 - 27 | $220 | 4.96 | bukchoncardimage.webp |
| 6 | Dongdaemun, Seoul | DDP area | Nov 25 - 30 | $135 | 4.84 | dongdaemuncardimage-jpg.avif |
| 7 | Jamsil, Seoul | Lotte World Tower area | Dec 1 - 6 | $175 | 4.90 | jamsilcardimage.jpg |
| 8 | Yeouido, Seoul | IFC Mall area | Dec 3 - 8 | $210 | 4.93 | yeouidocardimage.jpg |
| 9 | Insadong, Seoul | Insadong Street area | Dec 5 - 10 | $155 | 4.89 | insadongcardimage.jpg |
| 10 | Mapo, Seoul | Mapo Bridge area | Dec 8 - 13 | $142 | 4.86 | mapocardimage.jpg |
| 11 | Seongsu, Seoul | Seongsu-dong cafes area | Dec 10 - 15 | $178 | 4.91 | seongsucardimage.jpg |
| 12 | Hanok, Seoul | Traditional village area | Dec 12 - 17 | $245 | 4.97 | hanokcardimage.jpg |

**Hero background:** home-page-background.jpeg

#### ListingDetail (/listing)

Figma: https://www.figma.com/design/uYGL9wNG7uDO6CNxGpj5Er/Assignment2-Airbnb-UI-Kit?node-id=321-2984&m=dev

| Section | Parts | Copy (exact words) |
|---|---|---|
| Navigation | Link (logo, "Become a Host"), IconButton (globe, menu with profile picture) | "Become a Host" |
| Title row | Text (title, subtitle), Button (Share), Button (Save) | "Seoul House", "Entire home in Myeongdong, Seoul, 3 guests · 3 bedrooms · 2 beds · 1 bathrooms", "Share", "Save" |
| Gallery | 5 images in a grid (1 large left 619×567, 4 smaller right 311×284 each), Button ("Show All Photos") | "Show All Photos" · Images: seoulhouseimage1-jpg.webp (large left), seoulhouseimage2-jpg.webp, seoulhouseimage3.jpg, seoulhouseimage3-jpg.webp |
| Guest favourite | Card (badge, rating, reviews) | "Guest favourite", "One of the most loved homes on Airbnb, according to guests", "4.99", "764", "Reviews" |
| Highlights | Text (5 highlight items with icons) | "Top 10% of homes", "This home is highly ranked based on ratings, reviews and reliability.", "Near Annac Beach", "Annac Beach is about an 8-min walk away, with the coast close by for a seaside outing.", "Roomy home with a full kitchen", "A roomy private home with a full kitchen gives your group space to cook and settle in.", "Guests praise the cleanliness", "Guests repeatedly praise the spotless rooms and thoughtful upkeep throughout the home.", "Hosted by Hani", "Superhost · 6 years hosting", "Learn more about summaries" |
| Translation notice | Text (grey box), Link ("Show original") | "Some info has been automatically translated.", "Show original" |
| About this place | Text (listing description), Button ("Show more") | "Hyeolgam \| @stay_2572", "This is stay 2572, located on the way to Annac Coffee Street.", "We will try to provide a complete 'rest' for our guests.", "Stay 2572 provides a 40-pyeong space used by the host as a private house.", "(This is for 4 people)", "[Check-in and check-out time]", "Check-in: 15:00/Check-out: 11:00 (The check-in and check-out times are the promise of the host and the guest.)", "Early check-in and late check-out are not possible because it takes a lot of time to clean the accommodation. Thank you for your understanding.", "[Guest spaces/facilities]", "Bedroom 1, two air, Netflix, (host account available)", "Self-catering kitchen facilities (induction, microwave, water purifier, plates, utensils, etc.)", "Parking available, elevator available (indoor)", "Hair dryer, conditioner, body wash, toothpaste, towel, etc.", "Show more" |
| Where you'll sleep | Text (heading), Card × 5 (bedroom images with labels) | "Where you'll sleep", "Bedroom 1", "1 queen bed", "Bedroom 2", "1 queen bed", "Bedroom 3", "1 queen bed", "Bedroom 4", "1 queen bed", "Bedroom 5", "2 queen bed" · Images: bedroom1image.png, bedroom2image.png, bedroom3image.png, bedroom4image.png, bedroom5image.png |
| Booking card | Card (price, dates, guests, Reserve button) | "$500" (crossed out), "$430", "night", "4.99", "764 reviews", "CHECK-IN", "2/6/2023", "CHECKOUT", "2/11/2023", "GUESTS", "1 guest", "Reserve", "You won't be charged yet", "500 x 5 nights", "$2,500", "Long stay discount", "-$400", "Cleaning fee", "$200", "Service fee", "$0", "Total before taxes", "$2,300", "Report this listing" |
| Inspiration | Tabs (8 tabs), Link × 17 (6 columns), Button ("Show more") | Same as Home page Inspiration section |
| Footer | Link (3 columns), Text (bottom line), IconButton (social icons × 3) | Same as Home page Footer |

### Data and actions

- Stay cards: 12 unique Seoul stays with different locations, dates, prices and ratings (see table above).
- Inspiration links: demo data (17 place links under "Popular" tab).
- Search button: filters stay cards by place name. Shows "No stays found." when nothing matches.
- Heart icon (stay card): toggles full/empty, not persisted after reload.
- Heart icon (Save button): toggles full/empty, not persisted after reload.
- Listing Detail: demo data (Seoul House, Myeongdong, 4.99 rating, 764 reviews).
- Booking card: display only (price $430/night, rating 4.99, 764 reviews).
- All other interactive elements (tabs, chips, footer links, language/currency buttons) are display only or switch selected state without changing other content.

### Design rules

#### Home page
- Left/right margin: 80px in Navigation, Hero, Stay in Seoul. 48px in Inspiration and Footer.
- Navigation height: 80px
- Hero: background 1440×302 rounded-rectangle, content 1280×142 at 80px margin
- Search bar: 1280×62
- Stay cards: 303.5×387 each, 22px gap between, 40px between rows
- Inspiration grid: 6 columns × 3 rows, 8px column gap, 24px row gap
- Footer: #f7f7f7 background, 48px padding

#### Listing Detail page
- Left/right margin: 80px for Navigation, Title row, Gallery. 160px for main content. 48px in Inspiration and Footer.
- Navigation height: 81px
- Gallery: 567px tall, rounded corners 13.7px
- Booking card: 373×532, 12px corners, soft shadow
- Bedroom cards: 5 in a horizontal row, 16px gap
- Reserve button: gradient #D33B53 to #C72D65, 8px border-radius, white text
- 250px empty space between last section and Inspiration
