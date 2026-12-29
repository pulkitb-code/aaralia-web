"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { ArrowSquare, Eyebrow } from "@/components/BrandLogo";
import { CtaBanner } from "@/components/CtaBanner";
import { TextScramble } from "@/components/EditorialAnimations";
import {
  AnimatedNumber,
  SpotlightCard,
} from "@/components/MotionPrimitives";
import { PageAnimator } from "@/components/PageAnimator";
import { useUiModal } from "@/components/SmoothScrollProvider";

const PRICING_TIERS = [
  {
    num: "01 / ESSENTIAL",
    name: "Essential",
    desc: "For small teams ready to bring their everyday work into one place.",
    yearlyPrice: 23,
    monthlyPrice: 29,
    features: [
      "Up to 10 team members",
      "Core people and workflow tools",
      "Shared workspace and reporting",
      "Email support",
    ],
    cta: "Start your free trial",
    bg: "bg-[#eee9d6]",
    border: "border-[#dfd9c1]",
    popular: false,
    darkBtn: false,
  },
  {
    num: "02 / CONNECTED",
    name: "Connected",
    desc: "For growing organizations that need every team moving together.",
    yearlyPrice: 47,
    monthlyPrice: 59,
    features: [
      "Up to 50 team members",
      "Everything in Essential",
      "Automations and integrations",
      "Advanced insights and permissions",
    ],
    cta: "Start your free trial",
    bg: "bg-[#e5eacb]",
    border: "border-[#282b21]",
    popular: true,
    darkBtn: true,
  },
  {
    num: "03 / ENTERPRISE",
    name: "Enterprise",
    desc: "For complex organizations with ambitious plans and unique needs.",
    yearlyPrice: null,
    monthlyPrice: null,
    features: [
      "Unlimited team members",
      "Everything in Connected",
      "Tailored onboarding and support",
      "Enterprise security and controls",
    ],
    cta: "Talk to our team",
    bg: "bg-[#eee1d5]",
    border: "border-[#e1cfbf]",
    popular: false,
    darkBtn: false,
  },
];

const COMPARISON_ROWS = [
  {
    feature: "One connected workspace",
    essential: "Included",
    connected: "Included",
    enterprise: "Included",
  },
  {
    feature: "Workflow automation",
    essential: "5 active",
    connected: "Unlimited",
    enterprise: "Unlimited",
  },
  {
    feature: "Custom reporting",
    essential: "—",
    connected: "Included",
    enterprise: "Advanced",
  },
  {
    feature: "Dedicated support",
    essential: "—",
    connected: "Priority",
    enterprise: "Strategic",
  },
];

const FAQS = [
  {
    q: "Can we try Aaralia before choosing a plan?",
    a: "Yes. Every plan starts with a guided 14-day trial, so your team can explore the platform with real workflows before making a decision.",
  },
  {
    q: "What happens when our team grows?",
    a: "You can add team members or upgrade between Essential, Connected, and Enterprise anytime. Your employee records, workflows, and history move right with you.",
  },
  {
    q: "Is onboarding included?",
    a: "Every workspace includes guided setup checklists and data import templates. Connected and Enterprise plans also include dedicated rollout sessions with our team.",
  },
];

