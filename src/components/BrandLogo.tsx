import React from "react";
import Image from "next/image";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import araliaLogo from "../../public/images/aralia-logo.png";

interface BrandLogoProps {
  showSubtext?: boolean;
  size?: "sm" | "md";
  tone?: "dark" | "light";
}

export function BrandLogo({ size = "md" }: BrandLogoProps) {
  const isSm = size === "sm";

  return (
    <span className="group/logo inline-flex items-center select-none">
      <Image
        src={araliaLogo}
        alt="Aaralia — Powered by Aaura Softwares"
        unoptimized
        loading={isSm ? "lazy" : "eager"}
        className={`w-auto shrink-0 object-contain transition-transform duration-300 ease-out group-hover/logo:scale-[1.03] ${
          isSm ? "h-[40px]" : "h-[46px] sm:h-[50px]"
        }`}
      />
    </span>
  );
}

export function ArrowSquare({
  variant = "glass",
  direction = "up-right",
}: {
  variant?: "glass" | "dark" | "muted" | "blue";
  direction?: "up-right" | "down";
}) {
  const styles = {
    glass: "bg-white/20 text-white",
    dark: "bg-[#282b21]/10 text-[#282b21]",
    muted: "bg-[#dce3ec] text-[#4c6178]",
    blue: "bg-[#d5e0ec] text-[#3d5673]",
  }[variant];

  return (
    <span className={`arrow-badge ${styles}`} aria-hidden="true">
      {direction === "down" ? (
        <ArrowDown className="h-3.5 w-3.5" strokeWidth={2.2} />
      ) : (
        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} />
      )}
    </span>
  );
}

export function Eyebrow({
  children,
  dark = false,
  dotColor = "#e74b27",
}: {
  children: React.ReactNode;
  dark?: boolean;
  dotColor?: string;
}) {
  return (
    <div className="eyebrow inline-flex items-center gap-2">
      <span
        className="h-1.5 w-1.5 rounded-full shrink-0"
        style={{ backgroundColor: dotColor }}
        aria-hidden="true"
      />
      <span className={dark ? "text-[#d5d8cc]" : "text-[#5c5f58]"}>
        {children}
      </span>
    </div>
  );
}
