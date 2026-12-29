import React from "react";
import { ArrowUpRight, ArrowDown } from "lucide-react";

interface BrandLogoProps {
  showSubtext?: boolean;
  size?: "sm" | "md";
}

export function BrandLogo({ showSubtext = false, size = "md" }: BrandLogoProps) {
  const isSm = size === "sm";

  return (
    <span className="inline-flex items-center gap-3.5 select-none">
      <span className="inline-flex items-end gap-1.5">
        {/* Aaralia 'a' mark: tilted coral pill + rounded droplet */}
        <svg
          width={isSm ? 26 : 30}
          height={isSm ? 28 : 32}
          viewBox="0 0 32 34"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <rect
            x="16.5"
            y="1.2"
            width="9.2"
            height="31.5"
            rx="4.6"
            transform="rotate(30 16.5 1.2)"
            fill="#e74b27"
          />
          <path
            d="M17.9 18.5H24.7C28.4555 18.5 31.5 21.5445 31.5 25.3V26.3C31.5 30.0555 28.4555 33.1 24.7 33.1C20.9445 33.1 17.9 30.0555 17.9 26.3V18.5Z"
            fill="#e74b27"
          />
        </svg>
        <span
          className={`font-bold tracking-[-0.03em] leading-none text-[#171918] ${
            isSm ? "text-[20px] pb-[1px]" : "text-[23px] pb-[1px]"
          }`}
        >
          aralia
        </span>
      </span>

      {showSubtext && (
        <>
          <span className="hidden h-6 w-px bg-[#cfd3d0] sm:block" />
          <span className="hidden flex-col leading-[1.15] sm:flex">
            <span className="text-[11px] font-semibold tracking-[-0.01em] text-[#6d7678]">
              powered by
            </span>
            <span className="text-[12.5px] font-bold tracking-[-0.01em] text-[#263638]">
              Aaura Softwares
            </span>
          </span>
        </>
      )}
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
