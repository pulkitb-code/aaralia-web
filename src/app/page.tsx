"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Sparkles,
  Users,
  TrendingUp,
  FileSpreadsheet,
  BookOpen,
  Settings2,
  Play,
  ArrowUpRight,
} from "lucide-react";
import { ArrowSquare, Eyebrow } from "@/components/BrandLogo";
import { CtaBanner } from "@/components/CtaBanner";
import { PageAnimator } from "@/components/PageAnimator";
import { useUiModal } from "@/components/SmoothScrollProvider";

const PLATFORM_PILLARS = [
  { label: "People", icon: Users, href: "/product?tab=people#product-tabs" },
  {
    label: "Revenue",
    icon: TrendingUp,
    href: "/product?tab=performance#product-tabs",
  },
  {
    label: "Finance",
    icon: FileSpreadsheet,
    href: "/product?tab=payroll#product-tabs",
  },
  {
    label: "Learning",
    icon: BookOpen,
    href: "/product?tab=performance#product-tabs",
  },
  {
    label: "Operations",
    icon: Settings2,
    href: "/product?tab=people#product-tabs",
  },
];

const FEATURE_CARDS = [
  {
    num: "01",
    tag: "PEOPLE",
    title: "Every employee moment, connected.",
    desc: "Recruit, onboard, engage, and develop your people with one intelligent source of truth.",
    cta: "Explore People",
    href: "/product?tab=people#product-tabs",
    iconBg: "bg-[#e8eddf]",
    iconColor: "text-[#3d4431]",
    icon: Users,
  },
  {
    num: "02",
    tag: "CRM",
    title: "Relationships that move business forward.",
    desc: "Unify customer context, opportunities, and follow-ups so teams always know the next best action.",
    cta: "Explore CRM",
    href: "/product?tab=performance#product-tabs",
    iconBg: "bg-[#e2ebfb]",
    iconColor: "text-[#37517a]",
    icon: TrendingUp,
  },
  {
    num: "03",
    tag: "PAYROLL",
    title: "Accurate, compliant, and remarkably simple.",
    desc: "Turn complex payroll operations into a dependable workflow your people can trust.",
    cta: "Explore Payroll",
    href: "/product?tab=payroll#product-tabs",
    iconBg: "bg-[#ffedce]",
    iconColor: "text-[#7a5a24]",
    icon: FileSpreadsheet,
  },
  {
    num: "04",
    tag: "LEARNING",
    title: "Build the skills your future needs.",
    desc: "Identify gaps, personalize learning journeys, and make growth part of everyday work.",
    cta: "Explore Learning",
    href: "/product?tab=performance#product-tabs",
    iconBg: "bg-[#e4e7f5]",
    iconColor: "text-[#404875]",
    icon: BookOpen,
  },
];

