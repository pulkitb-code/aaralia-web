"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Command, ArrowUpRight, Diamond, RotateCw } from "lucide-react";
import { ArrowSquare, Eyebrow } from "@/components/BrandLogo";
import { CtaBanner } from "@/components/CtaBanner";
import {
  RotatingStamp,
  TextScramble,
} from "@/components/EditorialAnimations";
import { MagneticWrap, SpotlightCard } from "@/components/MotionPrimitives";
import { PageAnimator } from "@/components/PageAnimator";

const VALUES = [
  {
    id: "connected",
    title: "Connected by default.",
    desc: "Information should flow to the people who need it, when they need it—without another manual handoff.",
    practice:
      "Every employee record change automatically informs onboarding, payroll, and manager goals with zero duplicate entry.",
    bg: "bg-[#e5eacb]",
    iconType: "command" as const,
  },
  {
    id: "intelligence",
    title: "Intelligence with intention.",
    desc: "AI should create understanding, not more noise. Transparent, contextual, and always with people in control.",
    practice:
      "Ask Aaralia surfaces concise signals and lets humans approve every action—no black-box automation behind your back.",
    bg: "bg-[#eee1d5]",
    iconType: "star" as const,
  },
  {
    id: "clarity",
    title: "Clarity is a feature.",
    desc: "Every interaction should reduce cognitive load and leave people more certain about what comes next.",
    practice:
      "Before shipping any screen, we remove every non-essential field so the next best step feels unmistakable.",
    bg: "bg-[#e4e7ed]",
    iconType: "arrow" as const,
  },
  {
    id: "trust",
    title: "Trust is foundational.",
    desc: "We design for security, dignity, and responsible decisions from the very first line of code.",
    practice:
      "Role-aware permissions, transparent audit trails, and clear data ownership are built into the foundation.",
    bg: "bg-[#eee9d6]",
    iconType: "diamond" as const,
  },
];

