import { forwardRef } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import "./Callout.css";

export type CalloutVariant = "info" | "warning" | "success";

export interface CalloutProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CalloutVariant;
  icon?: ReactNode;
  children?: ReactNode;
}

export const Callout = forwardRef<HTMLDivElement, CalloutProps>(function Callout(
  { variant = "info", icon, className, children, ...rest },
  ref,
) {
  const classes = [
    "ds-callout",
    `ds-callout--${variant}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div ref={ref} className={classes} data-testid="ds-callout" role="status" {...rest}>
      {icon && <div className="ds-callout__icon">{icon}</div>}
      <div className="ds-callout__content">{children}</div>
    </div>
  );
});
