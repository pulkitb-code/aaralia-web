"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { ArrowSquare, BrandLogo } from "./BrandLogo";
import { useUiModal } from "./SmoothScrollProvider";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Product", href: "/product" },
  { label: "Careers", href: "/careers" },
  { label: "About", href: "/about" },
  { label: "Plans and Pricing", href: "/pricing" },
];

export function Navbar() {
  const pathname = usePathname();
  const { openDemoModal } = useUiModal();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Top announcement bar */}
      <div className="bg-[#272820] px-3 py-2 text-center text-xs text-[#eaece1]">
        <Link
          href="/careers"
          className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 transition hover:opacity-90"
        >
          <span className="rounded-full bg-[#dfefb1] px-2.5 py-0.5 text-[11px] font-semibold text-[#272820]">
            We&apos;re hiring
          </span>
          <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-[12px] text-[#e4e6db]">
            <span>Good people. Big possibilities. Join our team</span>
            <span
              className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded bg-[#3b4238] text-[#dbe5f0]"
              aria-hidden="true"
            >
              <ArrowUpRight className="h-2.5 w-2.5" strokeWidth={2.4} />
            </span>
          </span>
        </Link>
      </div>

      {/* Floating pill navigation */}
      <div className="relative border-b border-[#e8e8dd]/70 bg-[#f7f7ef]/88 backdrop-blur-md">
        <motion.div
          style={{ scaleX }}
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-[#e74b27]/85"
        />
        <div className="mx-auto flex h-[74px] max-w-[1320px] items-center justify-between px-4 sm:px-6 lg:px-10">
          <Link href="/" aria-label="Aaralia home">
            <BrandLogo showSubtext />
          </Link>

          {/* Desktop centered pill nav */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1 rounded-full border border-[#dedfd4] bg-[#f2f2e7] p-1"
          >
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${
                    active
                      ? "text-[#282b21]"
                      : "text-[#5c5f58] hover:text-[#282b21]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="activeNavPill"
                      className="absolute inset-0 rounded-full bg-white shadow-xs border border-[#e3e4d9]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right CTA + Mobile menu trigger */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => openDemoModal("Book a demo with Aaralia")}
              className="aaralia-btn hidden sm:inline-flex items-center gap-3 rounded-full bg-[#282b21] px-5 py-2.5 text-[13px] font-medium text-white hover:bg-[#1c1f17]"
            >
              <span>Book a demo</span>
              <ArrowSquare variant="glass" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#dedfd4] bg-[#f9f9f3] text-[#282b21] lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-[#dedfd4] bg-[#f7f7ef] lg:hidden"
            >
              <nav className="flex flex-col gap-1 px-4 py-4">
                {NAV_ITEMS.map((item) => {
                  const active = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`rounded-2xl px-4 py-3 text-sm font-medium transition ${
                        active
                          ? "bg-[#e5eacb] text-[#282b21]"
                          : "text-[#5c5f58] hover:bg-[#eaece1] hover:text-[#282b21]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openDemoModal("Book a demo with Aaralia");
                  }}
                  className="aaralia-btn mt-2 flex items-center justify-center gap-3 rounded-full bg-[#282b21] px-5 py-3 text-sm font-medium text-white"
                >
                  <span>Book a demo</span>
                  <ArrowSquare variant="glass" />
                </button>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