export default function AboutPage() {
  const [flippedMap, setFlippedMap] = useState<Record<string, boolean>>({});
  return (
    <PageAnimator>
      {/* HERO */}
      <section className="px-4 pt-12 pb-10 sm:px-6 lg:px-10 lg:pt-18">
        <div className="mx-auto grid max-w-[1320px] items-end gap-8 lg:grid-cols-12">
          <div data-gsap="hero-stagger" className="lg:col-span-8">
            <Eyebrow>
              <TextScramble text="ABOUT AARALIA / THE HUMAN SIDE OF WORK" />
            </Eyebrow>
            <h1 className="display-hero mt-5 text-[44px] font-bold text-[#282b21] sm:text-[62px] lg:text-[74px]">
              Behind every
              <br />
              great business,
              <br />
              <span className="text-[#e74b27]">there are people.</span>
            </h1>
          </div>

          <div
            data-gsap="hero-stagger"
            className="flex flex-col justify-end lg:col-span-4"
          >
            <p className="text-sm font-semibold text-[#282b21]">
              We&apos;re here to make sure technology never loses sight of them.
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-[#5c5f58]">
              Aaralia brings people, processes, and intelligence together—so
              organizations can move forward without leaving the human behind.
            </p>
            <a
              href="#where-it-started"
              className="group mt-6 inline-flex w-fit items-center gap-6 border-b border-[#282b21]/25 pb-2 text-xs font-semibold text-[#282b21] transition hover:border-[#282b21]"
            >
              <span>Get to know us</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-y-0.5"
              >
                ↓
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* ASYMMETRIC REASON CARD + TEAM PHOTO */}
      <section className="px-4 pb-16 sm:px-6 lg:px-10 lg:pb-24">
        <div className="mx-auto grid max-w-[1320px] gap-6 lg:grid-cols-12">
          <SpotlightCard
            data-gsap="fade-up"
            spotlightColor="rgba(255, 255, 255, 0.45)"
            className="min-h-[340px] rounded-3xl bg-[#e5eacb] p-8 sm:p-10 lg:col-span-4"
          >
            <p className="eyebrow text-[#525943]">OUR REASON FOR BEING</p>
            <h2 className="display-section my-8 text-3xl font-semibold text-[#282b21] sm:text-4xl">
              Less friction.
              <br />
              More
              <br />
              possibility.
              <br />
              For everyone.
            </h2>
            <p className="border-t border-[#c9d1aa] pt-4 text-xs font-medium text-[#525943]">
              One shared belief. Everything we build.
            </p>
          </SpotlightCard>

          <div
            data-gsap="clip-reveal"
            className="group overflow-hidden rounded-3xl border border-[#dedfd4] bg-[#f9f9f3] lg:col-span-8"
          >
            <div className="relative h-[260px] w-full overflow-hidden sm:h-[340px] lg:h-[380px]">
              <Image
                src="/images/team-office.jpg"
                alt="Aaralia team collaborating around a table"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 px-6 py-4 text-xs text-[#5c5f58]">
              <span>Built by people who believe work can be better.</span>
              <span className="font-medium text-[#282b21]">
                Together, by design.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 01 / WHERE IT STARTED */}
      <section
        id="where-it-started"
        className="border-t border-[#e5e6dc] px-4 py-16 sm:px-6 lg:px-10 lg:py-24"
      >
        <div
          data-gsap="fade-up"
          className="mx-auto grid max-w-[1320px] gap-10 lg:grid-cols-12"
        >
          <div className="lg:col-span-4">
            <Eyebrow>01 / WHERE IT STARTED</Eyebrow>
            <p className="mt-4 text-xs leading-relaxed text-[#5c5f58]">
              A simple observation.
              <br />A different way forward.
            </p>
          </div>

          <div className="lg:col-span-8">
            <h2 className="display-section text-3xl font-semibold text-[#282b21] sm:text-4xl lg:text-[42px]">
              Work isn&apos;t broken.
              <br />
              <span className="text-[#5c5f58]">
                The systems around it are.
              </span>
            </h2>
            <div className="mt-8 grid gap-6 text-sm leading-relaxed text-[#5c5f58] sm:grid-cols-2">
              <p>
                Too many organizations run on disconnected tools, duplicate
                data, and decisions made without context. People spend their
                days serving the system instead of doing the work that matters.
              </p>
              <p>
                We started Aaralia to change that. One connected business
                platform, with intelligence that makes the whole organization
                more useful, responsive, and human.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 02 / DARK IMPACT BAND */}
      <section className="bg-[#292d26] px-4 py-16 text-[#f7f6e9] sm:px-6 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-[1320px]">
          <div
            data-gsap="fade-up"
            className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
          >
            <div className="max-w-2xl">
              <Eyebrow dark>02 / THE FUTURE WE&apos;RE BUILDING</Eyebrow>
              <h2 className="display-section mt-4 text-3xl font-semibold sm:text-5xl">
                Technology should feel
                <br />
                less like a system.
                <br />
                <span className="text-[#dfefb1]">And more like support.</span>
              </h2>
            </div>
            <p className="max-w-xs text-xs leading-relaxed text-[#b8bbb0]">
              Not more dashboards. Not more busywork. Just clearer choices and
              more time for the work only people can do.
            </p>
          </div>

          <div
            data-gsap="stagger-grid"
            className="mt-14 grid gap-8 border-t border-[#42463e] pt-12 sm:grid-cols-3"
          >
            <motion.div
              data-gsap-item
              whileHover={{ y: -3 }}
              transition={{ type: "spring", stiffness: 320, damping: 24 }}
              className="rounded-2xl border border-transparent p-4 transition-colors hover:border-[#42463e] hover:bg-[#30352c]"
            >
              <p
                data-gsap="count-up"
                data-target="1"
                data-pad="2"
                className="text-4xl font-semibold tracking-tight text-[#dfefb1] sm:text-5xl"
              >
                01
              </p>
              <p className="mt-3 text-sm font-semibold text-[#f7f6e9]">
                Connected source of truth
              </p>
              <p className="mt-1 text-xs text-[#9ea296]">
                Shared context. Better decisions.
              </p>
            </motion.div>

            <motion.div
              data-gsap-item
              whileHover={{ y: -3 }}
              transition={{ type: "spring", stiffness: 320, damping: 24 }}
              className="rounded-2xl border border-transparent p-4 transition-colors hover:border-[#42463e] hover:bg-[#30352c]"
            >
              <p
                data-gsap="count-up"
                data-target="0"
                className="text-4xl font-semibold tracking-tight text-[#dfefb1] sm:text-5xl"
              >
                0
              </p>
              <p className="mt-3 text-sm font-semibold text-[#f7f6e9]">
                Unnecessary complexity
              </p>
              <p className="mt-1 text-xs text-[#9ea296]">
                Less getting in the way.
              </p>
            </motion.div>

            <motion.div
              data-gsap-item
              whileHover={{ y: -3 }}
              transition={{ type: "spring", stiffness: 320, damping: 24 }}
              className="rounded-2xl border border-transparent p-4 transition-colors hover:border-[#42463e] hover:bg-[#30352c]"
            >
              <p
                data-gsap="count-up"
                data-target="100"
                data-suffix="%"
                className="text-4xl font-semibold tracking-tight text-[#dfefb1] sm:text-5xl"
              >
                100%
              </p>
              <p className="mt-3 text-sm font-semibold text-[#f7f6e9]">
                Human accountability
              </p>
              <p className="mt-1 text-xs text-[#9ea296]">
                People always stay in control.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 03 / WHAT WE STAND FOR */}
      <section className="px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-[1320px]">
          <div
            data-gsap="fade-up"
            className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
          >
            <div>
              <Eyebrow>03 / WHAT WE STAND FOR</Eyebrow>
              <h2 className="display-section mt-4 text-3xl font-semibold text-[#282b21] sm:text-5xl">
                Not just words.
                <br />
                Our way of building.
              </h2>
            </div>
            <p className="max-w-xs text-xs leading-relaxed text-[#5c5f58]">
              These ideas guide our product, our partnerships, and the company
              we&apos;re becoming.
            </p>
          </div>

          <div
            data-gsap="stagger-grid"
            className="mt-12 grid gap-5 sm:grid-cols-2"
          >
            {VALUES.map((val) => {
              const flipped = Boolean(flippedMap[val.id]);
              return (
                <div
                  key={val.id}
                  data-gsap-item
                  className="min-h-[250px]"
                  style={{ perspective: 1200 }}
                >
                  <motion.button
                    type="button"
                    aria-pressed={flipped}
                    onClick={() =>
                      setFlippedMap((prev) => ({
                        ...prev,
                        [val.id]: !prev[val.id],
                      }))
                    }
                    animate={{ rotateY: flipped ? 180 : 0 }}
                    transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
                    whileHover={{ y: -4 }}
                    style={{ transformStyle: "preserve-3d" }}
                    className="group relative block h-full min-h-[250px] w-full cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#282b21] rounded-3xl"
                  >
                    {/* Front face */}
                    <div
                      style={{ backfaceVisibility: "hidden" }}
                      className={`absolute inset-0 flex flex-col justify-between rounded-3xl ${val.bg} p-7 sm:p-9 transition-shadow duration-300 group-hover:shadow-lg`}
                    >
                      <div className="flex items-center justify-between">
                        {val.iconType === "arrow" ? (
                          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#6786a8] text-white transition-transform duration-300 group-hover:scale-110 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                            <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
                          </span>
                        ) : val.iconType === "star" ? (
                          <span className="flex h-8 w-8 items-center justify-center text-[#282b21] transition-transform duration-500 group-hover:rotate-90 group-hover:scale-110">
                            <svg
                              width="20"
                              height="20"
                              viewBox="0 0 24 24"
                              fill="none"
                              aria-hidden="true"
                            >
                              <path
                                d="M12 2.5C12.8 8.2 15.8 11.2 21.5 12C15.8 12.8 12.8 15.8 12 21.5C11.2 15.8 8.2 12.8 2.5 12C8.2 11.2 11.2 8.2 12 2.5Z"
                                fill="currentColor"
                              />
                            </svg>
                          </span>
                        ) : val.iconType === "command" ? (
                          <span className="flex h-8 w-8 items-center justify-center text-[#282b21] transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110">
                            <Command className="h-5 w-5" />
                          </span>
                        ) : (
                          <span className="flex h-8 w-8 items-center justify-center text-[#282b21] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-12">
                            <Diamond className="h-5 w-5" />
                          </span>
                        )}
                        <span className="inline-flex items-center text-xs font-medium text-[#7a7d75]">
                          <RotateCw className="h-3.5 w-3.5 opacity-60 transition-transform duration-300 group-hover:rotate-90 group-hover:opacity-100" />
                        </span>
                      </div>
                      <div>
                        <h3 className="mt-8 text-xl font-semibold text-[#282b21]">
                          {val.title}
                        </h3>
                        <p className="mt-2 max-w-md text-xs sm:text-sm leading-relaxed text-[#52564b]">
                          {val.desc}
                        </p>
                      </div>
                    </div>

                    {/* Back face */}
                    <div
                      style={{
                        backfaceVisibility: "hidden",
                        transform: "rotateY(180deg)",
                      }}
                      className="absolute inset-0 flex flex-col justify-between rounded-3xl border border-[#42463e] bg-[#282b21] p-7 sm:p-9 text-[#f7f6e9] shadow-xl"
                    >
                      <div className="flex items-center justify-between text-[11px] font-semibold tracking-[0.14em] text-[#dfefb1]">
                        <span>HOW WE PRACTICE</span>
                        <RotateCw className="h-3.5 w-3.5" />
                      </div>
                      <div>
                        <p className="text-sm sm:text-base font-medium leading-relaxed text-[#f7f6e9]">
                          {val.practice}
                        </p>
                        <p className="mt-3 text-[11px] text-[#b8bbb0]">
                          Click to flip back
                        </p>
                      </div>
                    </div>
                  </motion.button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 04 / SPLIT ORIGIN CARD */}
      <section className="px-4 pb-8 sm:px-6 lg:px-10">
        <div
          data-gsap="fade-up"
          className="mx-auto grid max-w-[1320px] overflow-hidden rounded-3xl border border-[#dedfd4] bg-[#f9f9f3] lg:grid-cols-12"
        >
          <div className="group flex flex-col justify-between bg-[#f6bdab] p-8 sm:p-10 lg:col-span-5">
            <div className="flex items-center justify-between">
              <p className="eyebrow text-[#5c3e35]">
                ROOTED HERE. OPEN TO EVERYWHERE.
              </p>
              <ArrowSquare variant="blue" />
            </div>

            <div className="relative my-8 flex items-center justify-start py-4">
              <div className="relative flex h-36 w-36 items-center justify-center">
                <RotatingStamp
                  size={144}
                  color="#5c3e35"
                  text="BUILT IN INDIA · DESIGNED FOR EVERYWHERE · "
                  className="absolute inset-0 opacity-75 transition-opacity duration-300 group-hover:opacity-100"
                />
                <span className="relative z-10 inline-block text-6xl font-bold tracking-tighter text-[#282b21] transition-transform duration-500 ease-out group-hover:scale-110 group-hover:-rotate-6">
                  a.
                </span>
              </div>
            </div>

            <p className="text-lg font-medium leading-snug text-[#282b21]">
              Built in India.
              <br />
              Designed for everywhere.
            </p>
          </div>

          <div className="flex flex-col justify-between p-8 sm:p-12 lg:col-span-7">
            <div>
              <Eyebrow>04 / THE PEOPLE BEHIND THE POSSIBILITY</Eyebrow>
              <h2 className="display-section mt-5 text-3xl font-semibold text-[#282b21] sm:text-4xl">
                One idea.
                <br />
                Many perspectives.
                <br />A shared direction.
              </h2>
              <p className="mt-5 max-w-lg text-sm leading-relaxed text-[#5c5f58]">
                Every team wants to do good work. We&apos;re building a platform
                that helps them do it—and a company where curious, thoughtful
                people can do the best work of their own.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <MagneticWrap strength={0.18}>
                <Link
                  href="/careers"
                  className="aaralia-btn inline-flex items-center gap-3 rounded-full bg-[#282b21] px-5 py-3 text-xs font-medium text-white hover:bg-[#1a1d16]"
                >
                  <span>Find your people</span>
                  <ArrowSquare variant="glass" />
                </Link>
              </MagneticWrap>
              <Link
                href="/product"
                className="aaralia-btn inline-flex items-center gap-3 rounded-full border border-[#d6d7cc] bg-white px-5 py-3 text-xs font-medium text-[#282b21] hover:bg-[#eaece1]"
              >
                <span>See what we&apos;re building</span>
                <ArrowSquare variant="blue" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </PageAnimator>
  );
}
