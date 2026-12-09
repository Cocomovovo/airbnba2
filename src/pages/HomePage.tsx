import { useState, useEffect } from "react";
import { Text } from "@/components/Text";
import { Link } from "@/components/Link";
import { IconButton } from "@/components/IconButton";
import { Card } from "@/components/Card";
import { Button } from "@/components/Button";
import { ServiceTab } from "@/components/ServiceTab/ServiceTab";
import { Logo } from "@/components/Logo/Logo";
import { UserMenu } from "@/components/UserMenu/UserMenu";
import { WishlistModal } from "@/components/WishlistModal/WishlistModal";
import { Toast } from "@/components/Toast/Toast";
import type { ServiceIconType } from "@/components/ServiceIcon/ServiceIcon";
import { imageUrl } from "@/assets/images";
import { ListingDetailPage } from "./ListingDetailPage";
import { BookingConfirmationPage } from "./BookingConfirmationPage";
import "./HomePage.css";

type Category = "Homes" | "Hotels" | "Experiences" | "Services";
type PropertyType = "Hotels" | "Motel" | "Guesthouse" | "Resort";

const stayCards: {
  id: number;
  location: string;
  area: string;
  dates: string;
  price: number;
  rating: number;
  image: string;
  title?: string;
  isFeatured?: boolean;
  category: Category;
  propertyType: PropertyType;
}[] = [
  // Featured - Seoul House (Hotel)
  { id: 0, location: "Myeongdong, Seoul", area: "Entire home", dates: "Nov 20 - 25", price: 430, rating: 4.99, image: "seoulhouseimage1-jpg", title: "Seoul House", isFeatured: true, category: "Hotels", propertyType: "Hotels" },
  // Hotel cards (keep existing)
  { id: 1, location: "Itaewon, Seoul", area: "Hamilton Hotel area", dates: "Nov 18 - 23", price: 165, rating: 4.95, image: "itaewoncardimage", category: "Hotels", propertyType: "Hotels" },
  { id: 2, location: "Jamsil, Seoul", area: "Lotte World Tower area", dates: "Dec 1 - 6", price: 175, rating: 4.90, image: "jamsilcardimage", category: "Hotels", propertyType: "Hotels" },
  { id: 3, location: "Yeouido, Seoul", area: "IFC Mall area", dates: "Dec 3 - 8", price: 210, rating: 4.93, image: "yeouidocardimage", category: "Hotels", propertyType: "Resort" },
  // Homes category (16 unique accommodation cards with new images)
  { id: 4, location: "Gangnam, Seoul", area: "Gangnam Station area", dates: "Nov 12 - 17", price: 189, rating: 4.92, image: "Homes-1", category: "Homes", propertyType: "Hotels" },
  { id: 5, location: "Hongdae, Seoul", area: "Hongik University area", dates: "Nov 15 - 20", price: 145, rating: 4.88, image: "Homes-2", category: "Homes", propertyType: "Guesthouse" },
  { id: 6, location: "Bukchon, Seoul", area: "Bukchon Hanok Village", dates: "Nov 22 - 27", price: 220, rating: 4.96, image: "Homes-3", category: "Homes", propertyType: "Guesthouse" },
  { id: 7, location: "Dongdaemun, Seoul", area: "DDP area", dates: "Nov 25 - 30", price: 135, rating: 4.84, image: "Homes-4", category: "Homes", propertyType: "Motel" },
  { id: 8, location: "Mapo, Seoul", area: "Mapo Bridge area", dates: "Dec 8 - 13", price: 142, rating: 4.86, image: "Homes-5", category: "Homes", propertyType: "Motel" },
  { id: 9, location: "Seongsu, Seoul", area: "Seongsu-dong cafes area", dates: "Dec 10 - 15", price: 178, rating: 4.91, image: "Homes-6", category: "Homes", propertyType: "Hotels" },
  { id: 10, location: "Gangnam, Seoul", area: "Luxury penthouse suite", dates: "Dec 15 - 20", price: 395, rating: 4.94, image: "Homes-7", category: "Homes", propertyType: "Hotels" },
  { id: 11, location: "Hongdae, Seoul", area: "Artist loft studio", dates: "Dec 18 - 23", price: 168, rating: 4.87, image: "Homes-8", category: "Homes", propertyType: "Guesthouse" },
  { id: 12, location: "Bukchon, Seoul", area: "Heritage hanok stay", dates: "Dec 22 - 27", price: 235, rating: 4.98, image: "Homes-9", category: "Homes", propertyType: "Guesthouse" },
  { id: 13, location: "Dongdaemun, Seoul", area: "Fashion hub loft", dates: "Jan 20 - 25", price: 148, rating: 4.87, image: "Homes-10", category: "Homes", propertyType: "Motel" },
  { id: 14, location: "Mapo, Seoul", area: "Riverside studio", dates: "Jan 5 - 10", price: 158, rating: 4.88, image: "Homes-11", category: "Homes", propertyType: "Motel" },
  { id: 15, location: "Seongsu, Seoul", area: "Trendy neighborhood", dates: "Jan 8 - 13", price: 188, rating: 4.93, image: "Homes-12", category: "Homes", propertyType: "Hotels" },
  { id: 16, location: "Gangnam, Seoul", area: "Shopping district condo", dates: "Jan 10 - 15", price: 205, rating: 4.89, image: "Homes-13", category: "Homes", propertyType: "Hotels" },
  { id: 17, location: "Hongdae, Seoul", area: "Nightlife area flat", dates: "Jan 12 - 17", price: 152, rating: 4.86, image: "Homes-14", category: "Homes", propertyType: "Guesthouse" },
  { id: 18, location: "Bukchon, Seoul", area: "Palace view room", dates: "Feb 1 - 6", price: 240, rating: 4.95, image: "Homes-15", category: "Homes", propertyType: "Guesthouse" },
  { id: 19, location: "Yeouido, Seoul", area: "Park nearby apartment", dates: "Feb 8 - 13", price: 220, rating: 4.91, image: "Homes-16", category: "Homes", propertyType: "Hotels" },
  // Hotels category (expanded - 12 unique hotel cards)
  { id: 20, location: "Itaewon, Seoul", area: "Hamilton Hotel area", dates: "Nov 18 - 23", price: 165, rating: 4.95, image: "itaewoncardimage", category: "Hotels", propertyType: "Hotels" },
  { id: 21, location: "Jamsil, Seoul", area: "Lotte World Tower area", dates: "Dec 1 - 6", price: 175, rating: 4.90, image: "jamsilcardimage", category: "Hotels", propertyType: "Hotels" },
  { id: 22, location: "Yeouido, Seoul", area: "IFC Mall area", dates: "Dec 3 - 8", price: 210, rating: 4.93, image: "yeouidocardimage", category: "Hotels", propertyType: "Resort" },
  { id: 23, location: "Gangnam, Seoul", area: "Grand hotel suite", dates: "Dec 15 - 20", price: 285, rating: 4.94, image: "gangnamcardimage", category: "Hotels", propertyType: "Hotels" },
  { id: 24, location: "Hongdae, Seoul", area: "Boutique hotel", dates: "Dec 18 - 23", price: 155, rating: 4.87, image: "hongdaecardimage", category: "Hotels", propertyType: "Hotels" },
  { id: 25, location: "Myeongdong, Seoul", area: "Central hotel", dates: "Dec 20 - 25", price: 195, rating: 4.91, image: "myeongdongcardimage", category: "Hotels", propertyType: "Hotels" },
  { id: 26, location: "Bukchon, Seoul", area: "Heritage hotel", dates: "Dec 22 - 27", price: 265, rating: 4.96, image: "bukchoncardimage", category: "Hotels", propertyType: "Resort" },
  { id: 27, location: "Dongdaemun, Seoul", area: "Design hotel", dates: "Jan 5 - 10", price: 175, rating: 4.88, image: "dongdaemuncardimage-jpg", category: "Hotels", propertyType: "Hotels" },
  { id: 28, location: "Insadong, Seoul", area: "Traditional hotel", dates: "Jan 10 - 15", price: 185, rating: 4.92, image: "insadongcardimage", category: "Hotels", propertyType: "Hotels" },
  { id: 29, location: "Mapo, Seoul", area: "Riverside hotel", dates: "Jan 15 - 20", price: 165, rating: 4.89, image: "mapocardimage", category: "Hotels", propertyType: "Hotels" },
  { id: 30, location: "Seongsu, Seoul", area: "Trendy hotel", dates: "Jan 20 - 25", price: 195, rating: 4.93, image: "seongsucardimage", category: "Hotels", propertyType: "Hotels" },
  { id: 31, location: "Hanok, Seoul", area: "Luxury hanok hotel", dates: "Jan 25 - 30", price: 310, rating: 4.97, image: "hanokcardimage", category: "Hotels", propertyType: "Resort" },
  // Experiences category (8 unique cards with new images)
  { id: 32, location: "Insadong, Seoul", area: "Insadong Street area", dates: "Dec 5 - 10", price: 155, rating: 4.89, image: "experiences-1", category: "Experiences", propertyType: "Guesthouse" },
  { id: 33, location: "Hanok, Seoul", area: "Traditional village area", dates: "Dec 12 - 17", price: 245, rating: 4.97, image: "experiences-2", category: "Experiences", propertyType: "Resort" },
  { id: 34, location: "Bukchon, Seoul", area: "Cultural tea ceremony", dates: "Dec 22 - 27", price: 85, rating: 4.98, image: "experiences-3", category: "Experiences", propertyType: "Guesthouse" },
  { id: 35, location: "Insadong, Seoul", area: "Calligraphy workshop", dates: "Jan 18 - 23", price: 65, rating: 4.91, image: "experiences-4", category: "Experiences", propertyType: "Resort" },
  { id: 36, location: "Hanok, Seoul", area: "Temple stay experience", dates: "Jan 22 - 27", price: 120, rating: 4.97, image: "experiences-5", category: "Experiences", propertyType: "Resort" },
  { id: 37, location: "Itaewon, Seoul", area: "Food tour adventure", dates: "Jan 15 - 20", price: 75, rating: 4.94, image: "experiences-6", category: "Experiences", propertyType: "Guesthouse" },
  { id: 38, location: "Hongdae, Seoul", area: "K-pop dance class", dates: "Jan 12 - 17", price: 55, rating: 4.86, image: "experiences-7", category: "Experiences", propertyType: "Guesthouse" },
  { id: 39, location: "Gangnam, Seoul", area: "Luxury spa day", dates: "Jan 25 - 30", price: 180, rating: 4.90, image: "experiences-8", category: "Experiences", propertyType: "Resort" },
  // Services category (4 unique cards with new images)
  { id: 40, location: "Seongsu, Seoul", area: "Photography session", dates: "Jan 8 - 13", price: 95, rating: 4.93, image: "services-1", category: "Services", propertyType: "Guesthouse" },
  { id: 41, location: "Mapo, Seoul", area: "Personal shopping guide", dates: "Jan 5 - 10", price: 120, rating: 4.88, image: "services-2", category: "Services", propertyType: "Motel" },
  { id: 42, location: "Seongsu, Seoul", area: "Cafe hopping tour", dates: "Feb 12 - 17", price: 65, rating: 4.93, image: "services-3", category: "Services", propertyType: "Guesthouse" },
  { id: 43, location: "Mapo, Seoul", area: "Local market guide", dates: "Feb 10 - 15", price: 80, rating: 4.88, image: "services-4", category: "Services", propertyType: "Motel" },
];

