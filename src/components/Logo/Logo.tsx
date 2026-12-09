import { forwardRef } from "react";
import type { AnchorHTMLAttributes } from "react";
import logoSrc from "./airbnblogo.png";
import "./Logo.css";

export interface LogoProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export const Logo = forwardRef<HTMLAnchorElement, LogoProps>(function Logo(
  { onClick, className, ...rest },
  ref,
) {
  const classes = ["ds-logo", className].filter(Boolean).join(" ");

  return (
    <a
      ref={ref}
      href="/"
      className={classes}
      data-testid="ds-logo"
      onClick={(e) => {
        e.preventDefault();
        onClick?.(e);
      }}
      {...rest}
    >
      <img src={logoSrc} alt="Airbnb" className="ds-logo__img" />
    </a>
  );
});
