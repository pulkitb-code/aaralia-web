"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  BookOpen,
  Check,
  FileSpreadsheet,
  Users,
} from "lucide-react";
import { ArrowSquare } from "./BrandLogo";

interface RippleState {
  id: number;
  x: number;
  y: number;
}

interface CardConfig {
  id: string;
  tag: string;
  title: string;
  desc: string;
  cta: string;
  iconBg: string;
  accent: string;
  bloomBg: string;
  borderActive: string;
  badgeSoft: string;
  icon: React.ElementType;
  crmBadge?: boolean;
  bullets: string[];
}

const CARDS: CardConfig[] = [
  {
    id: "people",
    tag: "PEOPLE",
    title: "Every employee moment, connected.",
    desc: "Recruit, onboard, engage, and develop your people with one intelligent source of truth.",
    cta: "Explore People",
    iconBg: "bg-[#efe4fb]",
    accent: "#7c52b8",
    bloomBg: "#f5edfd",
    borderActive: "#c8acec",
    badgeSoft: "bg-[#e7d6fa] text-[#553485]",
    icon: Users,
    bullets: ["Smart onboarding", "Unified profiles"],
  },
  {
    id: "crm",
    tag: "CRM",
    title: "Relationships that move business forward.",
    desc: "Unify customer context, opportunities, and follow-ups so teams always know the next best action.",
    cta: "Explore CRM",
    iconBg: "bg-[#e3eadb]",
    accent: "#4e6b3d",
    bloomBg: "#edf2e6",
    borderActive: "#b8cca6",
    badgeSoft: "bg-[#dce7cf] text-[#364d29]",
    icon: ArrowUpRight,
    crmBadge: true,
    bullets: ["Deal momentum", "Next best action"],
  },
  {
    id: "payroll",
    tag: "PAYROLL",
    title: "Accurate, compliant, and remarkably simple.",
    desc: "Turn complex payroll operations into a dependable workflow your people can trust.",
    cta: "Explore Payroll",
    iconBg: "bg-[#faebd0]",
    accent: "#c9741f",
    bloomBg: "#fdf3e2",
    borderActive: "#ecc890",
    badgeSoft: "bg-[#f6e1bc] text-[#84490d]",
    icon: FileSpreadsheet,
    bullets: ["Synced attendance", "1-click close"],
  },
  {
    id: "learning",
    tag: "LEARNING",
    title: "Build the skills your future needs.",
    desc: "Identify gaps, personalize learning journeys, and make growth part of everyday work.",
    cta: "Explore Learning",
    iconBg: "bg-[#e2eaf7]",
    accent: "#496d9c",
    bloomBg: "#ebf1fa",
    borderActive: "#b3c9e8",
    badgeSoft: "bg-[#d6e3f5] text-[#2e4b70]",
    icon: BookOpen,
    bullets: ["Skill gap maps", "Guided tracks"],
  },
];

