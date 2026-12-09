import { useState } from "react";
import { Text } from "@/components/Text";
import { Link } from "@/components/Link";
import { IconButton } from "@/components/IconButton";
import { Card } from "@/components/Card";
import { Button } from "@/components/Button";
import { Logo } from "@/components/Logo/Logo";
import { imageUrl } from "@/assets/images";
import "./ListingDetailPage.css";

const galleryImages = [
  "seoulhouseimage1-jpg",
  "seoulhouseimage2-jpg",
  "seoulhouseimage3",
  "seoulhouseimage3-jpg",
];

const bedroomCards = [
  { id: 1, name: "Bedroom 1", beds: "1 queen bed", image: "bedroom1image" },
  { id: 2, name: "Bedroom 2", beds: "1 queen bed", image: "bedroom2image" },
  { id: 3, name: "Bedroom 3", beds: "1 queen bed", image: "bedroom3image" },
  { id: 4, name: "Bedroom 4", beds: "1 queen bed", image: "bedroom4image" },
  { id: 5, name: "Bedroom 5", beds: "2 queen bed", image: "bedroom5image" },
];

const ICON_COLOR = "#FF385C";
const STROKE_WIDTH = 1.75;

const highlights = [
  {
    title: "Top 10% of homes",
    text: "This home is highly ranked based on ratings, reviews and reliability.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M8 21H16M12 17V21M7 4H17L15.5 10C15.5 10 14 12 12 12C10 12 8.5 10 8.5 10L7 4Z" stroke={ICON_COLOR} strokeWidth={STROKE_WIDTH} strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M7 4L4 7M17 4L20 7" stroke={ICON_COLOR} strokeWidth={STROKE_WIDTH} strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: "Near Anmok Beach",
    text: "Anmok Beach is about an 8-min walk away, with the coast close by for a seaside outing.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M12 21C12 21 19 14 19 9C19 5.13 15.87 2 12 2C8.13 2 5 5.13 5 9C5 14 12 21 12 21Z" stroke={ICON_COLOR} strokeWidth={STROKE_WIDTH} strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="12" cy="9" r="2.5" stroke={ICON_COLOR} strokeWidth={STROKE_WIDTH}/>
      </svg>
    ),
  },
  {
    title: "Roomy home with a full kitchen",
    text: "A roomy private home with a full kitchen gives your group space to cook and settle in.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M3 2V14C3 15.1 3.9 16 5 16H7V22H9V16H11C12.1 16 13 15.1 13 14V2H3Z" stroke={ICON_COLOR} strokeWidth={STROKE_WIDTH} strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M17 2V22M21 2V22" stroke={ICON_COLOR} strokeWidth={STROKE_WIDTH} strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: "Guests praise the cleanliness",
    text: "Guests repeatedly praise the spotless rooms and thoughtful upkeep throughout the home.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" stroke={ICON_COLOR} strokeWidth={STROKE_WIDTH} strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: "Hosted by Hanni",
    text: "Superhost · 6 years hosting",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="8" r="4" stroke={ICON_COLOR} strokeWidth={STROKE_WIDTH} strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M6 21C6 17.69 8.69 15 12 15C15.31 15 18 17.69 18 21" stroke={ICON_COLOR} strokeWidth={STROKE_WIDTH} strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="18" cy="18" r="3.5" stroke={ICON_COLOR} strokeWidth={STROKE_WIDTH} fill="none"/>
        <path d="M16.5 18L17.5 19L19.5 17" stroke={ICON_COLOR} strokeWidth={STROKE_WIDTH} strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
];

const tabs = ["Popular", "Arts & culture", "Beach", "Mountains", "Outdoors", "Things to do", "Travel tips & inspiration", "Airbnb-friendly apartments"];

const inspirationLinks = [
  { place: "Washington", type: "Apartment rentals" },
  { place: "West Palm Beach", type: "Cottage rentals" },
  { place: "Savannah", type: "Villa rentals" },
  { place: "Manhattan", type: "Vacation rentals" },
  { place: "Kansas City", type: "Apartment rentals" },
  { place: "Destin", type: "House rentals" },
  { place: "Amsterdam", type: "Cabin rentals" },
  { place: "St. Petersburg", type: "Vacation rentals" },
  { place: "Las Vegas", type: "House rentals" },
  { place: "Cartagena", type: "Villa rentals" },
  { place: "Milan", type: "Condo rentals" },
  { place: "Pocono Mountains", type: "Monthly Rentals" },
  { place: "Sacramento", type: "Apartment rentals" },
  { place: "Jersey City", type: "House rentals" },
  { place: "Broken Bow", type: "Cottage rentals" },
  { place: "Osaka", type: "House rentals" },
  { place: "Sarasota", type: "House rentals" },
];