const inspirationData: Record<string, { place: string; type: string }[]> = {
  "Popular": [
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
    { place: "Tokyo", type: "Apartment rentals" },
    { place: "Paris", type: "Loft rentals" },
    { place: "London", type: "Flat rentals" },
    { place: "Rome", type: "Historic rentals" },
    { place: "Barcelona", type: "Beach rentals" },
    { place: "Berlin", type: "Studio rentals" },
    { place: "Prague", type: "Castle rentals" },
    { place: "Vienna", type: "Luxury rentals" },
    { place: "Budapest", type: "Thermal rentals" },
    { place: "Lisbon", type: "Coastal rentals" },
    { place: "Dublin", type: "Pub district rentals" },
    { place: "Copenhagen", type: "Design rentals" },
    { place: "Stockholm", type: "Archipelago rentals" },
    { place: "Helsinki", type: "Sauna rentals" },
    { place: "Reykjavik", type: "Northern lights rentals" },
    { place: "Zurich", type: "Alpine rentals" },
    { place: "Munich", type: "Oktoberfest rentals" },
    { place: "Florence", type: "Renaissance rentals" },
    { place: "Venice", type: "Canal rentals" },
  ],
  "Arts & culture": [
    { place: "Florence", type: "Renaissance art stays" },
    { place: "Paris", type: "Gallery district lofts" },
    { place: "Tokyo", type: "Traditional machiya" },
    { place: "Berlin", type: "Kreuzberg artist studios" },
    { place: "Mexico City", type: "Condesa cultural apartments" },
    { place: "Vienna", type: "Historic music quarter" },
    { place: "Kyoto", type: "Temple district stays" },
    { place: "Rome", type: "Trastevere artist lofts" },
    { place: "Barcelona", type: "Gothic Quarter flats" },
    { place: "Istanbul", type: "Beyoğlu cultural stays" },
    { place: "Prague", type: "Old Town artistic apartments" },
    { place: "Amsterdam", type: "Canal ring galleries" },
    { place: "London", type: "Shoreditch creative spaces" },
    { place: "New York", type: "Chelsea art district" },
    { place: "Seoul", type: "Insadong cultural stays" },
    { place: "Beijing", type: "798 Art Zone lofts" },
    { place: "Mumbai", type: "Kala Ghoda artistic stays" },
    { place: "Buenos Aires", type: "San Telmo tango stays" },
  ],
  "Beach": [
    { place: "Santorini", type: "Caldera view villas" },
    { place: "Bali", type: "Beachfront tropical stays" },
    { place: "Maldives", type: "Overwater bungalows" },
    { place: "Cancún", type: "Resort beach condos" },
    { place: "Nice", type: "French Riviera apartments" },
    { place: "Miami Beach", type: "Ocean drive condos" },
    { place: "Phuket", type: "Beachside villas" },
    { place: "Gold Coast", type: "Surfer paradise stays" },
    { place: "Cape Town", type: "Camps Bay beach houses" },
    { place: "Rio de Janeiro", type: "Copacabana apartments" },
    { place: "Barcelona", type: "Barceloneta beach flats" },
    { place: "Dubai", type: "Jumeirah beach stays" },
    { place: "Maui", type: "Hawaiian beach villas" },
    { place: "Tulum", type: "Beach jungle cabanas" },
    { place: "Amalfi Coast", type: "Cliffside beach villas" },
    { place: "Byron Bay", type: "Beachside cottages" },
  ],
  "Mountains": [
    { place: "Zermatt", type: "Alpine chalets" },
    { place: "Aspen", type: "Ski-in ski-out condos" },
    { place: "Chamonix", type: "Mont Blanc mountain stays" },
    { place: "Banff", type: "Rocky Mountain lodges" },
    { place: "Interlaken", type: "Swiss Alpine apartments" },
    { place: "Whistler", type: "Mountain resort condos" },
    { place: "St. Moritz", type: "Luxury mountain villas" },
    { place: "Lake Tahoe", type: "Sierra Nevada cabins" },
    { place: "Queenstown", type: "Southern Alps stays" },
    { place: "Cortina d'Ampezzo", type: "Dolomite mountain chalets" },
    { place: "Park City", type: "Mountain resort homes" },
    { place: "Niseko", type: "Japanese ski chalets" },
  ],
  "Outdoors": [
    { place: "Yellowstone", type: "National park cabins" },
    { place: "Yosemite", type: "Wilderness lodges" },
    { place: "Costa Rica", type: "Rainforest eco-lodges" },
    { place: "Norwegian Fjords", type: "Fjord-side cabins" },
    { place: "Patagonia", type: "Mountain trekking stays" },
    { place: "Iceland", type: "Northern lights cabins" },
    { place: "New Zealand", type: "Adventure base camps" },
    { place: "Canadian Rockies", type: "Wilderness retreats" },
    { place: "Scottish Highlands", type: "Highland cottages" },
    { place: "Alaska", type: "Backcountry lodges" },
    { place: "Tasmania", type: "Wilderness escapes" },
    { place: "Montana", type: "Ranch stays" },
  ],
  "Things to do": [
    { place: "Las Vegas", type: "Entertainment district stays" },
    { place: "Orlando", type: "Theme park vacation homes" },
    { place: "Los Angeles", type: "Hollywood experience stays" },
    { place: "New York", type: "Broadway district apartments" },
    { place: "London", type: "West End theatre stays" },
    { place: "Tokyo", type: "Akihabara entertainment flats" },
    { place: "Seoul", type: "Gangnam experience stays" },
    { place: "Bangkok", type: "Street food district stays" },
    { place: "Marrakech", type: "Medina experience riads" },
    { place: "Barcelona", type: "La Rambla activity stays" },
    { place: "Amsterdam", type: "Canal cruise district" },
    { place: "Dubai", type: "Adventure activity stays" },
  ],
  "Travel tips & inspiration": [
    { place: "Kyoto", type: "Traditional travel guides" },
    { place: "Lisbon", type: "Local living tips" },
    { place: "Copenhagen", type: "Hygge lifestyle stays" },
    { place: "Melbourne", type: "Coffee culture guides" },
    { place: "Portland", type: "Sustainable travel stays" },
    { place: "Berlin", type: "Alternative travel guides" },
    { place: "Austin", type: "Local music scene stays" },
    { place: "Montreal", type: "Bilingual travel tips" },
    { place: "Singapore", type: "Urban travel guides" },
    { place: "Stockholm", type: "Scandinavian living tips" },
    { place: "Vancouver", type: "Nature-city balance stays" },
    { place: "Edinburgh", type: "Historic travel guides" },
  ],
  "Airbnb-friendly apartments": [
    { place: "New York", type: "Long-term friendly flats" },
    { place: "London", type: "Monthly rental apartments" },
    { place: "Paris", type: "Furnished long-stay flats" },
    { place: "Tokyo", type: "Monthly mansion stays" },
    { place: "Berlin", type: "Long-term rental lofts" },
    { place: "Amsterdam", type: "Extended stay apartments" },
    { place: "Barcelona", type: "Monthly rental flats" },
    { place: "Rome", type: "Long-stay historic apartments" },
    { place: "Los Angeles", type: "Monthly housing stays" },
    { place: "Miami", type: "Snowbird rental condos" },
    { place: "Austin", type: "Tech worker monthly stays" },
    { place: "Nashville", type: "Music city monthly rentals" },
  ],
};