function MiniPreview({ id, accent }: { id: string; accent: string }) {
  if (id === "people") {
    return (
      <div className="flex items-center justify-between gap-2 rounded-2xl border border-[#7c52b8]/15 bg-white/80 px-3 py-2 backdrop-blur-xs">
        <div className="flex items-center -space-x-1.5">
          {["MS", "OP", "PR"].map((initials, i) => (
            <motion.span
              key={initials}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: i * 0.06, type: "spring", stiffness: 420, damping: 24 }}
              className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-white text-[9px] font-bold leading-none text-white"
              style={{
                backgroundColor: i === 0 ? "#7c52b8" : i === 1 ? "#e74b27" : "#496d9c",
              }}
            >
              {initials}
            </motion.span>
          ))}
          <motion.span
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 420, damping: 24 }}
            className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#282b21] text-[9px] font-bold leading-none text-[#dfefb1]"
          >
            +4
          </motion.span>
        </div>
        <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-[#553485]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#7c52b8] animate-pulse" />
          Onboarding live
        </span>
      </div>
    );
  }

  if (id === "crm") {
    return (
      <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#4e6b3d]/15 bg-white/80 px-3 py-2 backdrop-blur-xs">
        <div className="flex h-6 items-end gap-1">
          {[42, 68, 55, 86, 100].map((h, i) => (
            <motion.span
              key={i}
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ delay: i * 0.05, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              style={{
                height: `${h}%`,
                transformOrigin: "bottom",
                backgroundColor: i === 4 ? accent : "#b8cca6",
              }}
              className="w-2 rounded-t-[2px]"
            />
          ))}
        </div>
        <span className="text-[10px] font-semibold text-[#364d29]">
          ↑ 18% pipeline
        </span>
      </div>
    );
  }

  if (id === "payroll") {
    return (
      <div className="rounded-2xl border border-[#c9741f]/18 bg-white/80 px-3 py-2 backdrop-blur-xs">
        <div className="flex items-center justify-between text-[10px] font-semibold text-[#84490d]">
          <span className="inline-flex items-center gap-1">
            <Check className="h-3 w-3 text-[#4e6b3d]" />
            Payday verified
          </span>
          <span className="tabular-nums">100%</span>
        </div>
        <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#f0dec0]">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full origin-left rounded-full"
            style={{ backgroundColor: accent }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-1.5 rounded-2xl border border-[#496d9c]/15 bg-white/80 px-3 py-2 backdrop-blur-xs">
      {[
        { label: "AI Readiness", pct: 92 },
        { label: "Team Growth", pct: 78 },
      ].map((bar, idx) => (
        <div key={bar.label} className="flex items-center gap-2 text-[10px]">
          <span className="w-20 shrink-0 font-medium text-[#2e4b70]">
            {bar.label}
          </span>
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#d9e4f3]">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: bar.pct / 100 }}
              transition={{
                delay: idx * 0.1,
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="h-full w-full origin-left rounded-full"
              style={{ backgroundColor: accent }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * Interactive 4-card platform deck with radial pastel color bloom from icon badge,
 * expanding sibling-responsive hover/click layout, click ripple wave, and live mini-UI previews.
 */
export function PlatformShowcaseCards() {
  const prefersReduced = useReducedMotion();
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [ripples, setRipples] = useState<Record<string, RippleState[]>>({});

  const activeId = hoveredId ?? selectedId;

  const handleCardClick = (
    e: React.MouseEvent<HTMLElement>,
    cardId: string
  ) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Date.now() + Math.random();

    if (!prefersReduced) {
      setRipples((prev) => ({
        ...prev,
        [cardId]: [...(prev[cardId] ?? []), { id, x, y }],
      }));
      window.setTimeout(() => {
        setRipples((prev) => ({
          ...prev,
          [cardId]: (prev[cardId] ?? []).filter((r) => r.id !== id),
        }));
      }, 650);
    }

    setSelectedId((prev) => (prev === cardId ? null : cardId));
  };

  return (
    <div
      data-gsap="stagger-grid"
      onMouseLeave={() => setHoveredId(null)}
      className="mt-12 grid gap-4 sm:grid-cols-2 lg:flex lg:items-stretch lg:gap-4"
    >
      {CARDS.map((card) => {
        const Icon = card.icon;
        const isActive = activeId === card.id;
        const isPinned = selectedId === card.id;
        const hasAnyActive = activeId !== null;
        const cardRipples = ripples[card.id] ?? [];

        return (
          <motion.article
            key={card.id}
            data-gsap-item
            tabIndex={0}
            aria-expanded={isActive}
            onMouseEnter={() => setHoveredId(card.id)}
            onFocus={() => setHoveredId(card.id)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                setHoveredId((prev) => (prev === card.id ? null : prev));
              }
            }}
            onClick={(e) => handleCardClick(e, card.id)}
            onKeyDown={(e) => {
              if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) {
                e.preventDefault();
                setSelectedId((prev) => (prev === card.id ? null : card.id));
              }
            }}
            animate={
              prefersReduced
                ? undefined
                : {
                    y: isActive ? -6 : 0,
                    opacity: hasAnyActive && !isActive ? 0.8 : 1,
                  }
            }
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            style={{
              flexGrow: hasAnyActive ? (isActive ? 1.55 : 0.84) : 1,
              flexBasis: 0,
              borderColor: isActive ? card.borderActive : "#dedfd4",
              transition: prefersReduced
                ? undefined
                : "flex-grow 0.48s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s ease, box-shadow 0.35s ease",
              boxShadow: isActive
                ? "0 24px 48px -18px rgba(40, 43, 33, 0.18), 0 8px 20px -10px rgba(40, 43, 33, 0.1)"
                : "0 1px 2px rgba(40, 43, 33, 0.03)",
            }}
            className="group relative flex min-h-[328px] lg:min-h-[380px] cursor-pointer flex-col justify-between overflow-hidden rounded-3xl border bg-[#f9f9f3] p-6 select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#282b21]"
          >
            {/* Radial pastel color bloom radiating from the icon badge */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0"
              style={{
                backgroundColor: card.bloomBg,
                clipPath: isActive
                  ? "circle(165% at 44px 44px)"
                  : "circle(0% at 44px 44px)",
                transition: prefersReduced
                  ? "none"
                  : "clip-path 0.58s cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            />

            {/* Top accent sweep line */}
            <motion.span
              aria-hidden="true"
              initial={false}
              animate={{ scaleX: isActive ? 1 : 0 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              style={{ backgroundColor: card.accent }}
              className="pointer-events-none absolute left-0 right-0 top-0 z-20 h-[3px] origin-left"
            />

            {/* Tactile click ripple rings */}
            <AnimatePresence>
              {cardRipples.map((ripple) => (
                <motion.span
                  key={ripple.id}
                  aria-hidden="true"
                  initial={{ scale: 0, opacity: 0.42 }}
                  animate={{ scale: 4.5, opacity: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    left: ripple.x,
                    top: ripple.y,
                    backgroundColor: card.accent,
                    translateX: "-50%",
                    translateY: "-50%",
                  }}
                  className="pointer-events-none absolute z-10 h-24 w-24 rounded-full"
                />
              ))}
            </AnimatePresence>

            {/* Card Content */}
            <div className="relative z-20">
              <div className="flex items-center justify-between gap-2">
                <div className="relative">
                  {/* Soft pulsing ring around icon when active */}
                  {isActive && !prefersReduced && (
                    <motion.span
                      aria-hidden="true"
                      initial={{ scale: 0.9, opacity: 0.55 }}
                      animate={{ scale: 1.55, opacity: 0 }}
                      transition={{
                        duration: 1.25,
                        repeat: Infinity,
                        ease: "easeOut",
                      }}
                      style={{ borderColor: card.accent }}
                      className="pointer-events-none absolute inset-0 rounded-xl border"
                    />
                  )}
                  <motion.span
                    animate={
                      isActive && !prefersReduced
                        ? { scale: 1.12, rotate: -6 }
                        : { scale: 1, rotate: 0 }
                    }
                    transition={{ type: "spring", stiffness: 360, damping: 20 }}
                    className={`relative flex h-10 w-10 items-center justify-center rounded-xl text-[#282b21] ${card.iconBg}`}
                  >
                    {card.crmBadge ? (
                      <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#6786a8] text-white">
                        <Icon className="h-3.5 w-3.5" strokeWidth={2.2} />
                      </span>
                    ) : (
                      <Icon className="h-4 w-4" />
                    )}
                  </motion.span>
                </div>

                {isPinned && (
                  <motion.span
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className={`rounded-full px-2 py-0.5 text-[9px] font-bold tracking-wider uppercase ${card.badgeSoft}`}
                  >
                    Pinned
                  </motion.span>
                )}
              </div>

              <p
                className="mt-6 text-[10px] font-semibold tracking-[0.14em] transition-colors duration-300"
                style={{ color: isActive ? card.accent : "#7a7d75" }}
              >
                {card.tag}
              </p>
              <h3 className="mt-2 text-lg font-semibold leading-snug text-[#282b21]">
                {card.title}
              </h3>
              <p className="mt-2.5 text-xs leading-relaxed text-[#5c5f58]">
                {card.desc}
              </p>

              {/* Animated mini-UI preview + quick pills revealed on hover or click */}
              <AnimatePresence initial={false}>
                {isActive && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, height: 0 }}
                    animate={{ opacity: 1, y: 0, height: "auto" }}
                    exit={{ opacity: 0, y: 6, height: 0 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="pt-4 space-y-2.5">
                      <MiniPreview id={card.id} accent={card.accent} />
                      <div className="flex flex-wrap gap-1.5">
                        {card.bullets.map((b, i) => (
                          <motion.span
                            key={b}
                            initial={{ opacity: 0, x: -6 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.08 + i * 0.06 }}
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold ${card.badgeSoft}`}
                          >
                            <Check className="h-2.5 w-2.5" strokeWidth={2.6} />
                            {b}
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Bottom Action Bar */}
            <div className="relative z-20 mt-6 border-t border-[#282b21]/10 pt-4">
              <Link
                href="/product"
                onClick={(e) => e.stopPropagation()}
                className={`flex w-full items-center justify-between rounded-full text-xs font-semibold transition-all duration-300 ${
                  isActive
                    ? "bg-[#282b21] px-4 py-2 text-white shadow-sm"
                    : "px-0 py-2 text-[#282b21] hover:opacity-80"
                }`}
              >
                <span>{card.cta}</span>
                <ArrowSquare variant={isActive ? "glass" : "blue"} />
              </Link>
            </div>
          </motion.article>
        );
      })}
    </div>
  );
}
