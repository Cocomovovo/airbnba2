import { Link } from "@/components/Link";
import { Button } from "@/components/Button";
import { IconButton } from "@/components/IconButton";
import { Logo } from "@/components/Logo/Logo";
import "./BookingConfirmationPage.css";

interface BookingConfirmationPageProps {
  onLogoClick: () => void;
}

export function BookingConfirmationPage({ onLogoClick }: BookingConfirmationPageProps) {
  return (
    <div className="ds-booking">
      {/* Header */}
      <header className="ds-booking__nav">
        <Logo onClick={onLogoClick} />
        <div className="ds-booking__nav-right">
          <Link href="#" className="ds-booking__become-host">Become a Host</Link>
          <IconButton label="Language" variant="ghost" size="sm" />
          <IconButton label="Menu" variant="ghost" size="sm" />
          <div className="ds-booking__profile-avatar" />
        </div>
      </header>

      {/* Confirmation Content */}
      <div className="ds-booking__content">
        <div className="ds-booking__card">
          <div className="ds-booking__checkmark">
            <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
              <circle cx="32" cy="32" r="30" fill="#E8F5E9" stroke="#4CAF50" strokeWidth="2"/>
              <path d="M20 32L28 40L44 24" stroke="#4CAF50" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <h1 className="ds-booking__title">Booking Confirmed!</h1>
          <p className="ds-booking__subtitle">Your reservation has been successfully placed.</p>

          <div className="ds-booking__details">
            <div className="ds-booking__detail-row">
              <span className="ds-booking__detail-label">Property</span>
              <span className="ds-booking__detail-value">Seoul House</span>
            </div>
            <div className="ds-booking__detail-row">
              <span className="ds-booking__detail-label">Location</span>
              <span className="ds-booking__detail-value">Myeongdong, Seoul</span>
            </div>
            <div className="ds-booking__detail-row">
              <span className="ds-booking__detail-label">Check-in</span>
              <span className="ds-booking__detail-value">Feb 6, 2023</span>
            </div>
            <div className="ds-booking__detail-row">
              <span className="ds-booking__detail-label">Check-out</span>
              <span className="ds-booking__detail-value">Feb 11, 2023</span>
            </div>
            <div className="ds-booking__detail-row">
              <span className="ds-booking__detail-label">Guests</span>
              <span className="ds-booking__detail-value">1 guest</span>
            </div>
            <div className="ds-booking__detail-row ds-booking__total">
              <span className="ds-booking__detail-label"><strong>Total</strong></span>
              <span className="ds-booking__detail-value"><strong>$2,300</strong></span>
            </div>
          </div>

          <div className="ds-booking__actions">
            <Button variant="primary" onClick={onLogoClick}>Back to Home</Button>
            <Button variant="secondary">View Trip Details</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
