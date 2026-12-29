"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, Heart, ArrowLeftRight, ArrowUpRight, Sun } from "lucide-react";
import { ArrowSquare, Eyebrow } from "@/components/BrandLogo";
import { CtaBanner } from "@/components/CtaBanner";
import {
  TextScramble,
  TypewriterPhrase,
} from "@/components/EditorialAnimations";
import { MagneticWrap, SpotlightCard } from "@/components/MotionPrimitives";
import { PageAnimator } from "@/components/PageAnimator";
import { useUiModal } from "@/components/SmoothScrollProvider";

const PRINCIPLES = [
  {
    num: "01",
    title: "Start with the human.",
    desc: "Real people, real work, real context. We stay close to the problem before reaching for the solution.",
  },
  {
    num: "02",
    title: "Make complexity feel calm.",
    desc: "We sweat the details so our customers don't have to. Simplicity is a result of deep thinking.",
  },
  {
    num: "03",
    title: "Move with care and courage.",
    desc: "We share early, challenge kindly, and choose progress over the comfort of perfect certainty.",
  },
  {
    num: "04",
    title: "Own the whole outcome.",
    desc: "We take responsibility beyond our individual craft and celebrate impact, not activity.",
  },
];

interface RippleState {
  id: number;
  x: number;
  y: number;
}

const PERKS = [
  {
    id: "flexibility",
    category: "FLEXIBILITY",
    title: "Work, your way.",
    desc: "Hybrid by design, with focused time and intentional collaboration.",
    badge: "3 in · 2 remote",
    bloomBg: "#e5eacb",
    iconBg: "bg-[#d7e0b4]",
    accent: "#4e6b3d",
    borderActive: "#b8cca6",
    badgeSoft: "bg-[#d7e0b4] text-[#2f4522]",
    innerBadge: true,
    iconColor: "text-white",
    icon: ArrowLeftRight,
  },
  {
    id: "wellbeing",
    category: "WELLBEING",
    title: "You're covered.",
    desc: "Comprehensive medical support for you and the people who matter to you.",
    badge: "100% family care",
    bloomBg: "#f0dfd4",
    iconBg: "bg-[#e6ccbc]",
    accent: "#c2644f",
    borderActive: "#ddb9a3",
    badgeSoft: "bg-[#e6ccbc] text-[#7a3c2d]",
    innerBadge: false,
    iconColor: "text-[#282b21]",
    icon: Heart,
  },
  {
    id: "growth",
    category: "GROWTH",
    title: "Keep becoming.",
    desc: "A generous learning budget and room to stretch into your next chapter.",
    badge: "$2,000 / year",
    bloomBg: "#e4e6ef",
    iconBg: "bg-[#d3d7e7]",
    accent: "#4f6294",
    borderActive: "#bcc3dc",
    badgeSoft: "bg-[#d3d7e7] text-[#2e3c61]",
    innerBadge: true,
    iconColor: "text-white",
    icon: ArrowUpRight,
  },
  {
    id: "rest",
    category: "REST",
    title: "Time to switch off.",
    desc: "Thoughtful leave, flexible holidays, and a culture that respects rest.",
    badge: "Flexible PTO",
    bloomBg: "#f1e8c9",
    iconBg: "bg-[#e6d9ad]",
    accent: "#a87e1f",
    borderActive: "#d9c68d",
    badgeSoft: "bg-[#e6d9ad] text-[#6d500d]",
    innerBadge: false,
    iconColor: "text-[#282b21]",
    icon: Sun,
  },
];

