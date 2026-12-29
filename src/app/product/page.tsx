"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Sparkles,
  FileSpreadsheet,
  ArrowRight,
  CircleDot,
} from "lucide-react";
import { ArrowSquare, Eyebrow } from "@/components/BrandLogo";
import { CtaBanner } from "@/components/CtaBanner";
import {
  TextScramble,
  TypewriterPhrase,
} from "@/components/EditorialAnimations";
import {
  MagneticWrap,
  ScrollPerspectiveFrame,
  SpotlightCard,
} from "@/components/MotionPrimitives";
import { PageAnimator } from "@/components/PageAnimator";
import { useUiModal } from "@/components/SmoothScrollProvider";

const PRODUCT_TABS = [
  {
    id: "people",
    label: "People",
    eyebrow: "01 / PEOPLE",
    title: "Know your people.\nSupport their potential.",
    desc: "One living employee record connects every moment—from a thoughtful first day to their next big milestone.",
    bullets: [
      "Employee records & documents",
      "Recruitment & onboarding",
      "Time, attendance & leave",
      "Employee self-service",
    ],
    cta: "See people in action",
    panelBg: "bg-[#f0dfd4]",
    caption: "A single source of truth. A more personal experience.",
    image: "/images/dashboard-employee.png",
    imageAlt: "Aaralia HRMS Employee Detail profile",
    imageWidth: 573,
    imageHeight: 424,
    maxImgWidth: "max-w-[560px]",
    icon: CircleDot,
  },
  {
    id: "performance",
    label: "Performance",
    eyebrow: "02 / PERFORMANCE",
    title: "Make progress visible.\nMake growth continuous.",
    desc: "Bring goals, feedback, and development into the everyday. Give managers the context to help their teams move forward.",
    bullets: [
      "Goals & alignment",
      "Manager check-ins",
      "Feedback & reviews",
      "Learning & development",
    ],
    cta: "See performance in action",
    panelBg: "bg-[#e5eacb]",
    caption: "Connected context for more meaningful conversations.",
    image: "/images/dashboard-admin.png",
    imageAlt: "Aaralia Admin Dashboard performance and department metrics",
    imageWidth: 939,
    imageHeight: 507,
    maxImgWidth: "max-w-full",
    icon: Sparkles,
  },
  {
    id: "payroll",
    label: "Payroll",
    eyebrow: "03 / PAYROLL",
    title: "A calmer close.\nA confident payday.",
    desc: "Keep time, attendance, and payroll in sync. Replace disconnected handoffs with one clear, dependable workflow.",
    bullets: [
      "Connected attendance",
      "Benefits & deductions",
      "Payroll preparation",
      "Approvals & reporting",
    ],
    cta: "See payroll in action",
    panelBg: "bg-[#e1e6ed]",
    caption: "Fewer handoffs between time worked and work paid.",
    image: "/images/dashboard-attendance.png",
    imageAlt: "Aaralia Employee Attendance and working hours breakdown",
    imageWidth: 339,
    imageHeight: 348,
    maxImgWidth: "max-w-[350px]",
    icon: FileSpreadsheet,
  },
];

const CONNECTED_STEPS = [
  {
    num: "01",
    tag: "PEOPLE",
    title: "Welcome someone new.",
    desc: "Create a record, collect documents, and give every new teammate a clear start.",
    syncNote: "Profile created · Onboarding tasks assigned",
  },
  {
    num: "02",
    tag: "PAYROLL",
    title: "Keep the details connected.",
    desc: "Employee details and approved attendance inform the next payroll cycle.",
    syncNote: "Compensation & leave synced automatically",
  },
  {
    num: "03",
    tag: "PERFORMANCE",
    title: "Make space for growth.",
    desc: "Bring goals and manager check-ins into the same employee experience.",
    syncNote: "90-day goals & 1:1 cadence activated",
  },
];

