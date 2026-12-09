import { forwardRef, useState } from "react";
import type { HTMLAttributes, ReactElement } from "react";
import "./UserMenu.css";

export type UserMenuItem = "Wishlists" | "Trips" | "Messages" | "Notifications" | "Help Center";

export interface UserMenuProps {
  items?: UserMenuItem[];
  onSelect?: (item: UserMenuItem) => void;
  className?: string;
}

const defaultItems: UserMenuItem[] = ["Wishlists", "Trips", "Messages", "Notifications", "Help Center"];

export const UserMenu = forwardRef<HTMLDivElement, UserMenuProps>(function UserMenu(
  { items = defaultItems, onSelect, className, ...rest },
  ref,
) {
  const [activeItem, setActiveItem] = useState<UserMenuItem | null>(null);

  const handleClick = (item: UserMenuItem) => {
    setActiveItem(item);
    onSelect?.(item);
  };

  const iconMap: Record<UserMenuItem, ReactElement> = {
    Wishlists: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
      </svg>
    ),
    Trips: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
        <line x1="16" y1="2" x2="16" y2="6"/>
        <line x1="8" y1="2" x2="8" y2="6"/>
        <line x1="3" y1="10" x2="21" y2="10"/>
      </svg>
    ),
    Messages: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
      </svg>
    ),
    Notifications: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
        <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
      </svg>
    ),
    "Help Center": (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>
        <line x1="12" y1="17" x2="12.01" y2="17"/>
      </svg>
    ),
  };

  return (
    <div ref={ref} className={`ds-user-menu ${className || ""}`} data-testid="ds-usermenu" {...rest}>
      {items.map((item) => (
        <button
          key={item}
          className={`ds-user-menu__item ${activeItem === item ? "ds-user-menu__item--active" : ""}`}
          onClick={() => handleClick(item)}
        >
          <span className="ds-user-menu__icon">{iconMap[item]}</span>
          <span className="ds-user-menu__label">{item}</span>
        </button>
      ))}
    </div>
  );
});