const OPEN_ROLES = [
  {
    id: "spd",
    team: "Product",
    title: "Senior Product Designer",
    meta: "Dubai · Hybrid",
    summary:
      "Shape the core People, Payroll, and AI workflows at Aaralia—turning intricate HR operations into calm, legible experiences.",
    bloomBg: "#f5edfd",
    accent: "#7c52b8",
    borderActive: "#c8acec",
    badgeSoft: "bg-[#e7d6fa] text-[#553485]",
  },
  {
    id: "fse",
    team: "Engineering",
    title: "Full-stack Engineer",
    meta: "Dubai · Hybrid",
    summary:
      "Build resilient, fast TypeScript and Next.js product surfaces paired with clean, well-modeled APIs across our unified data graph.",
    bloomBg: "#ebf1fa",
    accent: "#496d9c",
    borderActive: "#b3c9e8",
    badgeSoft: "bg-[#d6e3f5] text-[#2e4b70]",
  },
  {
    id: "pp",
    team: "People",
    title: "People Partner",
    meta: "Dubai · On-site",
    summary:
      "Help our growing team thrive from day one—owning onboarding, hiring partnerships, and thoughtful manager enablement.",
    bloomBg: "#edf2e6",
    accent: "#4e6b3d",
    borderActive: "#b8cca6",
    badgeSoft: "bg-[#dce7cf] text-[#364d29]",
  },
  {
    id: "csl",
    team: "Growth",
    title: "Customer Success Lead",
    meta: "Remote · MENA",
    summary:
      "Guide forward-thinking organizations onto Aaralia, turning early rollouts into long-term customer advocacy.",
    bloomBg: "#fdf3e2",
    accent: "#c9741f",
    borderActive: "#ecc890",
    badgeSoft: "bg-[#f6e1bc] text-[#84490d]",
  },
];

const TEAM_FILTERS = ["All teams", "Product", "Engineering", "People", "Growth"];

