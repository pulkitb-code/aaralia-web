"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandLogo, ArrowSquare } from "./BrandLogo";
import { InkUnderline } from "./EditorialAnimations";
import { useUiModal } from "./SmoothScrollProvider";

export function Footer() {
  const pathname = usePathname();
  const { openDemoModal } = useUiModal();
  const isPricing = pathname === "/pricing";

  return (
    <footer className="border-t border-[#e5e6dc] bg-[#f7f7ef]">
      <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-start">
          <div className="max-w-xs">
            <Link href="/" aria-label="Aaralia home">
              <BrandLogo size="sm" showSubtext />
            </Link>
            <p className="mt-3 text-xs leading-relaxed text-[#5c5f58]">
              {isPricing
                ? "From good ideas to great, everything works together."
                : "Work gets better when everything works together."}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#5c5f58]"
          >
            <Link href="/product" className="transition hover:text-[#282b21]">
              <InkUnderline>Product</InkUnderline>
            </Link>
            <Link href="/careers" className="transition hover:text-[#282b21]">
              <InkUnderline>Careers</InkUnderline>
            </Link>
            <Link href="/about" className="transition hover:text-[#282b21]">
              <InkUnderline>About</InkUnderline>
            </Link>
            {isPricing ? (
              <>
                <button
                  type="button"
                  onClick={() => openDemoModal("Talk to our team")}
                  className="cursor-pointer transition hover:text-[#282b21]"
                >
                  <InkUnderline>Contact</InkUnderline>
                </button>
                <Link
                  href="/pricing"
                  className="transition hover:text-[#282b21]"
                >
                  <InkUnderline>Terms</InkUnderline>
                </Link>
              </>
            ) : (
              <button
                type="button"
                onClick={() => openDemoModal("Say hello to Aaralia")}
                className="group inline-flex items-center gap-2 text-[#282b21] transition hover:opacity-80"
              >
                <span>Say hello</span>
                <ArrowSquare variant="muted" />
              </button>
            )}
          </nav>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#e5e6dc] pt-6 text-[11px] text-[#7a7d75] sm:flex-row sm:items-center">
          <p>© 2026 Aaralia. Built for people.</p>
          <p>
            {isPricing
              ? "Thoughtfully connected. Remarkably human."
              : "Thoughtfully connected. Intentionally human."}
          </p>
        </div>
      </div>
    </footer>
  );
}