const SIMPLICITY_POINTS = [
  {
    title: "Shared context",
    desc: "One employee record, so teams work from the same information.",
  },
  {
    title: "Clear next steps",
    desc: "Thoughtful workflows that make the next action feel obvious.",
  },
  {
    title: "People in control",
    desc: "Intelligence supports decisions. Your team makes them.",
  },
];

function ProductTabSync({
  onSelect,
}: {
  onSelect: (tabId: string) => void;
}) {
  const searchParams = useSearchParams();
  useEffect(() => {
    const tab = searchParams.get("tab");
    if (tab && PRODUCT_TABS.some((t) => t.id === tab)) {
      onSelect(tab);
    }
  }, [searchParams, onSelect]);
  return null;
}

export default function ProductPage() {
  const { openDemoModal } = useUiModal();
  const [activeTab, setActiveTab] = useState("people");
  const [activeStep, setActiveStep] = useState(0);

  const currentTab =
    PRODUCT_TABS.find((t) => t.id === activeTab) ?? PRODUCT_TABS[0];

  const handleTriggerStepFlow = () => {
    setActiveStep((prev) => (prev + 1) % CONNECTED_STEPS.length);
  };

  return (
    <PageAnimator>
      <Suspense fallback={null}>
        <ProductTabSync onSelect={setActiveTab} />
      </Suspense>
      {/* HERO */}
      <section className="px-4 pt-12 pb-10 text-center sm:px-6 lg:px-10 lg:pt-18">
        <div data-gsap="hero-stagger" className="mx-auto max-w-5xl">
          <Eyebrow>
            <TextScramble text="THE AARALIA PLATFORM" />
          </Eyebrow>
          <h1 className="display-hero mt-5 text-[44px] font-bold text-[#282b21] sm:text-[62px] lg:text-[72px]">
            Not another tool.
            <br />
            <span className="text-[#e74b27]">
              <TypewriterPhrase
                words={[
                  "Your entire work ecosystem.",
                  "People, payroll & growth.",
                  "Built to move as one.",
                ]}
              />
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-sm sm:text-base leading-relaxed text-[#5c5f58]">
            People, payroll, and performance—built together, not bolted
            together. One connected platform that makes the everyday feel
            effortless.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <MagneticWrap strength={0.18}>
              <button
                type="button"
                onClick={() => openDemoModal("Get a personal walkthrough")}
                className="aaralia-btn inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#272820] px-6 py-3.5 text-sm font-medium text-white hover:bg-[#1c1f17]"
              >
                <span>Get a personal walkthrough</span>
                <ArrowSquare variant="blue" />
              </button>
            </MagneticWrap>
            <a
              href="#product-tabs"
              className="aaralia-btn inline-flex items-center gap-2 rounded-full border border-[#d6d7cc] bg-[#f9f9f3] px-6 py-3.5 text-sm font-medium text-[#282b21] hover:bg-[#eaece1]"
            >
              <span>Explore the platform</span>
              <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </section>

      {/* FULL-WIDTH SCROLL-PERSPECTIVE SHOWCASE */}
      <section className="px-4 pb-6 sm:px-6 lg:px-10">
        <ScrollPerspectiveFrame>
          <div
            data-gsap="clip-reveal"
            className="mx-auto max-w-[1160px] rounded-t-[28px] bg-[#e5eacb] px-4 pt-6 sm:px-8 sm:pt-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 text-xs font-medium text-[#3b4230]">
              <span>A little more clarity. Everywhere.</span>
              <span className="inline-flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#5c6f46] opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#5c6f46]" />
                </span>
                One connected workspace
              </span>
            </div>

            <div className="overflow-hidden rounded-t-2xl border border-b-0 border-[#282b21]/15 bg-white shadow-2xl">
              <div className="flex items-center justify-between bg-[#292d26] px-5 py-3 text-xs text-[#e4e6db]">
                <span className="font-medium">aaralia / your workspace</span>
                <span className="text-[#b8bbb0]">Built around your people</span>
              </div>
              <Image
                src="/images/dashboard-admin.png"
                alt="Aaralia unified admin dashboard workspace"
                width={939}
                height={507}
                priority
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </ScrollPerspectiveFrame>

        {/* Stone Trust Strip */}
        <div className="mx-auto max-w-[1320px] border-y border-[#e3e4d9] bg-[#eaece1] px-4 py-4">
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-xs font-medium text-[#4d5146]">
            <span className="inline-flex items-center gap-2">
              <Check className="h-3.5 w-3.5 text-[#5c6f46]" />
              One shared employee record
            </span>
            <span className="inline-flex items-center gap-2">
              <Check className="h-3.5 w-3.5 text-[#5c6f46]" />
              Connected workflows
            </span>
            <span className="inline-flex items-center gap-2">
              <Check className="h-3.5 w-3.5 text-[#5c6f46]" />
              Human-led intelligence
            </span>
          </div>
        </div>
      </section>

      {/* INTERACTIVE 3-TAB MODULE */}
      <section
        id="product-tabs"
        className="px-4 py-16 sm:px-6 lg:px-10 lg:py-24"
      >
        <div className="mx-auto max-w-[1320px]">
          <div
            data-gsap="fade-up"
            className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
          >
            <div>
              <Eyebrow>GO DEEPER, NOT WIDER</Eyebrow>
              <h2 className="display-section mt-4 text-3xl font-semibold text-[#282b21] sm:text-5xl">
                Everything connects.
                <br />
                Start where you need.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#5c5f58]">
              Explore the everyday experiences behind the platform. Each area
              is powerful on its own—and more useful together.
            </p>
          </div>

          {/* Tab Card Container */}
          <div className="mt-12 overflow-hidden rounded-3xl border border-[#dedfd4] bg-[#f9f9f3]">
            {/* 3-Tab Header */}
            <div
              role="tablist"
              aria-label="Aaralia platform modules"
              className="grid grid-cols-3 border-b border-[#dedfd4] bg-[#f1f2e9]"
            >
              {PRODUCT_TABS.map((tab) => {
                const active = tab.id === activeTab;
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative flex cursor-pointer items-center justify-center gap-2.5 px-3 py-4 text-xs sm:text-sm font-semibold transition-colors ${
                      active
                        ? "bg-[#f9f9f3] text-[#282b21]"
                        : "text-[#5c5f58] hover:text-[#282b21]"
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 shrink-0 transition-transform duration-300 ${
                        active ? "scale-110 text-[#e74b27]" : ""
                      }`}
                    />
                    <span>{tab.label}</span>
                    {active && (
                      <motion.span
                        layoutId="productTabUnderline"
                        className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#e74b27]"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 34,
                        }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Active Tab Body */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTab.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="grid lg:grid-cols-12"
              >
                <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-5">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.14em] text-[#e74b27]">
                      {currentTab.eyebrow}
                    </p>
                    <h3 className="display-section mt-4 whitespace-pre-line text-2xl font-semibold text-[#282b21] sm:text-3xl">
                      {currentTab.title}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-[#5c5f58]">
                      {currentTab.desc}
                    </p>

                    <ul className="mt-6 space-y-2.5">
                      {currentTab.bullets.map((bullet, idx) => (
                        <motion.li
                          key={bullet}
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            duration: 0.24,
                            delay: 0.05 + idx * 0.05,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="flex items-center gap-2.5 text-sm text-[#282b21]"
                        >
                          <Check className="h-4 w-4 text-[#5c6f46]" />
                          <span>{bullet}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => openDemoModal(currentTab.cta)}
                    className="group mt-8 inline-flex w-fit cursor-pointer items-center gap-4 border-b border-[#282b21]/30 pb-2 text-sm font-semibold text-[#282b21] transition hover:border-[#282b21]"
                  >
                    <span>{currentTab.cta}</span>
                    <ArrowSquare variant="blue" />
                  </button>
                </div>

                <div
                  className={`relative flex flex-col items-center justify-center ${currentTab.panelBg} p-6 sm:p-10 lg:col-span-7`}
                >
                  <motion.span
                    key={`${currentTab.id}-chip`}
                    initial={{ opacity: 0, y: -8, scale: 0.92 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ delay: 0.18, type: "spring", stiffness: 360, damping: 24 }}
                    className="mb-3 inline-flex items-center gap-2 self-end rounded-full border border-[#282b21]/10 bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#282b21] shadow-sm backdrop-blur-xs"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#e74b27] animate-pulse" />
                    Live {currentTab.label} view
                  </motion.span>
                  <motion.div
                    initial={{ clipPath: "inset(0% 100% 0% 0% round 16px)" }}
                    animate={{ clipPath: "inset(0% 0% 0% 0% round 16px)" }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    whileHover={{ y: -4, scale: 1.01 }}
                    className="w-full overflow-hidden rounded-2xl border border-[#282b21]/10 bg-[#f6f8fa] shadow-xl"
                  >
                    <Image
                      src={currentTab.image}
                      alt={currentTab.imageAlt}
                      width={currentTab.imageWidth}
                      height={currentTab.imageHeight}
                      className={`mx-auto h-auto w-full ${currentTab.maxImgWidth} block`}
                    />
                  </motion.div>
                  <p className="mt-4 text-center text-xs font-medium text-[#5c5f58]">
                    {currentTab.caption}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* DARK 3-STEP INTERACTIVE CONNECTED ADVANTAGE */}
      <section className="bg-[#292d26] px-4 py-16 text-[#f7f6e9] sm:px-6 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-[1320px]">
          <div
            data-gsap="fade-up"
            className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
          >
            <div>
              <Eyebrow dark>THE CONNECTED ADVANTAGE</Eyebrow>
              <h2 className="display-section mt-4 text-3xl font-semibold sm:text-5xl">
                One change.
                <br />
                <span className="text-[#dfefb1]">Everything in step.</span>
              </h2>
            </div>
            <div className="flex flex-col items-start gap-3 lg:items-end">
              <p className="max-w-xs text-sm leading-relaxed text-[#b8bbb0] lg:text-right">
                No chasing updates between tools. Click any step to trace how a
                single employee update flows across the platform.
              </p>
              <button
                type="button"
                onClick={handleTriggerStepFlow}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#4a5142] bg-[#30352c] px-4 py-1.5 text-xs font-medium text-[#dfefb1] transition hover:border-[#dfefb1]/60 hover:bg-[#373d32]"
              >
                <span>Advance live sync</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Animated Pipeline Flow Bar */}
          <div className="mt-10 hidden items-center lg:flex">
            <div className="relative h-[3px] w-full overflow-hidden rounded-full bg-[#3f4439]">
              <motion.div
                animate={{
                  scaleX: (activeStep + 1) / CONNECTED_STEPS.length,
                }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#e74b27] via-[#dfefb1] to-[#dfefb1]"
              />
            </div>
          </div>

          <div
            data-gsap="stagger-grid"
            className="mt-6 grid gap-5 lg:grid-cols-3"
          >
            {CONNECTED_STEPS.map((step, idx) => {
              const isReached = idx <= activeStep;
              const isCurrent = idx === activeStep;
              return (
                <button
                  key={step.num}
                  type="button"
                  data-gsap-item
                  onClick={() => setActiveStep(idx)}
                  onMouseEnter={() => setActiveStep(idx)}
                  className={`relative cursor-pointer rounded-3xl border p-7 text-left transition-all duration-300 ${
                    isCurrent
                      ? "border-[#dfefb1]/70 bg-[#353b30] shadow-xl -translate-y-1"
                      : isReached
                      ? "border-[#545b4d] bg-[#2e322a]"
                      : "border-[#42463e] bg-[#2b2f27] opacity-80 hover:opacity-100"
                  }`}
                >
                  <div className="flex items-center justify-between text-xs">
                    <span
                      className={
                        isReached ? "font-semibold text-[#dfefb1]" : "text-[#9ea296]"
                      }
                    >
                      {step.num}
                    </span>
                    <motion.span
                      animate={
                        isCurrent
                          ? { scale: [1, 1.15, 1] }
                          : { scale: 1 }
                      }
                      transition={{ duration: 0.35 }}
                      className="inline-flex items-center gap-1.5"
                    >
                      {isReached ? (
                        <Check className="h-4 w-4 text-[#dfefb1]" />
                      ) : (
                        <ArrowRight className="h-4 w-4 text-[#9ea296]" />
                      )}
                    </motion.span>
                  </div>
                  <p className="mt-8 text-[10px] font-semibold tracking-[0.14em] text-[#a5a89d]">
                    {step.tag}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold text-[#f7f6e9]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#b8bbb0]">
                    {step.desc}
                  </p>

                  <div className="mt-6 border-t border-[#42463e] pt-3">
                    <span
                      className={`inline-flex items-center gap-2 text-[11px] font-medium transition-colors ${
                        isReached ? "text-[#dfefb1]" : "text-[#7c8075]"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isCurrent
                            ? "bg-[#dfefb1] animate-pulse"
                            : isReached
                            ? "bg-[#dfefb1]"
                            : "bg-[#555b4e]"
                        }`}
                      />
                      {step.syncNote}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* BENTO: INTELLIGENCE + SIMPLICITY */}
      <section className="px-4 pt-16 sm:px-6 lg:px-10 lg:pt-24">
        <div
          data-gsap="stagger-grid"
          className="mx-auto grid max-w-[1320px] gap-6 lg:grid-cols-2"
        >
          <SpotlightCard
            data-gsap-item
            spotlightColor="rgba(255, 255, 255, 0.45)"
            className="min-h-[340px] rounded-3xl bg-[#e5eacb] p-8 sm:p-12"
          >
            <Eyebrow dotColor="#e74b27">INTELLIGENCE, IN CONTEXT</Eyebrow>
            <div className="mt-16">
              <h3 className="display-section text-3xl font-semibold text-[#282b21] sm:text-4xl">
                Your data has a story.
                <br />
                Get to the useful part.
              </h3>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#4f5542]">
                Aaralia AI brings together the context behind your people data,
                helping you spot what needs attention and decide what comes
                next.
              </p>
              <button
                type="button"
                onClick={() => openDemoModal("Explore Aaralia AI")}
                className="group mt-8 inline-flex cursor-pointer items-center gap-4 border-b border-[#282b21]/30 pb-2 text-sm font-semibold text-[#282b21] transition hover:border-[#282b21]"
              >
                <span>Explore Aaralia AI</span>
                <ArrowSquare variant="blue" />
              </button>
            </div>
          </SpotlightCard>

          <SpotlightCard
            data-gsap-item
            spotlightColor="rgba(231, 75, 39, 0.06)"
            className="rounded-3xl border border-[#dedfd4] bg-[#f9f9f3] p-8 sm:p-12"
          >
            <div>
              <Eyebrow dotColor="#e74b27">DESIGNED TO STAY SIMPLE</Eyebrow>
              <h3 className="display-section mt-4 text-2xl font-semibold text-[#282b21] sm:text-3xl">
                Powerful underneath.
                <br />
                Calm on the surface.
              </h3>
            </div>

            <div className="mt-8 divide-y divide-[#e5e6dc]">
              {SIMPLICITY_POINTS.map((pt) => (
                <div
                  key={pt.title}
                  className="group relative py-4 pl-0 first:pt-2 last:pb-0 transition-all duration-300 hover:pl-4"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-3 left-0 top-3 w-[2.5px] origin-top scale-y-0 rounded-full bg-[#e74b27] transition-transform duration-300 group-hover:scale-y-100"
                  />
                  <p className="text-sm font-semibold text-[#282b21] group-hover:text-[#e74b27] transition-colors">
                    {pt.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#5c5f58]">
                    {pt.desc}
                  </p>
                </div>
              ))}
            </div>
          </SpotlightCard>
        </div>
      </section>

      <CtaBanner />
    </PageAnimator>
  );
}
