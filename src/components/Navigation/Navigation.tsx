import { forwardRef } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import "./Navigation.css";

export type NavigationVariant = "main" | "compact" | "extended";

export interface NavigationProps extends HTMLAttributes<HTMLElement> {
  variant?: NavigationVariant;
  children?: ReactNode;
}

export const Navigation = forwardRef<HTMLElement, NavigationProps>(function Navigation(
  { variant = "main", className, children, ...rest },
  ref,
) {
  const classes = [
    "ds-navigation",
    `ds-navigation--${variant}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <nav ref={ref} className={classes} data-testid="ds-navigation" {...rest}>
      {children}
    </nav>
  );
});
