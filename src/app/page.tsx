"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Users,
  TrendingUp,
  FileSpreadsheet,
  BookOpen,
  Settings2,
  Play,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import { ArrowSquare, Eyebrow } from "@/components/BrandLogo";
import { CtaBanner } from "@/components/CtaBanner";
import {
  StreamText,
  TextScramble,
  TypewriterPhrase,
} from "@/components/EditorialAnimations";
import {
  HeroParallaxShowcase,
  MagneticWrap,
  SpotlightCard,
} from "@/components/MotionPrimitives";
import { PageAnimator } from "@/components/PageAnimator";
import { PlatformShowcaseCards } from "@/components/PlatformShowcaseCards";
import { useUiModal } from "@/components/SmoothScrollProvider";

const PLATFORM_PILLARS = [
  { label: "People", icon: Users, hint: "One shared record" },
  { label: "Revenue", icon: TrendingUp, hint: "Live deal momentum" },
  { label: "Finance", icon: FileSpreadsheet, hint: "Calm payday close" },
  { label: "Learning", icon: BookOpen, hint: "Guided skill maps" },
  { label: "Operations", icon: Settings2, hint: "Smart workflows" },
];

const HAPPINESS_BARS = [
  { day: "Mon", val: 38, score: "76%" },
  { day: "Tue", val: 52, score: "81%" },
  { day: "Wed", val: 46, score: "79%" },
  { day: "Thu", val: 68, score: "86%" },
  { day: "Fri", val: 60, score: "84%" },
  { day: "Sat", val: 82, score: "91%" },
  { day: "Sun", val: 95, score: "94%" },
];

const AI_SCENARIOS = [
  {
    id: "focus",
    chip: "Weekly focus",
    prompt: "Where should our people team focus this week?",
    intro:
      "A little clarity for your Monday. Here are three things worth your attention:",
    actions: [
      {
        num: "01",
        title: "Complete 4 pending onboarding plans",
        detail:
          "4 new hires start Monday. Welcome docs are signed; IT workspace provisioning is 1 click away.",
        actionLabel: "Provision 4 workspaces",
      },
      {
        num: "02",
        title: "Check in with your Customer Success team",
        detail:
          "Support ticket volume rose 18% this week. Schedule a 15-minute pulse sync before Friday.",
        actionLabel: "Draft 15-min pulse invite",
      },
      {
        num: "03",
        title: "Close critical skill gaps in AI readiness",
        detail:
          "12 teammates have unfinished workflow modules. Assign the 20-minute guided track.",
        actionLabel: "Assign 20-min track",
      },
    ],
  },
  {
    id: "growth",
    chip: "Growth check-ins",
    prompt: "Who is ready for a growth check-in before Friday?",
    intro:
      "Based on recent milestones and manager notes, these conversations will have the highest impact:",
    actions: [
      {
        num: "01",
        title: "3 engineers hit their 90-day milestone",
        detail:
          "Maya, Omar, and Priya completed onboarding goals ahead of schedule. Share Q2 career tracks.",
        actionLabel: "Prepare milestone notes",
      },
      {
        num: "02",
        title: "Product Design team completed sprint goals",
        detail:
          "Design velocity climbed 22% this month. Recognize contributors in Friday's all-hands.",
        actionLabel: "Queue team shoutout",
      },
      {
        num: "03",
        title: "2 managers requested feedback templates",
        detail:
          "Send structured 1:1 check-in prompts tailored to each direct report's current OKRs.",
        actionLabel: "Send 1:1 templates",
      },
    ],
  },
  {
    id: "payroll",
    chip: "Payroll readiness",
    prompt: "Any payroll updates to review before payday?",
    intro:
      "Everything is nearly set for Friday's run. Review these three synced updates:",
    actions: [
      {
        num: "01",
        title: "2 overtime logs approved by Engineering",
        detail:
          "Synced automatically from attendance records and reflected in this cycle's draft totals.",
        actionLabel: "Verify synced hours",
      },
      {
        num: "02",
        title: "1 new hire bank verification completed",
        detail:
          "Tax residency and direct deposit details verified—ready for first paycheck disbursement.",
        actionLabel: "Confirm payout status",
      },
      {
        num: "03",
        title: "Zero compliance exceptions detected",
        detail:
          "All statutory deductions and leave balances match approved policies across 48 teammates.",
        actionLabel: "Preview payroll summary",
      },
    ],
  },
];