export default function PricingPage() {
  const { openDemoModal } = useUiModal();
  const [billing, setBilling] = useState<"yearly" | "monthly">("yearly");
  const [teamSeats, setTeamSeats] = useState<number>(12);
  const [openFaq, setOpenFaq] = useState<number>(0);
  const [hoveredCol, setHoveredCol] = useState<
    "essential" | "connected" | "enterprise" | null
  >(null);

  return (
    <PageAnimator>
      {/* SKIP TO PRICING + HERO */}
      <section className="px-4 pt-10 pb-10 sm:px-6 lg:px-10 lg:pt-16">
        <div className="mx-auto max-w-[1320px]">
          <a
            href="#pricing-cards"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:inline-flex focus:items-center focus:rounded-full focus:bg-[#282b21] focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-white"
          >
            Skip to pricing
          </a>

          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div data-gsap="hero-stagger" className="lg:col-span-8">
              <Eyebrow>
                <TextScramble text="PLANS AND PRICING / MADE TO GROW WITH YOU" />
              </Eyebrow>
              <h1 className="display-hero mt-5 text-[44px] font-bold text-[#282b21] sm:text-[62px] lg:text-[74px]">
                Simple plans.
                <br />
                Serious possibility.
                <br />
                <span className="text-[#e74b27]">No hidden friction.</span>
              </h1>
            </div>

            <div
              data-gsap="hero-stagger"
              className="flex flex-col justify-end lg:col-span-4"
            >
              <p className="text-sm font-semibold text-[#282b21]">
                Start with what your team needs today. Move forward whenever
                you&apos;re ready.
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-[#5c5f58]">
                Every plan brings your people, processes, and intelligence
                together in one connected place.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BILLING TOGGLE + TEAM SIZE ESTIMATOR + 3 PRICING CARDS */}
      <section
        id="pricing-cards"
        className="border-t border-[#e5e6dc] px-4 pt-8 pb-16 sm:px-6 lg:px-10 lg:pb-24"
      >
        <div className="mx-auto max-w-[1320px]">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div>
              <p className="text-sm font-semibold text-[#282b21]">
                Choose the pace that works for you.
              </p>
              <p className="text-xs text-[#5c5f58]">
                Change or cancel at any time.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              {/* Annual Savings Pop Pill */}
              <AnimatePresence>
                {billing === "yearly" && (
                  <motion.span
                    initial={{ opacity: 0, scale: 0.85, y: 4 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.85 }}
                    transition={{ type: "spring", stiffness: 400, damping: 24 }}
                    className="rounded-full border border-[#c6d6b2] bg-[#e5eacb] px-3 py-1.5 text-[11px] font-semibold text-[#3c4d28] tabular-nums"
                  >
                    Save ${(59 - 47) * teamSeats * 12}/yr on Connected
                  </motion.span>
                )}
              </AnimatePresence>

              {/* Interactive Team Size Estimator */}
              <div className="flex items-center gap-3 rounded-full border border-[#dedfd4] bg-[#f9f9f3] px-4 py-2">
                <label
                  htmlFor="seat-estimator"
                  className="text-xs font-medium text-[#5c5f58]"
                >
                  Team size:
                </label>
                <input
                  id="seat-estimator"
                  type="range"
                  min={5}
                  max={60}
                  step={1}
                  value={teamSeats}
                  onChange={(e) => setTeamSeats(Number(e.target.value))}
                  className="h-1.5 w-24 cursor-pointer accent-[#e74b27]"
                />
                <span className="min-w-[56px] text-right text-xs font-semibold text-[#282b21] tabular-nums">
                  {teamSeats} seats
                </span>
              </div>

              {/* Interactive Monthly / Yearly Switch */}
              <div
                role="group"
                aria-label="Billing interval"
                className="inline-flex w-fit items-center rounded-full border border-[#dedfd4] bg-[#efefe5] p-1"
              >
                {(["monthly", "yearly"] as const).map((mode) => {
                  const active = billing === mode;
                  return (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setBilling(mode)}
                      className={`relative cursor-pointer rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                        active
                          ? "text-[#282b21]"
                          : "text-[#5c5f58] hover:text-[#282b21]"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="billingPill"
                          className="absolute inset-0 rounded-full border border-[#dedfd4] bg-white shadow-xs"
                          transition={{
                            type: "spring",
                            stiffness: 400,
                            damping: 34,
                          }}
                        />
                      )}
                      <span className="relative z-10 inline-flex items-center gap-1.5">
                        <span>{mode === "monthly" ? "Monthly" : "Yearly"}</span>
                        {mode === "yearly" && (
                          <span className="rounded-full bg-[#e5eacb] px-1.5 py-0.5 text-[10px] font-semibold text-[#42542d]">
                            Save 20%
                          </span>
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div
            data-gsap="stagger-grid"
            className="mt-8 grid gap-6 lg:grid-cols-3"
          >
            {PRICING_TIERS.map((tier) => {
              const price =
                billing === "yearly" ? tier.yearlyPrice : tier.monthlyPrice;
              const estTotal = price !== null ? price * teamSeats : null;
              const recommended =
                (teamSeats <= 10 && tier.name === "Essential") ||
                (teamSeats > 10 && teamSeats <= 50 && tier.name === "Connected") ||
                (teamSeats > 50 && tier.name === "Enterprise");

              return (
                <SpotlightCard
                  key={tier.name}
                  data-gsap-item
                  tilt
                  spotlightColor="rgba(255, 255, 255, 0.36)"
                  className={`rounded-3xl border ${tier.border} ${tier.bg} p-7 sm:p-9 transition-shadow duration-300 hover:shadow-xl`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[11px] font-semibold tracking-[0.14em] text-[#5c5f58]">
                        {tier.num}
                      </p>
                      {(tier.popular || recommended) && (
                        <motion.span
                          layout
                          className={`rounded-full px-3 py-1 text-[10px] font-semibold tracking-wider ${
                            recommended
                              ? "bg-[#e74b27] text-white"
                              : "bg-[#282b21] text-white"
                          }`}
                        >
                          {recommended && teamSeats !== 12
                            ? `FIT FOR ${teamSeats} SEATS`
                            : "MOST POPULAR"}
                        </motion.span>
                      )}
                    </div>

                    <h2 className="mt-5 text-3xl font-semibold text-[#282b21]">
                      {tier.name}
                    </h2>
                    <p className="mt-2 min-h-[40px] text-xs leading-relaxed text-[#52564b]">
                      {tier.desc}
                    </p>

                    <div className="my-7 border-y border-[#282b21]/10 py-6">
                      {price !== null ? (
                        <div>
                          <div className="flex items-baseline gap-2">
                            <AnimatedNumber
                              value={price}
                              prefix="$"
                              className="text-5xl font-semibold tracking-tight text-[#282b21] tabular-nums"
                            />
                            <span className="text-xs text-[#5c5f58]">
                              per user / month
                            </span>
                          </div>
                          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#5c5f58]">
                            <span>
                              {billing === "yearly"
                                ? "Billed annually"
                                : "Billed monthly"}
                            </span>
                            {estTotal !== null && (
                              <span className="font-semibold text-[#282b21] tabular-nums">
                                Est.{" "}
                                <AnimatedNumber value={estTotal} prefix="$" />
                                /mo for {teamSeats}
                              </span>
                            )}
                          </div>
                        </div>
                      ) : (
                        <div className="py-2">
                          <p className="text-4xl font-semibold tracking-tight text-[#282b21]">
                            Let&apos;s talk.
                          </p>
                          <p className="mt-1.5 text-[11px] text-[#5c5f58]">
                            Custom pricing for {teamSeats}+ seats
                          </p>
                        </div>
                      )}
                    </div>

                    <ul className="space-y-3 text-xs font-medium text-[#282b21]">
                      {tier.features.map((feat) => (
                        <li key={feat} className="flex items-center gap-2.5">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#282b21]" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      openDemoModal(
                        tier.name === "Enterprise"
                          ? "Talk to our Enterprise team"
                          : `Start ${tier.name} 14-day trial (${teamSeats} seats)`
                      )
                    }
                    className={`aaralia-btn mt-10 flex w-full cursor-pointer items-center justify-between rounded-full px-5 py-3.5 text-xs font-semibold ${
                      tier.darkBtn
                        ? "bg-[#282b21] text-white hover:bg-[#1a1d16]"
                        : "border border-[#282b21]/20 bg-transparent text-[#282b21] hover:bg-white/60"
                    }`}
                  >
                    <span>{tier.cta}</span>
                    <ArrowSquare variant={tier.darkBtn ? "glass" : "blue"} />
                  </button>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* DARK COMPARISON TABLE WITH COLUMN HIGHLIGHTING */}
      <section className="bg-[#292d26] px-4 py-16 text-[#f7f6e9] sm:px-6 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-[1320px]">
          <div
            data-gsap="fade-up"
            className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
          >
            <div>
              <Eyebrow dark>COMPARE PLANS / THE DETAILS</Eyebrow>
              <h2 className="display-section mt-4 text-3xl font-semibold sm:text-5xl">
                The right tools.
                <br />
                <span className="text-[#dfefb1]">At every stage.</span>
              </h2>
            </div>
            <p className="max-w-xs text-xs leading-relaxed text-[#b8bbb0]">
              Clear foundations for everyone. More power when you need it. No
              paying for complexity before it becomes useful.
            </p>
          </div>

          <div
            className="mt-12 overflow-x-auto"
            onMouseLeave={() => setHoveredCol(null)}
          >
            <table className="w-full min-w-[600px] border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#42463e] text-[#f7f6e9]">
                  <th className="py-4 pr-6 font-medium text-[#b8bbb0]">
                    What&apos;s included
                  </th>
                  <th
                    onMouseEnter={() => setHoveredCol("essential")}
                    className={`cursor-default rounded-t-xl py-4 px-4 font-semibold transition-colors ${
                      hoveredCol === "essential" ? "bg-[#353a30]" : ""
                    }`}
                  >
                    Essential
                  </th>
                  <th
                    onMouseEnter={() => setHoveredCol("connected")}
                    className={`cursor-default rounded-t-xl py-4 px-4 font-semibold text-[#dfefb1] transition-colors ${
                      hoveredCol === "connected" ? "bg-[#353a30]" : ""
                    }`}
                  >
                    Connected
                  </th>
                  <th
                    onMouseEnter={() => setHoveredCol("enterprise")}
                    className={`cursor-default rounded-t-xl py-4 px-4 font-semibold transition-colors ${
                      hoveredCol === "enterprise" ? "bg-[#353a30]" : ""
                    }`}
                  >
                    Enterprise
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#3c4138]">
                {COMPARISON_ROWS.map((row) => (
                  <tr
                    key={row.feature}
                    className="group text-[#d5d8cc] transition-colors hover:bg-[#31362d]"
                  >
                    <td className="border-l-2 border-l-transparent py-5 pl-3 pr-6 font-medium text-[#f7f6e9] transition-all duration-200 group-hover:border-l-[#dfefb1] group-hover:pl-4">
                      {row.feature}
                    </td>
                    <td
                      onMouseEnter={() => setHoveredCol("essential")}
                      className={`py-5 px-4 transition-colors ${
                        hoveredCol === "essential"
                          ? "bg-[#353a30] text-white"
                          : ""
                      }`}
                    >
                      {row.essential}
                    </td>
                    <td
                      onMouseEnter={() => setHoveredCol("connected")}
                      className={`py-5 px-4 font-medium text-white transition-colors ${
                        hoveredCol === "connected" ? "bg-[#353a30]" : ""
                      }`}
                    >
                      {row.connected}
                    </td>
                    <td
                      onMouseEnter={() => setHoveredCol("enterprise")}
                      className={`py-5 px-4 transition-colors ${
                        hoveredCol === "enterprise"
                          ? "bg-[#353a30] text-white"
                          : ""
                      }`}
                    >
                      {row.enterprise}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ ACCORDION */}
      <section className="px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
        <div className="mx-auto grid max-w-[1320px] gap-12 lg:grid-cols-12">
          <div data-gsap="fade-up" className="lg:col-span-4">
            <Eyebrow>A FEW GOOD QUESTIONS</Eyebrow>
            <h2 className="display-section mt-4 text-3xl font-semibold text-[#282b21] sm:text-4xl">
              Clear answers.
              <br />
              No fine print.
            </h2>
          </div>

          <div className="divide-y divide-[#dedfd4] border-t border-b border-[#dedfd4] lg:col-span-8">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className={`relative py-5 transition-all duration-300 ${
                    isOpen ? "pl-5" : "pl-0 hover:pl-2"
                  }`}
                >
                  <motion.span
                    aria-hidden="true"
                    initial={false}
                    animate={{ scaleY: isOpen ? 1 : 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="pointer-events-none absolute bottom-4 left-0 top-4 w-[2.5px] origin-top rounded-full bg-[#e74b27]"
                  />
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                  >
                    <span className="flex items-center gap-3 text-base font-semibold text-[#282b21]">
                      <span
                        className={`text-xs font-semibold tabular-nums transition-colors ${
                          isOpen ? "text-[#e74b27]" : "text-[#8b8e83]"
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <span>{item.q}</span>
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="shrink-0 text-[#282b21]"
                    >
                      <Plus className="h-4 w-4" />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pl-7 pt-3 pr-8 text-sm leading-relaxed text-[#5c5f58]">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBanner
        subtitle="Bring the people, processes, and intelligence that matter together."
        buttonLabel="Start a conversation"
        modalTitle="Start a conversation with Aaralia"
      />
    </PageAnimator>
  );
}