const inspirationLinks = inspirationData["Popular"];

const tabs = ["Popular", "Arts & culture", "Beach", "Mountains", "Outdoors", "Things to do", "Travel tips & inspiration", "Airbnb-friendly apartments"];
const chips = ["All", "Hotels", "Motel", "Guesthouse", "Resort"];
const serviceTabs: { label: string; icon: ServiceIconType }[] = [
  { label: "All", icon: "all" },
  { label: "Homes", icon: "homes" },
  { label: "Hotels", icon: "hotels" },
  { label: "Experiences", icon: "experiences" },
  { label: "Services", icon: "services" },
];

const reservationCards = [
  { id: 1, title: "tiny house, tiny farm", code: "Reservation code: XMPQKAPZ6D", status: "CANCELED", image: "seoulhouseimage1-jpg" },
  { id: 2, title: "tiny house, tiny farm", code: "Reservation code: XMPQKAPZ6D", status: "CANCELED", image: "seoulhouseimage2-jpg" },
];

const languages = ["English", "繁體中文", "日本語", "한국어"];

export function HomePage() {
  const [currentPage, setCurrentPage] = useState<"home" | "listing" | "booking">("home");
  const [selectedListing, setSelectedListing] = useState<typeof stayCards[0] | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedChip, setSelectedChip] = useState("All");
  const [selectedTab, setSelectedTab] = useState("Popular");
  const [selectedService, setSelectedService] = useState("All");
  const [showAllInspiration, setShowAllInspiration] = useState(false);
  const [showAllStays, setShowAllStays] = useState(false);
  const [favorites, setFavorites] = useState<Set<number>>(new Set());
  const [showLanguageMenu, setShowLanguageMenu] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState("English");
  const [showMenuPopover, setShowMenuPopover] = useState(false);
  const [checkInDate, setCheckInDate] = useState<string | null>(null);
  const [checkOutDate, setCheckOutDate] = useState<string | null>(null);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [datePickerField, setDatePickerField] = useState<"checkin" | "checkout">("checkin");
  const [showWishlistModal, setShowWishlistModal] = useState(false);
  const [wishlistCardId, setWishlistCardId] = useState<number | null>(null);
  const [wishlists, setWishlists] = useState<{ name: string; cardIds: number[] }[]>([]);
  const [toast, setToast] = useState<{ message: string; cardId: number; wishlistName: string } | null>(null);

  // Scroll to top on mount/reload
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Wishlist modal character counter
  useEffect(() => {
    const input = document.getElementById("wishlist-name-input") as HTMLInputElement;
    const counter = document.getElementById("wishlist-char-count");
    const createBtn = document.getElementById("wishlist-create-btn") as HTMLButtonElement;

    if (input && counter && createBtn) {
      const updateCounter = () => {
        const len = input.value.length;
        counter.textContent = len.toString();
        createBtn.disabled = len === 0;
        createBtn.style.opacity = len === 0 ? "0.5" : "1";
      };

      input.addEventListener("input", updateCounter);
      input.focus();

      return () => {
        input.removeEventListener("input", updateCounter);
      };
    }
  }, [showWishlistModal]);

  // Toast auto-dismiss
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        setToast(null);
      }, 4000);

      return () => clearTimeout(timer);
    }
  }, [toast]);

  const filteredCards = stayCards.filter((card) => {
    const matchesSearch = card.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedService === "All" || card.category === selectedService;
    const matchesProperty = selectedChip === "All" || card.propertyType === selectedChip;
    return matchesSearch && matchesCategory && matchesProperty;
  });

  const visibleCards = showAllStays ? filteredCards : filteredCards.slice(0, 12);
  const isFiltering = (selectedService !== "All" || selectedChip !== "All" || searchQuery !== "");

  const resetFilters = () => {
    setSelectedService("All");
    setSelectedChip("All");
    setSearchQuery("");
    setShowAllStays(false);
  };

  const openWishlistModal = (cardId: number, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setWishlistCardId(cardId);
    setShowWishlistModal(true);
  };

  const handleSaveWishlist = (name: string) => {
    if (wishlistCardId !== null) {
      setWishlists((prev) => {
        const existing = prev.find((w) => w.name === name);
        if (existing) {
          return prev.map((w) =>
            w.name === name ? { ...w, cardIds: [...w.cardIds, wishlistCardId] } : w
          );
        }
        return [...prev, { name, cardIds: [wishlistCardId] }];
      });
      setFavorites((prev) => new Set(prev).add(wishlistCardId));
      const card = stayCards.find((c) => c.id === wishlistCardId);
      setToast({
        message: `Saved to ${name}`,
        cardId: wishlistCardId,
        wishlistName: name,
      });
    }
    setShowWishlistModal(false);
    setWishlistCardId(null);
  };

  const handleUnsave = (cardId: number) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      next.delete(cardId);
      return next;
    });
    setWishlists((prev) =>
      prev.map((w) => ({ ...w, cardIds: w.cardIds.filter((id) => id !== cardId) }))
    );
  };

  const handleChangeWishlist = () => {
    if (toast) {
      setWishlistCardId(toast.cardId);
      setShowWishlistModal(true);
      setToast(null);
    }
  };

  const handleCardClick = (card: typeof stayCards[0]) => {
    setSelectedListing(card);
    window.scrollTo(0, 0);
    setCurrentPage("listing");
  };

  const handleLogoClick = () => {
    window.scrollTo(0, 0);
    setCurrentPage("home");
    setSelectedListing(null);
  };

  const handleReserve = () => {
    window.scrollTo(0, 0);
    setCurrentPage("booking");
  };

  // Render other pages based on current page state
  if (currentPage === "listing") {
    return <ListingDetailPage onLogoClick={handleLogoClick} onReserve={handleReserve} listing={selectedListing} />;
  }

  if (currentPage === "booking") {
    return <BookingConfirmationPage onLogoClick={handleLogoClick} />;
  }

  return (
    <div className="ds-home">
      {/* Navigation */}
      <header className="ds-home__nav">
        <Logo onClick={handleLogoClick} />
        <div className="ds-home__nav-right">
          <Link href="#" className="ds-home__become-host">Become a Host</Link>
          <div className="ds-home__language-wrapper">
            <button
              className="ds-home__globe-btn"
              onClick={() => setShowLanguageMenu(!showLanguageMenu)}
              aria-label="Language"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5"/>
                <ellipse cx="8" cy="8" rx="3" ry="7" stroke="currentColor" strokeWidth="1.5"/>
                <line x1="1" y1="8" x2="15" y2="8" stroke="currentColor" strokeWidth="1.5"/>
              </svg>
            </button>
            {showLanguageMenu && (
              <div className="ds-home__language-menu">
                {languages.map((lang) => (
                  <button
                    key={lang}
                    className={`ds-home__language-option ${selectedLanguage === lang ? "ds-home__language-option--active" : ""}`}
                    onClick={() => {
                      setSelectedLanguage(lang);
                      setShowLanguageMenu(false);
                    }}
                  >
                    {lang}
                    {selectedLanguage === lang && (
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M13 4L6 11L3 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="ds-home__menu-wrapper">
            <button
              className="ds-home__menu-btn"
              onClick={() => setShowMenuPopover(!showMenuPopover)}
              aria-label="Menu"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <line x1="2" y1="4" x2="14" y2="4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                <line x1="2" y1="8" x2="14" y2="8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                <line x1="2" y1="12" x2="14" y2="12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </button>
            {showMenuPopover && (
              <UserMenu
                items={["Wishlists", "Trips", "Messages", "Notifications", "Help Center"]}
                onSelect={(item) => {
                  console.log("Selected:", item);
                  setShowMenuPopover(false);
                }}
              />
            )}
          </div>
          <div className="ds-home__profile-avatar">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="8" r="4" fill="currentColor"/>
              <path d="M4 20c0-4 4-7 8-7s8 3 8 7" fill="currentColor"/>
            </svg>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="ds-home__hero">
        <div className="ds-home__hero-bg">
          <img src={imageUrl("home-page-background") || ""} alt="Travel destination" />
        </div>
        <div className="ds-home__hero-content">
          <h1 className="ds-home__hero-title">Start Your Trip with Airbnb</h1>
          <div className="ds-home__search-pill">
            <div className="ds-home__search-field">
              <label>Where</label>
              <input
                type="text"
                placeholder="Search destinations"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="ds-home__search-divider" />
            <div className="ds-home__search-field">
              <label>Check-in</label>
              <span>Add dates</span>
            </div>
            <div className="ds-home__search-divider" />
            <div className="ds-home__search-field">
              <label>Check-out</label>
              <span>Add dates</span>
            </div>
            <div className="ds-home__search-divider" />
            <div className="ds-home__search-field">
              <label>Who</label>
              <span>Add guests</span>
            </div>
            <button className="ds-home__search-button" aria-label="Search">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <circle cx="7" cy="7" r="5.5" stroke="white" strokeWidth="2"/>
                <line x1="11" y1="11" x2="14" y2="14" stroke="white" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* Service Tabs & Your Reservation */}
      <section className="ds-home__services">
        <div className="ds-home__services-tabs">
          {serviceTabs.map((tab) => (
            <ServiceTab
              key={tab.label}
              iconType={tab.icon}
              status={selectedService === tab.label ? "selected" : "default"}
              onClick={() => setSelectedService(tab.label)}
            >
              {tab.label}
            </ServiceTab>
          ))}
        </div>
        <div className="ds-home__reservations">
          {reservationCards.map((res) => (
            <div key={res.id} className="ds-home__reservation-card">
              <p className="ds-home__reservation-heading">Your reservation</p>
              <div className="ds-home__reservation-content">
                <img src={imageUrl(res.image) || ""} alt={res.title} />
                <div className="ds-home__reservation-info">
                  <p className="ds-home__reservation-status">{res.status}</p>
                  <p className="ds-home__reservation-title">{res.title}</p>
                  <p className="ds-home__reservation-code">{res.code}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Stay in Seoul */}
      <section className="ds-home__stay">
        <div className="ds-home__stay-header">
          <Text as="h2" variant="title">Stay in Seoul</Text>
          {isFiltering && (
            <div className="ds-home__filter-status">
              <Text as="p" variant="body-sm" tone="secondary">
                {filteredCards.length} stay{filteredCards.length !== 1 ? "s" : ""} found
              </Text>
              <button className="ds-home__reset-btn" onClick={resetFilters}>
                Reset
              </button>
            </div>
          )}
        </div>
        <div className="ds-home__chips">
          {chips.map((chip) => (
            <button
              key={chip}
              className={`ds-home__chip ${selectedChip === chip ? "ds-home__chip--active" : ""}`}
              onClick={() => setSelectedChip(chip)}
            >
              {chip}
            </button>
          ))}
        </div>
        {visibleCards.length === 0 ? (
          <Text>No stays found.</Text>
        ) : (
          <div className="ds-home__cards">
            {visibleCards.map((card) => {
              const savedWishlist = wishlists.find((w) => w.cardIds.includes(card.id));
              return (
                <Card
                  key={card.id}
                  variant="stay"
                  stayProps={{
                    image: imageUrl(card.image) || "",
                    location: card.title || card.location,
                    area: card.area,
                    dates: card.dates,
                    price: card.price,
                    rating: card.rating,
                    isFavorite: favorites.has(card.id),
                    wishlistName: savedWishlist?.name,
                    onFavoriteToggle: (e) => {
                      if (favorites.has(card.id)) {
                        handleUnsave(card.id);
                      } else {
                        openWishlistModal(card.id, e);
                      }
                    },
                    onClick: () => handleCardClick(card),
                  }}
                />
              );
            })}
          </div>
        )}
        {filteredCards.length > 12 && (
          <div className="ds-home__show-more-wrapper" style={{ marginTop: "24px", display: "flex", justifyContent: "center" }}>
            <Button variant="tertiary" onClick={() => setShowAllStays(!showAllStays)}>
              {showAllStays ? "Show less" : "Show more"}
            </Button>
          </div>
        )}
      </section>

      {/* Inspiration + Footer unified gray background */}
      <div className="ds-home__bottom-section">
        {/* Inspiration */}
        <section className="ds-home__inspiration">
          <div className="ds-home__inspiration-inner">
            <Text as="h2" variant="title">Inspiration for future getaways</Text>
            <div className="ds-home__tabs">
              {tabs.map((tab) => (
                <button key={tab} className={`ds-home__tab ${selectedTab === tab ? "ds-home__tab--active" : ""}`} onClick={() => { setSelectedTab(tab); setShowAllInspiration(false); }}>
                  {tab}
                </button>
              ))}
            </div>
            <div className="ds-home__places">
              {(showAllInspiration ? (inspirationData[selectedTab] || []) : (inspirationData[selectedTab]?.slice(0, 12) || [])).map((link) => (
                <Link key={link.place} href="#" className="ds-home__place">
                  <Text as="p" variant="body">{link.place}</Text>
                  <Text as="p" variant="body-sm" tone="secondary">{link.type}</Text>
                </Link>
              ))}
            </div>
            <div className="ds-home__show-more-wrapper">
              <Button variant="tertiary" onClick={() => setShowAllInspiration(!showAllInspiration)}>
                {showAllInspiration ? "Show less" : "Show more"}
              </Button>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="ds-home__footer">
          <div className="ds-home__footer-inner">
            <div className="ds-home__footer-columns">
              <div className="ds-home__footer-col">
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
              <div className="ds-home__footer-col">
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
              <div className="ds-home__footer-col">
                <Text as="h3" variant="body">Airbnb</Text>
                <Link href="#">2026 Summer Release</Link>
                <Link href="#">Newsroom</Link>
                <Link href="#">Careers</Link>
                <Link href="#">Investors</Link>
                <Link href="#">Gift cards</Link>
                <Link href="#">Airbnb.org emergency stays</Link>
              </div>
            </div>
            <div className="ds-home__footer-bottom">
              <Text as="p" variant="body-sm">© 2026 Airbnb, Inc.</Text>
              <div className="ds-home__footer-links">
                <Link href="#">Privacy</Link>
                <Link href="#">Terms</Link>
                <Link href="#">Your Privacy Choices</Link>
              </div>
              <div className="ds-home__footer-actions">
                <button className="ds-home__footer-btn">English (US)</button>
                <button className="ds-home__footer-btn">₩ KRW</button>
                <div className="ds-home__footer-social">
                  <IconButton label="Facebook" variant="ghost" size="sm" />
                  <IconButton label="Twitter" variant="ghost" size="sm" />
                  <IconButton label="Instagram" variant="ghost" size="sm" />
                </div>
              </div>
            </div>
          </div>
        </footer>
      </div>

      {/* Wishlist Modal */}
      <WishlistModal
        isOpen={showWishlistModal}
        onClose={() => {
          setShowWishlistModal(false);
          setWishlistCardId(null);
        }}
        onSave={handleSaveWishlist}
        listingTitle={wishlistCardId !== null ? stayCards.find((c) => c.id === wishlistCardId)?.title : undefined}
        listingImage={wishlistCardId !== null ? stayCards.find((c) => c.id === wishlistCardId)?.image : undefined}
      />

      {/* Toast Notification */}
      {toast && (
        <Toast
          message={`Saved to ${toast.wishlistName}`}
          thumbnailSrc={imageUrl(stayCards.find((c) => c.id === toast.cardId)?.image || "") || ""}
          onChange={handleChangeWishlist}
          onDismiss={() => setToast(null)}
          autoDismissMs={4000}
        />
      )}
    </div>
  );
}