const CONNECTED_MODULES = [
  {
    id: "people",
    num: "01",
    label: "People",
    subtitle: "One record for every employee",
    panelTitle: "One living employee record.",
    panelDesc:
      "Keep profiles, documents, reporting lines, and onboarding checklists always up to date.",
    image: "/images/dashboard-employee.png",
    imageAlt: "Aaralia employee detail record screen",
    imageWidth: 573,
    imageHeight: 424,
    panelBg: "bg-[#f0dfd4]",
    innerBg: "bg-[#f5e9e0]",
    maxImgWidth: "max-w-[560px]",
  },
  {
    id: "performance",
    num: "02",
    label: "Performance",
    subtitle: "Progress you can see",
    panelTitle: "Clarity on goals & growth.",
    panelDesc:
      "Connect attendance, team momentum, and regular check-ins without chasing spreadsheets.",
    image: "/images/dashboard-admin.png",
    imageAlt: "Aaralia admin performance overview dashboard",
    imageWidth: 939,
    imageHeight: 507,
    panelBg: "bg-[#e5eacb]",
    innerBg: "bg-white",
    maxImgWidth: "max-w-full",
  },
  {
    id: "payroll",
    num: "03",
    label: "Payroll",
    subtitle: "Paydays without the scramble",
    panelTitle: "A little less payroll panic.",
    panelDesc:
      "Bring attendance, benefits, and payroll into one reliable workflow.",
    image: "/images/dashboard-attendance.png",
    imageAlt: "Aaralia employee attendance and payroll records",
    imageWidth: 339,
    imageHeight: 348,
    panelBg: "bg-[#e4e8ee]",
    innerBg: "bg-[#e7ebf0]",
    maxImgWidth: "max-w-[350px]",
  },
];