interface ListingDetailPageProps {
  onLogoClick: () => void;
  onReserve: () => void;
  listing?: {
    title?: string;
    location?: string;
    price?: number;
    rating?: number;
    image?: string;
  } | null;
}

export function ListingDetailPage({ onLogoClick, onReserve, listing }: ListingDetailPageProps) {
  const [saved, setSaved] = useState(false);
  const [selectedTab, setSelectedTab] = useState("Popular");
  const [showAllInspiration, setShowAllInspiration] = useState(false);
  const [showMoreAbout, setShowMoreAbout] = useState(false);
  const [showPhotoModal, setShowPhotoModal] = useState(false);
  const [nights, setNights] = useState(5);
  const [guests, setGuests] = useState(1);

  const listingTitle = listing?.title || "Seoul House";
  const listingLocation = listing?.location || "Myeongdong, Seoul";
  const listingPrice = listing?.price || 430;
  const listingRating = listing?.rating || 4.99;
  const listingImage = listing?.image || "seoulhouseimage1-jpg";

  const subtotal = listingPrice * nights;
  const discount = nights >= 5 ? -400 : 0;
  const cleaningFee = 200;
  const serviceFee = 0;
  const total = subtotal + discount + cleaningFee + serviceFee;

  return (
    <div className="ds-listing">
      {/* Header with search pill */}
      <header className="ds-listing__nav">
        <Logo onClick={onLogoClick} />
        <div className="ds-listing__search-pill">
          <div className="ds-listing__search-field">
            <span>Anywhere</span>
          </div>
          <div className="ds-listing__search-divider" />
          <div className="ds-listing__search-field">
            <span>Any week</span>
          </div>
          <div className="ds-listing__search-divider" />
          <div className="ds-listing__search-field">
            <span>Add guests</span>
          </div>
          <button className="ds-listing__search-button" aria-label="Search">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <circle cx="7" cy="7" r="5.5" stroke="white" strokeWidth="2"/>
              <line x1="11" y1="11" x2="14" y2="14" stroke="white" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        </div>
        <div className="ds-listing__nav-right">
          <Link href="#" className="ds-listing__become-host">Become a Host</Link>
          <IconButton label="Language" variant="ghost" size="sm">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5"/>
              <ellipse cx="8" cy="8" rx="3" ry="7" stroke="currentColor" strokeWidth="1.5"/>
              <line x1="1" y1="8" x2="15" y2="8" stroke="currentColor" strokeWidth="1.5"/>
            </svg>
          </IconButton>
          <IconButton label="Menu" variant="ghost" size="sm">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <line x1="2" y1="4" x2="14" y2="4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              <line x1="2" y1="8" x2="14" y2="8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              <line x1="2" y1="12" x2="14" y2="12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </IconButton>
          <div className="ds-listing__profile-avatar">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="8" r="4" fill="currentColor"/>
              <path d="M4 20c0-4 4-7 8-7s8 3 8 7" fill="currentColor"/>
            </svg>
          </div>
        </div>
      </header>

      <div className="ds-listing__content">
        <div className="ds-listing__main">
          {/* Title row */}
          <div className="ds-listing__title-row">
            <div>
              <Text as="h1" variant="title">{listingTitle}</Text>
              <Text as="p" variant="body">Entire home in {listingLocation},</Text>
              <Text as="p" variant="body">3 guests · 2 bedrooms · 2 beds · 1 bathrooms</Text>
            </div>
            <div className="ds-listing__title-actions">
              <Button variant="tertiary">Share</Button>
              <Button variant="tertiary" onClick={() => setSaved(!saved)}>
                {saved ? "♥ Saved" : "♡ Save"}
              </Button>
            </div>
          </div>

          {/* Top 2-column section: Guest favourite + highlights (left), Photo collage (right) */}
          <div className="ds-listing__top-section">
            <div className="ds-listing__left-col">
              {/* Guest favourite card */}
              <div className="ds-listing__guest-fav">
                <div className="ds-listing__gf-header">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="ds-listing__laurel">
                    <path d="M12 2C12 2 8 4 8 8C8 11 10 13 12 14C14 13 16 11 16 8C16 4 12 2 12 2Z" stroke={ICON_COLOR} strokeWidth={STROKE_WIDTH} strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M6 6C6 6 3 8 3 12C3 15 5 17 7 18" stroke={ICON_COLOR} strokeWidth={STROKE_WIDTH} strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M18 6C18 6 21 8 21 12C21 15 19 17 17 18" stroke={ICON_COLOR} strokeWidth={STROKE_WIDTH} strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <Text as="p" variant="body"><strong>Guest favourite</strong></Text>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="ds-listing__laurel">
                    <path d="M12 2C12 2 8 4 8 8C8 11 10 13 12 14C14 13 16 11 16 8C16 4 12 2 12 2Z" stroke={ICON_COLOR} strokeWidth={STROKE_WIDTH} strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M6 6C6 6 3 8 3 12C3 15 5 17 7 18" stroke={ICON_COLOR} strokeWidth={STROKE_WIDTH} strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M18 6C18 6 21 8 21 12C21 15 19 17 17 18" stroke={ICON_COLOR} strokeWidth={STROKE_WIDTH} strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <span className="ds-listing__gf-description">
                  <Text as="p" variant="body-sm" tone="secondary">One of the most loved homes on Airbnb, according to guests</Text>
                </span>
                <div className="ds-listing__gf-rating">
                  <div className="ds-listing__gf-score">
                    <Text as="p" variant="body"><strong>4.99</strong></Text>
                    <span className="ds-listing__stars">★★★★★</span>
                  </div>
                  <div className="ds-listing__gf-divider" />
                  <Text as="p" variant="body-sm">764 Reviews</Text>
                </div>
              </div>

              {/* Highlights */}
              <section className="ds-listing__highlights">
                {highlights.map((h, i) => (
                  <div key={i} className="ds-listing__highlight">
                    <div className="ds-listing__highlight-icon">{h.icon}</div>
                    <div>
                      <span className="ds-listing__highlight-title">
                        <Text as="p" variant="body"><strong>{h.title}</strong></Text>
                      </span>
                      <Text as="p" variant="body-sm" tone="secondary">{h.text}</Text>
                    </div>
                  </div>
                ))}
                <Link href="#" variant="inline" className="ds-listing__learn-more">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="ds-listing__info-icon">
                    <circle cx="8" cy="8" r="7" stroke={ICON_COLOR} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M8 7V11" stroke={ICON_COLOR} strokeWidth="1.5" strokeLinecap="round"/>
                    <circle cx="8" cy="5" r="0.75" fill={ICON_COLOR}/>
                  </svg>
                  Learn more about summaries
                </Link>
              </section>
            </div>

            <div className="ds-listing__right-col">
              {/* 2×2 Photo collage */}
              <div className="ds-listing__photo-collage">
                <img src={imageUrl(galleryImages[0]!) || ""} alt="Seoul House 1" />
                <img src={imageUrl(galleryImages[1]!) || ""} alt="Seoul House 2" />
                <img src={imageUrl(galleryImages[2]!) || ""} alt="Seoul House 3" />
                <img src={imageUrl(galleryImages[3]!) || ""} alt="Seoul House 4" />
                <Button variant="secondary" className="ds-listing__show-photos-btn">Show All Photos</Button>
              </div>
            </div>
          </div>

          {/* Middle 2-column section: About this place (left), Booking Card sticky (right) */}
          <div className="ds-listing__middle-section">
            <div className="ds-listing__about-col">
              {/* Translation notice */}
              <section className="ds-listing__translation">
                <div className="ds-listing__translation-box">
                  <Text as="p" variant="body-sm">Some info has been automatically translated.</Text>
                  <Link href="#" variant="inline">Show original</Link>
                </div>
              </section>

              {/* About this place */}
              <section className="ds-listing__about">
                <Text as="h2" variant="title">About this place</Text>
                <div className="ds-listing__about-text">
                  <Text as="p" variant="body">Inbyulgram | @stay_2572</Text>
                  <Text as="p" variant="body">This is stay 2572, located on the way to Annac Coffee Street.</Text>
                  <Text as="p" variant="body">We will try to provide a complete 'rest' for our guests.</Text>
                  <Text as="p" variant="body">Stay 2572 provides a 40-pyeong space used by the host as a private house.</Text>
                  <Text as="p" variant="body">(This is for 4 people)</Text>
                  {showMoreAbout && (
                    <>
                      <Text as="p" variant="body"><strong>[Check-in and check-out time]</strong></Text>
                      <Text as="p" variant="body">Check-in: 15:00/Check-out: 11:00 (The check-in and check-out times are the promise of the host and the guest.)</Text>
                      <Text as="p" variant="body">Early check-in and late check-out are not possible because it takes a lot of time to clean the accommodation. Thank you for your understanding.</Text>
                      <Text as="p" variant="body"><strong>[Guest spaces/facilities]</strong></Text>
                      <Text as="p" variant="body">Bedroom 1, two air, Netflix, (host account available)</Text>
                      <Text as="p" variant="body">Self-catering kitchen facilities (induction, microwave, water purifier, plates, utensils, etc.)</Text>
                      <Text as="p" variant="body">Parking available, elevator available (indoor)</Text>
                      <Text as="p" variant="body">Hair dryer, conditioner, body wash, toothpaste, towel, etc.</Text>
                    </>
                  )}
                </div>
                <Button variant="tertiary" onClick={() => setShowMoreAbout(!showMoreAbout)}>
                  {showMoreAbout ? "Show less" : "Show more"}
                </Button>
              </section>
            </div>

            {/* Sticky Booking Card */}
            <aside className="ds-listing__booking-col">
              <Card variant="booking">
                <div className="ds-listing__booking-header">
                  <div className="ds-listing__booking-price">
                    <Text as="p" variant="body">
                      <s className="ds-listing__strikethrough">${listingPrice + 70}</s> <strong>${listingPrice}</strong> night
                    </Text>
                  </div>
                  <div className="ds-listing__booking-rating">
                    <Text as="p" variant="body-sm">★ {listingRating} · 764 reviews</Text>
                  </div>
                </div>
                <div className="ds-listing__booking-dates">
                  <div className="ds-listing__booking-dates-row">
                    <div className="ds-listing__booking-field">
                      <Text as="p" variant="body-sm"><strong>CHECK-IN</strong></Text>
                      <Text as="p" variant="body">2/6/2023</Text>
                    </div>
                    <div className="ds-listing__booking-field">
                      <Text as="p" variant="body-sm"><strong>CHECKOUT</strong></Text>
                      <Text as="p" variant="body">2/11/2023</Text>
                    </div>
                  </div>
                  <div className="ds-listing__booking-field ds-listing__booking-field-full">
                    <Text as="p" variant="body-sm"><strong>GUESTS</strong></Text>
                    <Text as="p" variant="body">{guests} guest{guests !== 1 ? "s" : ""}</Text>
                  </div>
                </div>
                <Button variant="primary" fullWidth onClick={onReserve}>Reserve</Button>
                <div className="ds-listing__booking-note">
                  <Text as="p" variant="body-sm" tone="secondary">You won't be charged yet</Text>
                </div>
                <div className="ds-listing__booking-breakdown">
                  <div className="ds-listing__booking-line">
                    <Text as="p" variant="body-sm">${listingPrice} x {nights} night{nights !== 1 ? "s" : ""}</Text>
                    <Text as="p" variant="body-sm">${subtotal.toLocaleString()}</Text>
                  </div>
                  {discount !== 0 && (
                    <div className="ds-listing__booking-line">
                      <Text as="p" variant="body-sm">Long stay discount</Text>
                      <Text as="p" variant="body-sm"><span className="ds-listing__discount">${discount}</span></Text>
                    </div>
                  )}
                  <div className="ds-listing__booking-line">
                    <Text as="p" variant="body-sm">Cleaning fee</Text>
                    <Text as="p" variant="body-sm">${cleaningFee}</Text>
                  </div>
                  <div className="ds-listing__booking-line">
                    <Text as="p" variant="body-sm">Service fee</Text>
                    <Text as="p" variant="body-sm">${serviceFee}</Text>
                  </div>
                  <div className="ds-listing__booking-line ds-listing__booking-total">
                    <Text as="p" variant="body"><strong>Total before taxes</strong></Text>
                    <Text as="p" variant="body"><strong>${total.toLocaleString()}</strong></Text>
                  </div>
                </div>
              </Card>
              <Link href="#" variant="inline" className="ds-listing__report">
                <span>🚩</span> Report this listing
              </Link>
            </aside>
          </div>

          {/* Lower full-width sections */}
          {/* Where you'll sleep */}
          <section className="ds-listing__bedrooms">
            <Text as="h2" variant="title">Where you'll sleep</Text>
            <div className="ds-listing__bedroom-cards">
              {bedroomCards.map((room) => (
                <Card key={room.id} variant="bedroom">
                  <img src={imageUrl(room.image) || ""} alt={room.name} />
                  <Text as="p" variant="body"><strong>{room.name}</strong></Text>
                  <Text as="p" variant="body-sm" tone="secondary">{room.beds}</Text>
                </Card>
              ))}
            </div>
          </section>

          {/* Inspiration + Footer unified gray background */}
          <div className="ds-listing__bottom-section">
            {/* Inspiration */}
            <section className="ds-listing__inspiration">
              <div className="ds-listing__inspiration-inner">
                <Text as="h2" variant="title">Inspiration for future getaways</Text>
                <div className="ds-listing__tabs">
                  {tabs.map((tab) => (
                    <button key={tab} className={`ds-listing__tab ${selectedTab === tab ? "ds-listing__tab--active" : ""}`} onClick={() => setSelectedTab(tab)}>
                      {tab}
                    </button>
                  ))}
                </div>
                <div className="ds-listing__places">
                  {(showAllInspiration ? inspirationLinks : inspirationLinks.slice(0, 12)).map((link) => (
                    <Link key={link.place} href="#" className="ds-listing__place">
                      <Text as="p" variant="body">{link.place}</Text>
                      <Text as="p" variant="body-sm" tone="secondary">{link.type}</Text>
                    </Link>
                  ))}
                </div>
                <div className="ds-listing__show-more-wrapper">
                  <Button variant="tertiary" onClick={() => setShowAllInspiration(!showAllInspiration)}>
                    {showAllInspiration ? "Show less" : "Show more"}
                  </Button>
                </div>
              </div>
            </section>

            {/* Footer */}
            <footer className="ds-listing__footer">
              <div className="ds-listing__footer-inner">
                <div className="ds-listing__footer-columns">
                  <div className="ds-listing__footer-col">
                    <Text as="h3" variant="body">Support</Text>
                    <Link href="#">Help Center</Link>
                    <Link href="#">Get help with a safety issue</Link>
                    <Link href="#">AirCover</Link>
                    <Link href="#">Travel insurance</Link>
                    <Link href="#">Anti-discrimination</Link>
                    <Link href="#">Disability support</Link>
                    <Link href="#">Cancellation options</Link>
                    <Link href="#">Report neighborhood concern</Link>
                  </div>
                  <div className="ds-listing__footer-col">
                    <Text as="h3" variant="body">Hosting</Text>
                    <Link href="#">Airbnb your home</Link>
                    <Link href="#">Airbnb your hotel</Link>
                    <Link href="#">Airbnb your experience</Link>
                    <Link href="#">Airbnb your service</Link>
                    <Link href="#">AirCover for Hosts</Link>
                    <Link href="#">Earnings Protection</Link>
                    <Link href="#">Hosting resources</Link>
                    <Link href="#">Community Center</Link>
                    <Link href="#">Hosting responsibly</Link>
                    <Link href="#">Airbnb-friendly apartments</Link>
                    <Link href="#">Join a free hosting class</Link>
                    <Link href="#">Find a co-host</Link>
                    <Link href="#">Refer a host</Link>
                  </div>
                  <div className="ds-listing__footer-col">
                    <Text as="h3" variant="body">Airbnb</Text>
                    <Link href="#">2026 Summer Release</Link>
                    <Link href="#">Newsroom</Link>
                    <Link href="#">Careers</Link>
                    <Link href="#">Investors</Link>
                    <Link href="#">Gift cards</Link>
                    <Link href="#">Airbnb.org emergency stays</Link>
                  </div>
                </div>
                <div className="ds-listing__footer-bottom">
                  <Text as="p" variant="body-sm">© 2026 Airbnb, Inc.</Text>
                  <div className="ds-listing__footer-links">
                    <Link href="#">Privacy</Link>
                    <Link href="#">Terms</Link>
                    <Link href="#">Your Privacy Choices</Link>
                  </div>
                  <div className="ds-listing__footer-actions">
                    <button className="ds-listing__footer-btn">English (US)</button>
                    <button className="ds-listing__footer-btn">₩ KRW</button>
                    <div className="ds-listing__footer-social">
                      <IconButton label="Facebook" variant="ghost" size="sm" />
                      <IconButton label="Twitter" variant="ghost" size="sm" />
                      <IconButton label="Instagram" variant="ghost" size="sm" />
                    </div>
                  </div>
                </div>
              </div>
            </footer>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ListingDetailPage;
