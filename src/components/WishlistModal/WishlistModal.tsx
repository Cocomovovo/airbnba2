import { forwardRef, useState, useEffect, useRef } from "react";
import type { HTMLAttributes } from "react";
import "./WishlistModal.css";

export interface WishlistModalProps extends HTMLAttributes<HTMLDivElement> {
  isOpen: boolean;
  onClose: () => void;
  onSave: (name: string) => void;
  listingTitle?: string;
  listingImage?: string;
}

export const WishlistModal = forwardRef<HTMLDivElement, WishlistModalProps>(function WishlistModal(
  { isOpen, onClose, onSave, listingTitle, listingImage, className, ...rest },
  ref,
) {
  const [name, setName] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
    }
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCreate = () => {
    if (name.trim()) {
      onSave(name.trim());
      setName("");
    }
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div className="ds-wishlist-modal-overlay" onClick={handleBackdropClick} ref={ref} data-testid="ds-wishlistmodal" {...rest}>
      <div className="ds-wishlist-modal">
        {/* Header */}
        <div className="ds-wishlist-modal__header">
          <button className="ds-wishlist-modal__back" onClick={onClose} aria-label="Close">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M10 12L6 8L10 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <h2 className="ds-wishlist-modal__title">Create wishlist</h2>
          <div className="ds-wishlist-modal__header-spacer" />
        </div>

        {/* Body */}
        <div className="ds-wishlist-modal__body">
          <div className="ds-wishlist-modal__input-wrapper">
            <label className="ds-wishlist-modal__label" htmlFor="wishlist-name">Name</label>
            <input
              ref={inputRef}
              id="wishlist-name"
              type="text"
              className="ds-wishlist-modal__input"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value.slice(0, 50))}
              maxLength={50}
            />
            {name && (
              <button className="ds-wishlist-modal__clear" onClick={() => setName("")} aria-label="Clear">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M10 6L6 10M6 6L10 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </button>
            )}
          </div>
          <p className="ds-wishlist-modal__counter">{name.length}/50 characters</p>
        </div>

        {/* Footer */}
        <div className="ds-wishlist-modal__footer">
          <button className="ds-wishlist-modal__cancel" onClick={onClose}>Cancel</button>
          <button
            className={`ds-wishlist-modal__create ${!name.trim() ? "ds-wishlist-modal__create--disabled" : ""}`}
            onClick={handleCreate}
            disabled={!name.trim()}
          >
            Create
          </button>
        </div>
      </div>
    </div>
  );
});