export default function HomePage() {
  const { openDemoModal, openVideoModal } = useUiModal();
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [isThinking, setIsThinking] = useState(false);
  const [selectedAiIdx, setSelectedAiIdx] = useState<number | null>(0);
  const [completedActions, setCompletedActions] = useState<
    Record<string, boolean>
  >({});
  const [activeModule, setActiveModule] = useState("payroll");
  const [autoCyclePaused, setAutoCyclePaused] = useState(false);

  const currentScenario = AI_SCENARIOS[scenarioIdx] ?? AI_SCENARIOS[0];

  const currentModule =
    CONNECTED_MODULES.find((m) => m.id === activeModule) ??
    CONNECTED_MODULES[2];

  const handleSelectScenario = (idx: number) => {
    if (idx === scenarioIdx) return;
    setIsThinking(true);
    setScenarioIdx(idx);
    setSelectedAiIdx(0);
    window.setTimeout(() => {
      setIsThinking(false);
    }, 320);
  };

  useEffect(() => {
    if (autoCyclePaused) return;
    const timer = window.setInterval(() => {
      setActiveModule((prev) => {
        const idx = CONNECTED_MODULES.findIndex((m) => m.id === prev);
        const next = CONNECTED_MODULES[(idx + 1) % CONNECTED_MODULES.length];
        return next.id;
      });
    }, 6000);
    return () => window.clearInterval(timer);
  }, [autoCyclePaused]);

  const activeBar =
    hoveredBar !== null ? HAPPINESS_BARS[hoveredBar] : HAPPINESS_BARS[6];

  return (
    <PageAnimator>
      {/* HERO */}
      <section className="relative overflow-hidden px-4 pt-10 pb-16 sm:px-6 lg:px-10 lg:pt-16 lg:pb-24">
        <div className="mx-auto grid max-w-[1320px] items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <div data-gsap="hero-stagger" className="lg:col-span-6">
            <Eyebrow>
              <TextScramble text="AI-FIRST. HUMAN ALWAYS." />
            </Eyebrow>
            <h1 className="display-hero mt-5 text-[46px] font-bold text-[#282b21] sm:text-[62px] lg:text-[74px]">
              Great work.
              <br />
              Happy people.
              <br />
              <span className="text-[#e74b27]">
                <TypewriterPhrase
                  words={["Better together.", "Built for people.", "Less busywork."]}
                />
              </span>
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-[#5c5f58]">
              One intelligent home for your people, processes, and
              possibilities. Less busywork. More of the work that matters.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <MagneticWrap strength={0.18}>
                <Link
                  href="/product"
                  className="aaralia-btn inline-flex items-center gap-3 rounded-full bg-[#272820] px-6 py-3.5 text-sm font-medium text-white hover:bg-[#1c1f17]"
                >
                  <span>Meet your new workspace</span>
                  <ArrowSquare variant="blue" />
                </Link>
              </MagneticWrap>

              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() =>
                  openVideoModal(
                    "See how Aaralia works",
                    "/videos/how-it-works.mp4"
                  )
                }
                className="group inline-flex cursor-pointer items-center gap-3 text-sm font-medium text-[#282b21] transition hover:opacity-90"
              >
                <span className="relative flex h-9 w-9 items-center justify-center rounded-full border border-[#dedfd4] bg-[#f9f9f3] transition group-hover:border-[#282b21]/30 group-hover:bg-[#eaece1]">
                  <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#6786a8] text-white transition-transform duration-300 group-hover:scale-110">
                    <Play className="h-2.5 w-2.5 fill-current translate-x-[0.5px]" />
                  </span>
                </span>
                <span>See how it works</span>
              </motion.button>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-6 text-xs font-medium text-[#5c5f58]">
              <span className="inline-flex items-center gap-2">
                <Check className="h-3.5 w-3.5 text-[#5c6f46]" />
                Built around people
              </span>
              <span className="inline-flex items-center gap-2">
                <Check className="h-3.5 w-3.5 text-[#5c6f46]" />
                Ready for what&apos;s next
              </span>
            </div>
          </div>

          {/* Right Hero Interactive 3D Tilted Showcase */}
          <div className="relative lg:col-span-6">
            <HeroParallaxShowcase>
              {({
                frameRotateX,
                frameRotateY,
                floatOffsetX,
                floatOffsetY,
                backdropX,
                backdropY,
              }) => (
                <>
                  {/* Soft peach radial backdrop */}
                  <motion.div
                    style={{ x: backdropX, y: backdropY }}
                    className="ambient-orb pointer-events-none absolute -top-10 right-2 h-[320px] w-[320px] rounded-full bg-[#f6d7b9] opacity-85 sm:h-[420px] sm:w-[420px]"
                    aria-hidden="true"
                  />

                  {/* Tilted Browser Mockup */}
                  <div className="relative z-10 mx-auto max-w-[580px] pt-8 pb-6 sm:px-4">
                    <motion.div
                      style={{
                        rotateX: frameRotateX,
                        rotateY: frameRotateY,
                        transformStyle: "preserve-3d",
                      }}
                      className="hero-dashboard-frame overflow-hidden rounded-2xl border border-[#282b21]/15 bg-white lg:-rotate-[4deg] transition-transform duration-500 hover:rotate-0"
                    >
                      <div className="flex items-center justify-between bg-[#272820] px-4 py-2.5 text-[11px] text-[#e4e6db]">
                        <div className="flex items-center gap-1.5">
                          <span className="h-2 w-2 rounded-full bg-[#e74b27]" />
                          <span className="h-2 w-2 rounded-full bg-[#dfefb1]" />
                          <span className="h-2 w-2 rounded-full bg-[#8e9285]" />
                        </div>
                        <span className="font-medium tracking-tight">
                          Your everyday, simplified.
                        </span>
                      </div>
                      <Image
                        src="/images/dashboard-admin.png"
                        alt="Aaralia unified admin workspace dashboard"
                        width={939}
                        height={507}
                        priority
                        className="h-auto w-full object-cover"
                      />
                    </motion.div>

                    {/* Floating Top-Left Pill */}
                    <motion.div
                      data-gsap="hero-float"
                      style={{ x: floatOffsetX, y: floatOffsetY }}
                      whileHover={{ scale: 1.03 }}
                      transition={{ type: "spring", stiffness: 320, damping: 24 }}
                      className="relative z-20 mt-4 inline-flex items-center gap-3 rounded-2xl border border-[#dedfd4] bg-white/95 px-4 py-3 shadow-lg backdrop-blur-sm sm:absolute sm:left-0 sm:top-0 sm:mt-0"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#e5ebd5] text-[#262922]">
                        <motion.svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          aria-hidden="true"
                          animate={{ rotate: [0, 8, -8, 0] }}
                          transition={{
                            duration: 6,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                        >
                          <path
                            d="M12 2.5C12.8 8.2 15.8 11.2 21.5 12C15.8 12.8 12.8 15.8 12 21.5C11.2 15.8 8.2 12.8 2.5 12C8.2 11.2 11.2 8.2 12 2.5Z"
                            transform="rotate(-12 12 12)"
                            fill="currentColor"
                          />
                        </motion.svg>
                      </span>
                      <div className="text-xs leading-snug">
                        <p className="text-[#5c5f58]">A little less admin.</p>
                        <p className="font-semibold text-[#282b21]">
                          A lot more potential.
                        </p>
                      </div>
                    </motion.div>

                    {/* Floating Bottom-Right Interactive Happiness Card */}
                    <motion.div
                      data-gsap="hero-float"
                      style={{ x: floatOffsetX, y: floatOffsetY }}
                      whileHover={{ scale: 1.02 }}
                      transition={{ type: "spring", stiffness: 320, damping: 24 }}
                      className="relative z-20 mt-3 ml-auto max-w-[235px] rounded-2xl border border-[#dedfd4] bg-white/95 p-4 shadow-xl backdrop-blur-sm sm:absolute sm:-bottom-2 sm:right-0 sm:mt-0"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-[11px] font-medium text-[#5c5f58]">
                            Team happiness
                            {hoveredBar !== null ? ` · ${activeBar.day}` : ""}
                          </p>
                          <div className="mt-1 flex items-baseline gap-2">
                            {hoveredBar !== null ? (
                              <span className="text-2xl font-bold tracking-tight text-[#282b21] tabular-nums">
                                {activeBar.score}
                              </span>
                            ) : (
                              <span
                                data-gsap="count-up"
                                data-target="94"
                                data-suffix="%"
                                className="text-2xl font-bold tracking-tight text-[#282b21] tabular-nums"
                              >
                                94%
                              </span>
                            )}
                            <span className="rounded-full bg-[#e5eacb] px-2 py-0.5 text-[10px] font-semibold text-[#3c4d28]">
                              ↑ 8.2%
                            </span>
                          </div>
                        </div>
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#e1e6ed] text-[#3d5673]">
                          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} />
                        </span>
                      </div>
                      <div
                        className="mt-3 flex h-9 items-end gap-1.5"
                        onMouseLeave={() => setHoveredBar(null)}
                      >
                        {HAPPINESS_BARS.map((bar, i) => {
                          const isHighlighted =
                            hoveredBar === i || (hoveredBar === null && i === 6);
                          return (
                            <motion.button
                              key={bar.day}
                              type="button"
                              aria-label={`${bar.day} happiness ${bar.score}`}
                              onMouseEnter={() => setHoveredBar(i)}
                              onFocus={() => setHoveredBar(i)}
                              onBlur={() => setHoveredBar(null)}
                              initial={{ scaleY: 0 }}
                              animate={{ scaleY: 1 }}
                              transition={{
                                duration: 0.5,
                                delay: 0.3 + i * 0.06,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                              whileHover={{ scaleY: 1.08 }}
                              style={{
                                height: `${bar.val}%`,
                                transformOrigin: "bottom",
                              }}
                              className={`w-full cursor-pointer rounded-t-sm transition-colors duration-200 ${
                                isHighlighted
                                  ? "bg-[#e74b27]"
                                  : "bg-[#dce6d5] hover:bg-[#c5d6ba]"
                              }`}
                            />
                          );
                        })}
                      </div>
                    </motion.div>
                  </div>
                </>
              )}
            </HeroParallaxShowcase>
          </div>
        </div>
      </section>

      {/* PLATFORM PILLAR STRIP */}
      <section className="border-y border-[#e3e4d9] bg-[#f7f7ef] px-4 py-6 sm:px-6 lg:px-10">
        <div className="mx-auto flex max-w-[1320px] flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="text-sm">
            <p className="text-[#5c5f58]">One platform. Every team.</p>
            <p className="font-semibold text-[#282b21]">
              A whole lot of possibility.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            {PLATFORM_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.label}
                  className="group/pill relative"
                  whileHover={{ y: -3, scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: "spring", stiffness: 380, damping: 22 }}
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-8 left-1/2 z-20 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-full bg-[#282b21] px-2.5 py-1 text-[10px] font-medium text-[#dfefb1] opacity-0 shadow-md transition-all duration-200 group-hover/pill:translate-y-0 group-hover/pill:opacity-100"
                  >
                    {pillar.hint}
                  </span>
                  <Link
                    href="/product"
                    className="inline-flex items-center gap-2 rounded-full border border-[#dedfd4] bg-[#f9f9f3] px-3.5 py-2 text-xs font-medium text-[#282b21] transition hover:border-[#282b21]/40 hover:bg-white hover:shadow-xs"
                  >
                    <Icon className="h-3.5 w-3.5 text-[#5c5f58] transition-transform duration-300 group-hover/pill:rotate-12 group-hover/pill:scale-110 group-hover/pill:text-[#e74b27]" />
                    <span>{pillar.label}</span>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4-CARD PLATFORM GRID */}
      <section className="bg-[#eaece1] px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-[1320px]">
          <div
            data-gsap="fade-up"
            className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
          >
            <div>
              <Eyebrow>ONE PLATFORM. EVERY POSSIBILITY.</Eyebrow>
              <h2 className="display-section mt-4 text-3xl font-semibold text-[#282b21] sm:text-5xl">
                Less switching.
                <br />
                More moving forward.
              </h2>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-[#5c5f58]">
              Everything your team needs, connected in one place. Because your
              best work doesn&apos;t happen in silos.
            </p>
          </div>

          <PlatformShowcaseCards />
        </div>
      </section>

      {/* DARK AI BAND */}
      <section className="bg-[#292d26] px-4 py-16 text-[#f7f6e9] sm:px-6 lg:px-10 lg:py-24">
        <div className="mx-auto grid max-w-[1320px] items-center gap-12 lg:grid-cols-12">
          <div data-gsap="fade-up" className="lg:col-span-5">
            <Eyebrow dark>
              <TextScramble text="MEET YOUR UNFAIR ADVANTAGE" />
            </Eyebrow>
            <h2 className="display-section mt-4 text-4xl font-semibold sm:text-5xl">
              Intelligence that works{" "}
              <span className="text-[#dfefb1]">with you.</span>
              <br />
              Not instead of you.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#b8bbb0]">
              Not AI for automation&apos;s sake. Aaralia finds the signal in
              your people data and turns it into the next useful action. Always
              human by design.
            </p>
            <button
              type="button"
              onClick={() => openDemoModal("Meet Aaralia AI")}
              className="group mt-8 inline-flex cursor-pointer items-center gap-4 border-b border-[#5b6054] pb-2 text-sm font-medium text-[#f7f6e9] transition hover:border-[#dfefb1]"
            >
              <span>Meet Aaralia AI</span>
              <ArrowSquare variant="blue" />
            </button>
          </div>

          {/* Interactive Ask Aaralia Card */}
          <div data-gsap="fade-up" className="lg:col-span-7">
            <SpotlightCard
              spotlightColor="rgba(223, 239, 177, 0.08)"
              className="rounded-3xl border border-[#42463e] bg-[#30352c] p-5 sm:p-7 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <motion.span
                    animate={isThinking ? { rotate: 180, scale: 1.08 } : { rotate: 0, scale: 1 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e74b27] text-[#282b21]"
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M12 2.5C12.8 8.2 15.8 11.2 21.5 12C15.8 12.8 12.8 15.8 12 21.5C11.2 15.8 8.2 12.8 2.5 12C8.2 11.2 11.2 8.2 12 2.5Z"
                        fill="currentColor"
                      />
                    </svg>
                  </motion.span>
                  <div>
                    <p className="text-sm font-semibold text-[#f7f6e9]">
                      Ask Aaralia
                    </p>
                    <p className="text-xs text-[#a5a89d]">
                      Your context. A clearer next step.
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#42463e] bg-[#292d26] px-2.5 py-1 text-[10px] font-medium text-[#dfefb1]">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#dfefb1] opacity-60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#dfefb1]" />
                  </span>
                  Live context
                </span>
              </div>

              {/* Prompt Switcher Chips */}
              <div className="mt-4 flex flex-wrap gap-2">
                {AI_SCENARIOS.map((sc, i) => {
                  const active = i === scenarioIdx;
                  return (
                    <button
                      key={sc.id}
                      type="button"
                      onClick={() => handleSelectScenario(i)}
                      className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-medium transition ${
                        active
                          ? "bg-[#dfefb1] text-[#282b21]"
                          : "border border-[#4a5142] bg-[#292d26] text-[#c4c7bc] hover:border-[#dfefb1]/40 hover:text-white"
                      }`}
                    >
                      {sc.chip}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentScenario.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                >
                  <div className="mt-4 flex items-center justify-between gap-3 rounded-xl bg-[#41473b] px-4 py-3 text-sm text-[#e8eae0]">
                    <StreamText
                      key={currentScenario.id}
                      text={currentScenario.prompt}
                      speedMs={20}
                      caretColor="#dfefb1"
                    />
                    {isThinking && (
                      <Sparkles className="h-4 w-4 shrink-0 animate-spin text-[#dfefb1]" />
                    )}
                  </div>

                  <p className="mt-5 text-xs text-[#a5a89d]">
                    {currentScenario.intro}
                  </p>

                  <div className="mt-3 divide-y divide-[#42463e]">
                    {currentScenario.actions.map((item, idx) => {
                      const selected = selectedAiIdx === idx;
                      const actionKey = `${currentScenario.id}-${item.num}`;
                      const isDone = Boolean(completedActions[actionKey]);

                      return (
                        <div key={item.num} className="py-1">
                          <button
                            type="button"
                            onClick={() =>
                              setSelectedAiIdx(selected ? null : idx)
                            }
                            className={`group flex w-full cursor-pointer flex-col py-2.5 text-left transition ${
                              selected
                                ? "opacity-100"
                                : "opacity-80 hover:opacity-100"
                            }`}
                          >
                            <div className="flex w-full items-center justify-between gap-3">
                              <span className="flex items-center gap-3 text-sm font-medium text-[#f7f6e9]">
                                <span className="text-xs font-semibold text-[#dfefb1]">
                                  {item.num}
                                </span>
                                <span>{item.title}</span>
                              </span>
                              <span
                                className={`transition-transform duration-300 ${
                                  selected ? "rotate-90" : ""
                                }`}
                              >
                                <ArrowSquare variant="blue" />
                              </span>
                            </div>
                          </button>

                          <AnimatePresence initial={false}>
                            {selected && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.22 }}
                                className="overflow-hidden"
                              >
                                <div className="pb-3 pl-7">
                                  <p className="text-xs leading-relaxed text-[#b8bbb0]">
                                    {item.detail}
                                  </p>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setCompletedActions((prev) => ({
                                        ...prev,
                                        [actionKey]: !prev[actionKey],
                                      }))
                                    }
                                    className={`mt-2.5 inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium transition ${
                                      isDone
                                        ? "bg-[#dfefb1] text-[#282b21]"
                                        : "border border-[#555b4e] bg-[#292d26] text-[#dfefb1] hover:border-[#dfefb1]"
                                    }`}
                                  >
                                    {isDone ? (
                                      <>
                                        <Check className="h-3 w-3" />
                                        <span>Queued for team</span>
                                      </>
                                    ) : (
                                      <span>{item.actionLabel} →</span>
                                    )}
                                  </button>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              </AnimatePresence>

              <button
                type="button"
                onClick={() => openDemoModal("Turn insight into action")}
                className="group mt-4 flex w-full cursor-pointer items-center justify-between rounded-xl border border-[#4a5142] bg-[#292d26] px-4 py-3 text-left text-xs font-medium text-[#d4d7cb] transition hover:border-[#dfefb1]/50 hover:text-white"
              >
                <span>Let&apos;s turn insight into action</span>
                <ArrowSquare variant="blue" />
              </button>
            </SpotlightCard>
          </div>
        </div>
      </section>

      {/* THOUGHTFULLY CONNECTED INTERACTIVE SWITCHER */}
      <section
        id="switcher"
        className="scroll-mt-28 bg-[#f7f7ef] px-4 py-16 sm:px-6 lg:px-10 lg:py-24"
      >
        <div className="mx-auto max-w-[1320px]">
          <div
            data-gsap="fade-up"
            className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
          >
            <div>
              <Eyebrow>
                <TextScramble text="THOUGHTFULLY CONNECTED" />
              </Eyebrow>
              <h2 className="display-section mt-4 text-3xl font-semibold text-[#282b21] sm:text-5xl">
                One experience.
                <br />
                Every employee moment.
              </h2>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-[#5c5f58]">
              From the first hello to the next big milestone. A little more
              clarity at every step.
            </p>
          </div>

          <div
            onMouseEnter={() => setAutoCyclePaused(true)}
            onMouseLeave={() => setAutoCyclePaused(false)}
            className="mt-12 grid items-start gap-8 lg:grid-cols-12"
          >
            {/* Left Vertical Switcher */}
            <div className="flex flex-col gap-3 lg:col-span-4">
              {CONNECTED_MODULES.map((mod) => {
                const active = mod.id === activeModule;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => {
                      setAutoCyclePaused(true);
                      setActiveModule(mod.id);
                    }}
                    className={`relative w-full cursor-pointer overflow-hidden rounded-2xl border p-5 text-left transition-colors duration-300 ${
                      active
                        ? "border-[#282b21] text-white shadow-md"
                        : "border-[#dedfd4] bg-[#f9f9f3] text-[#282b21] hover:border-[#282b21]/40"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="homeConnectedActiveBg"
                        className="absolute inset-0 bg-[#282b21]"
                        transition={{
                          type: "spring",
                          stiffness: 340,
                          damping: 32,
                        }}
                      />
                    )}
                    <div className="relative z-10 flex items-start gap-3">
                      <span
                        className={`mt-0.5 text-xs font-semibold ${
                          active ? "text-[#dfefb1]" : "text-[#8b8e83]"
                        }`}
                      >
                        {mod.num}
                      </span>
                      <div>
                        <p className="text-base font-semibold">{mod.label}</p>
                        <p
                          className={`mt-1 text-xs ${
                            active ? "text-[#c4c7bc]" : "text-[#5c5f58]"
                          }`}
                        >
                          {mod.subtitle}
                        </p>
                      </div>
                    </div>

                    {active && !autoCyclePaused && (
                      <motion.span
                        key={`${mod.id}-progress`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 6, ease: "linear" }}
                        className="absolute bottom-0 left-0 right-0 z-10 h-[2.5px] origin-left bg-[#dfefb1]/80"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Right Preview Panel */}
            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentModule.id}
                  initial={{ opacity: 0, y: 12, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.985 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className={`overflow-hidden rounded-3xl border border-[#dedfd4] ${currentModule.panelBg} px-6 pt-7 pb-7 sm:px-10 sm:pt-9 sm:pb-9`}
                >
                  <h3 className="text-xl font-semibold text-[#282b21] sm:text-2xl">
                    {currentModule.panelTitle}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#4e5248]">
                    {currentModule.panelDesc}
                  </p>
                  <motion.div
                    initial={{ clipPath: "inset(0% 100% 0% 0% round 16px)" }}
                    animate={{ clipPath: "inset(0% 0% 0% 0% round 16px)" }}
                    transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                    whileHover={{ y: -3 }}
                    className={`mt-7 overflow-hidden rounded-2xl border border-[#282b21]/8 ${currentModule.innerBg} shadow-[0_12px_36px_-6px_rgba(28,35,45,0.16)]`}
                  >
                    <Image
                      src={currentModule.image}
                      alt={currentModule.imageAlt}
                      width={currentModule.imageWidth}
                      height={currentModule.imageHeight}
                      className={`mx-auto h-auto w-full ${currentModule.maxImgWidth} block`}
                    />
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </PageAnimator>
  );
}
