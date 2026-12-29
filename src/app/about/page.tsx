"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Command, Sparkles, ArrowUpRight, Diamond } from "lucide-react";
import { ArrowSquare, Eyebrow } from "@/components/BrandLogo";
import { CtaBanner } from "@/components/CtaBanner";
import { PageAnimator } from "@/components/PageAnimator";

const VALUES = [
  {
    num: "01",
    title: "Connected by default.",
    desc: "Information should flow to the people who need it, when they need it—without another manual handoff.",
    bg: "bg-[#e5eacb]",
    iconBg: "bg-[#d5ddba]",
    icon: Command,
  },
  {
    num: "02",
    title: "Intelligence with intention.",
    desc: "AI should create understanding, not more noise. Transparent, contextual, and always with people in control.",
    bg: "bg-[#eee1d5]",
    iconBg: "bg-[#e2d0c0]",
    icon: Sparkles,
  },
  {
    num: "03",
    title: "Clarity is a feature.",
    desc: "Every interaction should reduce cognitive load and leave people more certain about what comes next.",
    bg: "bg-[#e4e7ed]",
    iconBg: "bg-[#d2d9e6]",
    icon: ArrowUpRight,
  },
  {
    num: "04",
    title: "Trust is foundational.",
    desc: "We design for security, dignity, and responsible decisions from the very first line of code.",
    bg: "bg-[#eee9d6]",
    iconBg: "bg-[#e2dbc2]",
    icon: Diamond,
  },
];

export default function AboutPage() {
  return (
    <PageAnimator>
      {/* HERO */}
      <section className="px-4 pt-12 pb-10 sm:px-6 lg:px-10 lg:pt-18">
        <div className="mx-auto grid max-w-[1320px] items-end gap-8 lg:grid-cols-12">
          <div data-gsap="hero-stagger" className="lg:col-span-8">
            <Eyebrow>ABOUT AARALIA / THE HUMAN SIDE OF WORK</Eyebrow>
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
              className="mt-6 inline-flex w-fit items-center gap-6 border-b border-[#282b21]/25 pb-2 text-xs font-semibold text-[#282b21] transition hover:border-[#282b21]"
            >
              <span>Get to know us</span>
              <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </section>

      {/* ASYMMETRIC REASON CARD + TEAM PHOTO */}
      <section className="px-4 pb-16 sm:px-6 lg:px-10 lg:pb-24">
        <div className="mx-auto grid max-w-[1320px] gap-6 lg:grid-cols-12">
          <div
            data-gsap="fade-up"
            className="flex flex-col justify-between rounded-3xl bg-[#e5eacb] p-8 sm:p-10 lg:col-span-4 min-h-[340px]"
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
          </div>

          <div
            data-gsap="clip-reveal"
            className="overflow-hidden rounded-3xl border border-[#dedfd4] bg-[#f9f9f3] lg:col-span-8"
          >
            <div className="relative h-[260px] w-full overflow-hidden sm:h-[340px] lg:h-[380px]">
              <Image
                src="/images/team-office.jpg"
                alt="Aaralia team collaborating around a table"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 66vw"
                data-gsap="parallax"
                className="object-cover scale-105"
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
            <div data-gsap-item>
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
            </div>

            <div data-gsap-item>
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
            </div>

            <div data-gsap-item>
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
            </div>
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
              const Icon = val.icon;
              return (
                <div
                  key={val.num}
                  data-gsap-item
                  className={`rounded-3xl ${val.bg} p-7 sm:p-9 transition duration-300 hover:-translate-y-1`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-xl ${val.iconBg} text-[#282b21]`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="text-xs font-medium text-[#7a7d75]">
                      {val.num}
                    </span>
                  </div>
                  <h3 className="mt-10 text-xl font-semibold text-[#282b21]">
                    {val.title}
                  </h3>
                  <p className="mt-2.5 max-w-md text-xs sm:text-sm leading-relaxed text-[#52564b]">
                    {val.desc}
                  </p>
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
          <div className="flex flex-col justify-between bg-[#f6bdab] p-8 sm:p-10 lg:col-span-5">
            <div className="flex items-center justify-between">
              <p className="eyebrow text-[#5c3e35]">
                ROOTED HERE. OPEN TO EVERYWHERE.
              </p>
              <ArrowSquare variant="blue" />
            </div>

            <div className="my-10">
              <span className="text-6xl font-bold tracking-tighter text-[#282b21] sm:text-7xl">
                a.
              </span>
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
              <Link
                href="/careers"
                className="aaralia-btn inline-flex items-center gap-3 rounded-full bg-[#282b21] px-5 py-3 text-xs font-medium text-white hover:bg-[#1a1d16]"
              >
                <span>Find your people</span>
                <ArrowSquare variant="glass" />
              </Link>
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