const AI_ACTIONS = [
  {
    num: "01",
    title: "Complete 4 pending onboarding plans",
    detail:
      "4 new hires start Monday. Welcome docs are signed; IT workspace provisioning is 1 click away.",
  },
  {
    num: "02",
    title: "Check in with your Customer Success team",
    detail:
      "Support ticket volume rose 18% this week. Schedule a 15-minute pulse sync before Friday.",
  },
  {
    num: "03",
    title: "Close critical skill gaps in AI readiness",
    detail:
      "12 teammates have unfinished workflow modules. Assign the 20-minute guided track.",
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
  const { openDemoModal } = useUiModal();
  const [selectedAiIdx, setSelectedAiIdx] = useState(0);
  const [activeModule, setActiveModule] = useState("payroll");

  const currentModule =
    CONNECTED_MODULES.find((m) => m.id === activeModule) ??
    CONNECTED_MODULES[2];

  return (
    <PageAnimator>
      {/* HERO */}
      <section className="relative overflow-hidden px-4 pt-10 pb-16 sm:px-6 lg:px-10 lg:pt-16 lg:pb-24">
        <div className="mx-auto grid max-w-[1320px] items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <div data-gsap="hero-stagger" className="lg:col-span-6">
            <Eyebrow>AI-FIRST. HUMAN ALWAYS.</Eyebrow>
            <h1 className="display-hero mt-5 text-[46px] font-bold text-[#282b21] sm:text-[62px] lg:text-[74px]">
              Great work.
              <br />
              Happy people.
              <br />
              <span className="text-[#e74b27]">Better together.</span>
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-[#5c5f58]">
              One intelligent home for your people, processes, and
              possibilities. Less busywork. More of the work that matters.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/product"
                className="aaralia-btn inline-flex items-center gap-3 rounded-full bg-[#e74b27] px-6 py-3.5 text-sm font-medium text-white hover:bg-[#d13e1c]"
              >
                <span>Meet your new workspace</span>
                <ArrowSquare variant="glass" />
              </Link>

              <a
                href="#switcher"
                className="aaralia-btn inline-flex items-center gap-2.5 rounded-full border border-[#d6d7cc] bg-[#f9f9f3] px-5 py-3.5 text-sm font-medium text-[#282b21] hover:bg-[#eaece1]"
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#dce3ec] text-[#4c6178]">
                  <Play className="h-2.5 w-2.5 fill-current translate-x-[0.5px]" />
                </span>
                <span>See how it works</span>
              </a>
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

          {/* Right Hero Tilted Showcase */}
          <div className="relative lg:col-span-6">
            {/* Soft peach radial backdrop */}
            <div
              data-gsap="orbit-pulse"
              className="pointer-events-none absolute -top-10 right-2 h-[320px] w-[320px] rounded-full bg-[#f6d7b9] opacity-85 sm:h-[420px] sm:w-[420px]"
              aria-hidden="true"
            />

            {/* Tilted Browser Mockup */}
            <div
              data-gsap="hero-showcase"
              className="relative z-10 mx-auto max-w-[580px] pt-8 pb-6 sm:px-4"
            >
              <div
                data-gsap="tilt-3d"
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
              </div>

              {/* Floating Top-Left Pill */}
              <div
                data-gsap="hero-float"
                className="relative z-20 mt-4 inline-flex items-center gap-3 rounded-2xl border border-[#dedfd4] bg-white/95 px-4 py-3 shadow-lg backdrop-blur-sm sm:absolute sm:left-0 sm:top-0 sm:mt-0"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#e5ebd5] text-[#262922]">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M12 2.5C12.8 8.2 15.8 11.2 21.5 12C15.8 12.8 12.8 15.8 12 21.5C11.2 15.8 8.2 12.8 2.5 12C8.2 11.2 11.2 8.2 12 2.5Z"
                      transform="rotate(-12 12 12)"
                      fill="currentColor"
                    />
                  </svg>
                </span>
                <div className="text-xs leading-snug">
                  <p className="text-[#5c5f58]">A little less admin.</p>
                  <p className="font-semibold text-[#282b21]">
                    A lot more potential.
                  </p>
                </div>
              </div>

              {/* Floating Bottom-Right Happiness Card */}
              <div
                data-gsap="hero-float"
                className="relative z-20 mt-3 ml-auto max-w-[230px] rounded-2xl border border-[#dedfd4] bg-white/95 p-4 shadow-xl backdrop-blur-sm sm:absolute sm:-bottom-2 sm:right-0 sm:mt-0"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-medium text-[#5c5f58]">
                      Team happiness
                    </p>
                    <div className="mt-1 flex items-baseline gap-2">
                      <span
                        data-gsap="count-up"
                        data-target="94"
                        data-suffix="%"
                        className="text-2xl font-bold tracking-tight text-[#282b21]"
                      >
                        94%
                      </span>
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
                  data-gsap="bar-grow"
                  className="mt-3 flex items-end gap-1.5 h-8"
                >
                  {[38, 52, 46, 68, 60, 82, 95].map((h, i) => (
                    <span
                      key={i}
                      className={`w-full rounded-t-sm ${
                        i === 6 ? "bg-[#e74b27]" : "bg-[#dce6d5]"
                      }`}
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
              </div>
            </div>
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
          <div
            data-gsap="stagger-grid"
            className="flex flex-wrap items-center gap-2.5"
          >
            {PLATFORM_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <Link
                  key={pillar.label}
                  href={pillar.href}
                  data-gsap-item
                  className="aaralia-btn inline-flex items-center gap-2 rounded-full border border-[#dedfd4] bg-[#f9f9f3] px-3.5 py-2 text-xs font-medium text-[#282b21] hover:border-[#282b21]/40 hover:bg-white"
                >
                  <Icon className="h-3.5 w-3.5 text-[#5c5f58]" />
                  <span>{pillar.label}</span>
                </Link>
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

          <div
            data-gsap="stagger-grid"
            className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {FEATURE_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.num}
                  href={card.href}
                  data-gsap-item
                  className="aaralia-card group flex flex-col justify-between rounded-3xl border border-[#dedfd4] bg-[#f9f9f3] p-6"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className={`flex h-10 w-10 items-center justify-center rounded-xl ${card.iconBg} ${card.iconColor}`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="text-xs font-medium text-[#8b8e83]">
                        {card.num}
                      </span>
                    </div>
                    <p className="mt-6 text-[10px] font-semibold tracking-[0.14em] text-[#7a7d75]">
                      {card.tag}
                    </p>
                    <h3 className="mt-2 text-lg font-semibold leading-snug text-[#282b21]">
                      {card.title}
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#5c5f58]">
                      {card.desc}
                    </p>
                  </div>

                  <div className="mt-7 flex items-center justify-between border-t border-[#e7e8dc] pt-4 text-xs font-semibold text-[#282b21]">
                    <span>{card.cta}</span>
                    <ArrowSquare variant="blue" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* DARK AI BAND */}
      <section className="bg-[#292d26] px-4 py-16 text-[#f7f6e9] sm:px-6 lg:px-10 lg:py-24">
        <div className="mx-auto grid max-w-[1320px] items-center gap-12 lg:grid-cols-12">
          <div data-gsap="fade-up" className="lg:col-span-5">
            <Eyebrow dark>MEET YOUR UNFAIR ADVANTAGE</Eyebrow>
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
              className="group mt-8 inline-flex items-center gap-4 border-b border-[#5b6054] pb-2 text-sm font-medium text-[#f7f6e9] transition hover:border-[#dfefb1]"
            >
              <span>Meet Aaralia AI</span>
              <ArrowSquare variant="blue" />
            </button>
          </div>

          {/* Interactive Ask Aaralia Card */}
          <div data-gsap="fade-up" className="lg:col-span-7">
            <div className="rounded-3xl border border-[#42463e] bg-[#30352c] p-5 sm:p-7 shadow-2xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e74b27] text-white">
                    <Sparkles className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#f7f6e9]">
                      Ask Aaralia
                    </p>
                    <p className="text-xs text-[#a5a89d]">
                      Your context. A clearer next step.
                    </p>
                  </div>
                </div>
                <span className="h-2 w-2 rounded-full bg-[#dfefb1]" />
              </div>

              <div className="mt-5 rounded-xl bg-[#41473b] px-4 py-3 text-sm text-[#e8eae0]">
                Where should our people team focus this week?
              </div>

              <p className="mt-5 text-xs text-[#a5a89d]">
                A little clarity for your Monday. Here are three things worth
                your attention:
              </p>

              <div className="mt-3 divide-y divide-[#42463e]">
                {AI_ACTIONS.map((item, idx) => {
                  const selected = selectedAiIdx === idx;
                  return (
                    <button
                      key={item.num}
                      type="button"
                      onClick={() => setSelectedAiIdx(idx)}
                      className={`group flex w-full flex-col py-3.5 text-left transition ${
                        selected ? "opacity-100" : "opacity-80 hover:opacity-100"
                      }`}
                    >
                      <div className="flex w-full items-center justify-between gap-3">
                        <span className="flex items-center gap-3 text-sm font-medium text-[#f7f6e9]">
                          <span className="text-xs font-semibold text-[#dfefb1]">
                            {item.num}
                          </span>
                          <span>{item.title}</span>
                        </span>
                        <ArrowSquare variant="blue" />
                      </div>
                      <AnimatePresence initial={false}>
                        {selected && (
                          <motion.p
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden pl-7 pt-2 text-xs leading-relaxed text-[#b8bbb0]"
                          >
                            {item.detail}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => openDemoModal("Turn insight into action")}
                className="group mt-4 flex w-full items-center justify-between rounded-xl border border-[#4a5142] bg-[#292d26] px-4 py-3 text-left text-xs font-medium text-[#d4d7cb] transition hover:border-[#dfefb1]/50 hover:text-white"
              >
                <span>Let&apos;s turn insight into action</span>
                <ArrowSquare variant="blue" />
              </button>
            </div>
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
              <Eyebrow>THOUGHTFULLY CONNECTED</Eyebrow>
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

          <div className="mt-12 grid items-start gap-8 lg:grid-cols-12">
            {/* Left Vertical Switcher */}
            <div className="flex flex-col gap-3 lg:col-span-4">
              {CONNECTED_MODULES.map((mod) => {
                const active = mod.id === activeModule;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => setActiveModule(mod.id)}
                    className={`w-full rounded-2xl border p-5 text-left transition-all duration-300 ${
                      active
                        ? "border-[#282b21] bg-[#282b21] text-white shadow-md"
                        : "border-[#dedfd4] bg-[#f9f9f3] text-[#282b21] hover:border-[#282b21]/40"
                    }`}
                  >
                    <div className="flex items-start gap-3">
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
                  </button>
                );
              })}
            </div>

            {/* Right Preview Panel */}
            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentModule.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className={`overflow-hidden rounded-3xl border border-[#dedfd4] ${currentModule.panelBg} px-6 pt-7 pb-0 sm:px-10 sm:pt-9`}
                >
                  <h3 className="text-xl font-semibold text-[#282b21] sm:text-2xl">
                    {currentModule.panelTitle}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#4e5248]">
                    {currentModule.panelDesc}
                  </p>
                  <div
                    className={`mt-7 overflow-hidden rounded-t-2xl border border-b-0 border-[#282b21]/8 ${currentModule.innerBg} shadow-[0_12px_36px_-6px_rgba(28,35,45,0.16)]`}
                  >
                    <Image
                      src={currentModule.image}
                      alt={currentModule.imageAlt}
                      width={currentModule.imageWidth}
                      height={currentModule.imageHeight}
                      className={`mx-auto h-auto w-full ${currentModule.maxImgWidth} block`}
                    />
                  </div>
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
