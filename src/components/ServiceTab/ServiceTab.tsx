import { forwardRef } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import { ServiceIcon } from "@/components/ServiceIcon/ServiceIcon";
import type { ServiceIconType } from "@/components/ServiceIcon/ServiceIcon";
import "./ServiceTab.css";

export type ServiceTabStatus = "default" | "hover" | "selected";

export interface ServiceTabProps extends Omit<HTMLAttributes<HTMLButtonElement>, "type"> {
  iconType: ServiceIconType;
  status?: ServiceTabStatus;
  children?: ReactNode;
}

export const ServiceTab = forwardRef<HTMLButtonElement, ServiceTabProps>(function ServiceTab(
  { iconType, status = "default", className, children, onClick, ...rest },
  ref,
) {
  const classes = [
    "ds-service-tab",
    `ds-service-tab--${status}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      ref={ref}
      className={classes}
      data-testid="ds-service-tab"
      onClick={onClick}
      {...rest}
    >
      <span className="ds-service-tab__icon-box">
        <ServiceIcon type={iconType} size={36} />
      </span>
      <span className="ds-service-tab__label">{children}</span>
    </button>
  );
});