export default function CareersPage() {
  const { openDemoModal } = useUiModal();
  const prefersReduced = useReducedMotion();
  const [selectedTeam, setSelectedTeam] = useState("All teams");
  const [expandedRoleId, setExpandedRoleId] = useState<string | null>(null);
  const [hoveredPerkId, setHoveredPerkId] = useState<string | null>(null);
  const [selectedPerkId, setSelectedPerkId] = useState<string | null>(null);
  const [perkRipples, setPerkRipples] = useState<Record<string, RippleState[]>>({});
  const [hoveredRoleId, setHoveredRoleId] = useState<string | null>(null);
  const [roleRipples, setRoleRipples] = useState<Record<string, RippleState[]>>({});

  const activePerkId = hoveredPerkId ?? selectedPerkId;

  const spawnRipple = (
    e: React.MouseEvent<HTMLElement>,
    idKey: string,
    setter: React.Dispatch<React.SetStateAction<Record<string, RippleState[]>>>
  ) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Date.now() + Math.random();

    setter((prev) => ({
      ...prev,
      [idKey]: [...(prev[idKey] ?? []), { id, x, y }],
    }));
    window.setTimeout(() => {
      setter((prev) => ({
        ...prev,
        [idKey]: (prev[idKey] ?? []).filter((r) => r.id !== id),
      }));
    }, 650);
  };

  const handlePerkClick = (
    e: React.MouseEvent<HTMLElement>,
    perkId: string
  ) => {
    spawnRipple(e, perkId, setPerkRipples);
    setSelectedPerkId((prev) => (prev === perkId ? null : perkId));
  };

  const visibleRoles =
    selectedTeam === "All teams"
      ? OPEN_ROLES
      : OPEN_ROLES.filter((role) => role.team === selectedTeam);

  return (
    <PageAnimator>
      {/* HERO */}
      <section className="px-4 pt-12 pb-10 sm:px-6 lg:px-10 lg:pt-18">
        <div className="mx-auto grid max-w-[1320px] items-end gap-8 lg:grid-cols-12">
          <div data-gsap="hero-stagger" className="lg:col-span-8">
            <Eyebrow>
              <TextScramble text="CAREERS / A LITTLE DIFFERENT HERE" />
            </Eyebrow>
            <h1 className="display-hero mt-5 text-[44px] font-bold text-[#282b21] sm:text-[62px] lg:text-[74px]">
              Big ideas.
              <br />
              Good humans.
              <br />
              <span className="text-[#e74b27]">
                <TypewriterPhrase
                  words={[
                    "Your kind of place.",
                    "Your next chapter.",
                    "Where ideas grow.",
                  ]}
                />
              </span>
            </h1>
          </div>

          <div
            data-gsap="hero-stagger"
            className="flex flex-col justify-end lg:col-span-4"
          >
            <p className="text-sm leading-relaxed text-[#5c5f58]">
              We&apos;re making work better for people. Starting with the people
              who build it. Bring your curiosity, your craft, and a little
              ambition.
            </p>
            <MagneticWrap strength={0.18} className="mt-6">
              <a
                href="#open-roles"
                className="aaralia-btn inline-flex w-fit items-center gap-3 rounded-full bg-[#282b21] px-5 py-3 text-xs font-medium text-white hover:bg-[#1a1d16]"
              >
                <span>Find your next chapter</span>
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#dfefb1] text-[11px] font-bold text-[#282b21]">
                  {OPEN_ROLES.length}
                </span>
                <span aria-hidden="true">↓</span>
              </a>
            </MagneticWrap>
          </div>
        </div>
      </section>

      {/* ASYMMETRIC PHOTO + BELONGING NOTE */}
      <section className="px-4 pb-16 sm:px-6 lg:px-10 lg:pb-24">
        <div className="mx-auto grid max-w-[1320px] gap-6 lg:grid-cols-12">
          <div
            data-gsap="clip-reveal"
            className="group overflow-hidden rounded-3xl border border-[#dedfd4] bg-[#f9f9f3] lg:col-span-8"
          >
            <div className="relative h-[260px] w-full overflow-hidden sm:h-[340px] lg:h-[380px]">
              <Image
                src="/images/team-office.jpg"
                alt="Aaralia team working together"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 px-6 py-4 text-xs text-[#5c5f58]">
              <span>Different minds. One shared mission.</span>
              <a
                href="#way-of-working"
                className="group/link inline-flex items-center gap-2 font-medium text-[#282b21]"
              >
                <span>Life at Aaralia</span>
                <ArrowSquare variant="blue" />
              </a>
            </div>
          </div>

          <SpotlightCard
            data-gsap="fade-up"
            spotlightColor="rgba(255, 255, 255, 0.45)"
            className="min-h-[340px] rounded-3xl bg-[#e5eacb] p-8 sm:p-10 lg:col-span-4"
          >
            <p className="eyebrow text-[#525943]">A NOTE ON BELONGING</p>
            <div className="my-8">
              <h2 className="display-section text-3xl font-semibold text-[#282b21]">
                Come as you are.
                <br />
                Build what
                <br />
                could be.
              </h2>
              <p className="mt-4 text-xs leading-relaxed text-[#4f5542]">
                Curious minds. Kind humans. Ambitious work. There&apos;s room
                for your perspective here.
              </p>
            </div>
            <p className="border-t border-[#c9d1aa] pt-4 text-xs font-semibold text-[#282b21]">
              Small team. Meaningful ambition.
            </p>
          </SpotlightCard>
        </div>
      </section>

      {/* DARK PRINCIPLES LIST */}
      <section
        id="way-of-working"
        className="bg-[#292d26] px-4 py-16 text-[#f7f6e9] sm:px-6 lg:px-10 lg:py-24"
      >
        <div className="mx-auto grid max-w-[1320px] gap-12 lg:grid-cols-12">
          <div data-gsap="fade-up" className="lg:col-span-5">
            <Eyebrow dark>OUR WAY OF WORKING</Eyebrow>
            <h2 className="display-section mt-4 text-4xl font-semibold sm:text-5xl">
              High standards.
              <br />
              <span className="text-[#dfefb1]">Low egos.</span>
            </h2>
            <p className="mt-5 max-w-xs text-xs leading-relaxed text-[#b8bbb0]">
              The way we build matters as much as what we build. Here&apos;s
              what that looks like, every day.
            </p>
          </div>

          <div
            data-gsap="stagger-grid"
            className="divide-y divide-[#42463e] border-t border-[#42463e] lg:col-span-7"
          >
            {PRINCIPLES.map((item) => (
              <div
                key={item.num}
                data-gsap-item
                className="group relative flex items-start gap-6 py-6 pl-0 transition-all duration-300 hover:pl-4"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-4 left-0 top-4 w-[2.5px] origin-top scale-y-0 rounded-full bg-[#e74b27] transition-transform duration-300 group-hover:scale-y-100"
                />
                <span className="mt-1 text-xs font-semibold tabular-nums text-[#dfefb1] transition-colors duration-300 group-hover:text-[#e74b27]">
                  {item.num}
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-[#f7f6e9] transition-colors duration-300 group-hover:text-[#e74b27]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 max-w-lg text-xs sm:text-sm leading-relaxed text-[#b8bbb0]">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4 PASTEL PERKS */}
      <section className="px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-[1320px]">
          <div
            data-gsap="fade-up"
            className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
          >
            <div>
              <Eyebrow>ROOM TO DO YOUR BEST WORK</Eyebrow>
              <h2 className="display-section mt-4 text-3xl font-semibold text-[#282b21] sm:text-5xl">
                A good workday.
                <br />A full life outside it.
              </h2>
            </div>
            <p className="max-w-xs text-xs leading-relaxed text-[#5c5f58]">
              Great work needs space, trust, and the right kind of support. We
              make room for all three.
            </p>
          </div>

          <div
            data-gsap="stagger-grid"
            onMouseLeave={() => setHoveredPerkId(null)}
            className="mt-12 grid gap-4 sm:grid-cols-2 lg:flex lg:items-stretch lg:gap-4"
          >
            {PERKS.map((perk) => {
              const Icon = perk.icon;
              const isActive = activePerkId === perk.id;
              const isPinned = selectedPerkId === perk.id;
              const hasAnyActive = activePerkId !== null;
              const cardRipples = perkRipples[perk.id] ?? [];

              return (
                <motion.article
                  key={perk.id}
                  data-gsap-item
                  tabIndex={0}
                  aria-expanded={isActive}
                  onMouseEnter={() => setHoveredPerkId(perk.id)}
                  onFocus={() => setHoveredPerkId(perk.id)}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                      setHoveredPerkId((prev) => (prev === perk.id ? null : prev));
                    }
                  }}
                  onClick={(e) => handlePerkClick(e, perk.id)}
                  onKeyDown={(e) => {
                    if (
                      e.target === e.currentTarget &&
                      (e.key === "Enter" || e.key === " ")
                    ) {
                      e.preventDefault();
                      setSelectedPerkId((prev) =>
                        prev === perk.id ? null : perk.id
                      );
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
                    borderColor: isActive ? perk.borderActive : "#dedfd4",
                    transition: prefersReduced
                      ? undefined
                      : "flex-grow 0.48s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s ease, box-shadow 0.35s ease",
                    boxShadow: isActive
                      ? "0 24px 48px -18px rgba(40, 43, 33, 0.18), 0 8px 20px -10px rgba(40, 43, 33, 0.1)"
                      : "0 1px 2px rgba(40, 43, 33, 0.03)",
                  }}
                  className="group relative flex min-h-[268px] lg:min-h-[300px] cursor-pointer flex-col justify-between overflow-hidden rounded-3xl border bg-[#f9f9f3] p-6 select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#282b21]"
                >
                  {/* Radial pastel color bloom radiating from the icon badge */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-0"
                    style={{
                      backgroundColor: perk.bloomBg,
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
                    style={{ backgroundColor: perk.accent }}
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
                          backgroundColor: perk.accent,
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
                            style={{ borderColor: perk.accent }}
                            className="pointer-events-none absolute inset-0 rounded-xl border"
                          />
                        )}
                        <motion.span
                          animate={
                            isActive && !prefersReduced
                              ? { scale: 1.12, rotate: -6 }
                              : { scale: 1, rotate: 0 }
                          }
                          transition={{
                            type: "spring",
                            stiffness: 360,
                            damping: 20,
                          }}
                          className={`relative flex h-10 w-10 items-center justify-center rounded-xl ${perk.iconBg} ${perk.iconColor}`}
                        >
                          {perk.innerBadge ? (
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
                          className={`rounded-full px-2 py-0.5 text-[9px] font-bold tracking-wider uppercase ${perk.badgeSoft}`}
                        >
                          Pinned
                        </motion.span>
                      )}
                    </div>

                    <p
                      className="mt-6 text-[10px] font-semibold tracking-[0.14em] transition-colors duration-300"
                      style={{ color: isActive ? perk.accent : "#7a7d75" }}
                    >
                      {perk.category}
                    </p>
                    <h3 className="mt-2 text-lg font-semibold leading-snug text-[#282b21]">
                      {perk.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#5c5f58]">
                      {perk.desc}
                    </p>
                  </div>

                  {/* Bottom Highlight Bar */}
                  <div className="relative z-20 mt-6 border-t border-[#282b21]/10 pt-3.5">
                    <div
                      className={`flex w-full items-center justify-between rounded-full text-[11px] font-semibold transition-all duration-300 ${
                        isActive
                          ? "bg-[#282b21] px-3.5 py-2 text-white shadow-sm"
                          : "px-0 py-1.5 text-[#5c5f58]"
                      }`}
                    >
                      <span className="inline-flex items-center gap-1.5">
                        {isActive && (
                          <Check className="h-3 w-3 text-[#dfefb1]" strokeWidth={2.6} />
                        )}
                        <span>{perk.badge}</span>
                      </span>
                      <span
                        className="h-2 w-2 rounded-full transition-colors duration-300"
                        style={{
                          backgroundColor: isActive ? "#dfefb1" : perk.accent,
                        }}
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* INTERACTIVE OPEN ROLES */}
      <section
        id="open-roles"
        className="border-t border-[#e5e6dc] bg-[#eaece1]/60 px-4 py-16 sm:px-6 lg:px-10 lg:py-24"
      >
        <div className="mx-auto grid max-w-[1320px] gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
            <Eyebrow>FIND YOUR PEOPLE</Eyebrow>
            <h2 className="display-section mt-4 text-3xl font-semibold text-[#282b21] sm:text-5xl">
              Your next
              <br />
              &ldquo;I&apos;m in.&rdquo;
            </h2>
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-[#5c5f58]">
              We&apos;re growing deliberately. Find a role that feels like
              you—and help us shape what comes next.
            </p>

            {/* Filter Pills with layoutId */}
            <div className="mt-7 flex flex-wrap gap-2 lg:flex-col lg:items-start">
              {TEAM_FILTERS.map((team) => {
                const active = selectedTeam === team;
                const count =
                  team === "All teams"
                    ? OPEN_ROLES.length
                    : OPEN_ROLES.filter((r) => r.team === team).length;
                return (
                  <button
                    key={team}
                    type="button"
                    onClick={() => setSelectedTeam(team)}
                    className={`relative inline-flex cursor-pointer items-center gap-3 rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                      active
                        ? "text-white"
                        : "text-[#5c5f58] hover:bg-[#e1e3d7] hover:text-[#282b21]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="careersTeamPill"
                        className="absolute inset-0 rounded-full bg-[#282b21]"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                      />
                    )}
                    <span className="relative z-10">{team}</span>
                    <span
                      className={`relative z-10 text-[11px] ${
                        active ? "text-[#dfefb1]" : "text-[#8b8e83]"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-8">
            <p className="mb-4 text-xs font-medium text-[#5c5f58]">
              {visibleRoles.length} open{" "}
              {visibleRoles.length === 1 ? "position" : "positions"} across the
              team
            </p>

            <div
              className="space-y-4"
              onMouseLeave={() => setHoveredRoleId(null)}
            >
              <AnimatePresence mode="popLayout">
                {visibleRoles.map((role) => {
                  const isOpen = expandedRoleId === role.id;
                  const isActive = hoveredRoleId === role.id || isOpen;
                  const hasHoveredRole = hoveredRoleId !== null;
                  const ripples = roleRipples[role.id] ?? [];
                  return (
                    <motion.div
                      key={role.id}
                      layout
                      initial={{ opacity: 0, y: 12 }}
                      animate={
                        prefersReduced
                          ? { opacity: 1, y: 0 }
                          : {
                              opacity: hasHoveredRole && !isActive ? 0.82 : 1,
                              y: isActive ? -3 : 0,
                            }
                      }
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      onMouseEnter={() => setHoveredRoleId(role.id)}
                      onFocus={() => setHoveredRoleId(role.id)}
                      onBlur={(e) => {
                        if (
                          !e.currentTarget.contains(
                            e.relatedTarget as Node | null
                          )
                        ) {
                          setHoveredRoleId((prev) =>
                            prev === role.id ? null : prev
                          );
                        }
                      }}
                      style={{
                        borderColor: isActive ? role.borderActive : "#dedfd4",
                        boxShadow: isActive
                          ? "0 20px 42px -18px rgba(40, 43, 33, 0.16), 0 6px 16px -10px rgba(40, 43, 33, 0.08)"
                          : "0 1px 2px rgba(40, 43, 33, 0.03)",
                        transition: prefersReduced
                          ? undefined
                          : "border-color 0.3s ease, box-shadow 0.35s ease",
                      }}
                      className="relative overflow-hidden rounded-3xl border bg-[#f9f9f3] p-6 sm:p-7"
                    >
                      {/* Radial pastel color bloom radiating from team pill */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 z-0"
                        style={{
                          backgroundColor: role.bloomBg,
                          clipPath: isActive
                            ? "circle(155% at 56px 36px)"
                            : "circle(0% at 56px 36px)",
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
                        transition={{
                          duration: 0.42,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        style={{ backgroundColor: role.accent }}
                        className="pointer-events-none absolute left-0 right-0 top-0 z-20 h-[3px] origin-left"
                      />

                      {/* Click ripple rings */}
                      <AnimatePresence>
                        {ripples.map((ripple) => (
                          <motion.span
                            key={ripple.id}
                            aria-hidden="true"
                            initial={{ scale: 0, opacity: 0.36 }}
                            animate={{ scale: 4.5, opacity: 0 }}
                            exit={{ opacity: 0 }}
                            transition={{
                              duration: 0.62,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            style={{
                              left: ripple.x,
                              top: ripple.y,
                              backgroundColor: role.accent,
                              translateX: "-50%",
                              translateY: "-50%",
                            }}
                            className="pointer-events-none absolute z-10 h-24 w-24 rounded-full"
                          />
                        ))}
                      </AnimatePresence>

                      <div className="relative z-20">
                        <button
                          type="button"
                          onClick={(e) => {
                            spawnRipple(e, role.id, setRoleRipples);
                            setExpandedRoleId(isOpen ? null : role.id);
                          }}
                          className="group flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                        >
                          <div>
                            <span
                              style={{
                                borderColor: isActive
                                  ? role.borderActive
                                  : "#dedfd4",
                              }}
                              className={`inline-block rounded-full border px-3 py-1 text-[11px] font-medium transition-colors duration-300 ${
                                isActive
                                  ? role.badgeSoft
                                  : "bg-white text-[#5c5f58]"
                              }`}
                            >
                              {role.team}
                            </span>
                            <h3 className="mt-3 text-lg font-semibold text-[#282b21] sm:text-xl">
                              {role.title}
                            </h3>
                            <p className="mt-1 text-xs text-[#5c5f58]">
                              {role.meta} ·{" "}
                              {isOpen ? "Hide details" : "View opportunity"}
                            </p>
                          </div>
                          <span
                            className={`transition-transform duration-300 ${
                              isOpen ? "rotate-90" : ""
                            }`}
                          >
                            <ArrowSquare variant="blue" />
                          </span>
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.24 }}
                              className="overflow-hidden"
                            >
                              <div className="mt-5 border-t border-[#282b21]/10 pt-4">
                                <p className="text-sm leading-relaxed text-[#4f5542]">
                                  {role.summary}
                                </p>
                                <button
                                  type="button"
                                  onClick={() =>
                                    openDemoModal(`Apply: ${role.title}`)
                                  }
                                  className="aaralia-btn mt-4 inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#282b21] px-5 py-2.5 text-xs font-medium text-white"
                                >
                                  <span>Introduce yourself</span>
                                  <ArrowSquare variant="glass" />
                                </button>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

            <div className="mt-6 text-xs text-[#5c5f58]">
              Don&apos;t see your fit?{" "}
              <button
                type="button"
                onClick={() => openDemoModal("Say hello to the Aaralia team")}
                className="inline-flex cursor-pointer items-center gap-1.5 font-medium text-[#282b21] underline decoration-[#b8bbb0] underline-offset-4 hover:decoration-[#282b21]"
              >
                <span>We&apos;d still love to meet you</span>
                <ArrowSquare variant="blue" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        headingLine1="Good people."
        headingLine2="Room for one more."
        subtitle="Don't see your role yet? The best teams make room for exceptional people."
        buttonLabel="Say hello"
        modalTitle="Introduce yourself to Aaralia"
      />
    </PageAnimator>
  );
}
