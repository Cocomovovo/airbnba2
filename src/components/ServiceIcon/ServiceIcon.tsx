import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import allIcon from "./icons/Type=All.png";
import homesIcon from "./icons/Type=Homes.png";
import hotelsIcon from "./icons/Type=Hotels.png";
import experiencesIcon from "./icons/Type=Experiences.png";
import servicesIcon from "./icons/Type=Services.png";
import "./ServiceIcon.css";

export type ServiceIconType = "all" | "homes" | "hotels" | "experiences" | "services";

export interface ServiceIconProps extends HTMLAttributes<HTMLDivElement> {
  type?: ServiceIconType;
  size?: number;
}

const iconMap: Record<ServiceIconType, string> = {
  all: allIcon,
  homes: homesIcon,
  hotels: hotelsIcon,
  experiences: experiencesIcon,
  services: servicesIcon,
};

export const ServiceIcon = forwardRef<HTMLDivElement, ServiceIconProps>(function ServiceIcon(
  { type = "all", size = 40, className, style, ...rest },
  ref,
) {
  const classes = ["ds-service-icon", className].filter(Boolean).join(" ");

  return (
    <div
      ref={ref}
      className={classes}
      style={{ width: size, height: size, ...style }}
      data-testid="ds-service-icon"
      {...rest}
    >
      <img src={iconMap[type]} alt={type} className="ds-service-icon__img" />
    </div>
  );
});
