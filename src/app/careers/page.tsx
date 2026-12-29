"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, ArrowLeftRight, ArrowUpRight, Sun } from "lucide-react";
import { ArrowSquare, Eyebrow } from "@/components/BrandLogo";
import { CtaBanner } from "@/components/CtaBanner";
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

const PERKS = [
  {
    title: "Work, your way.",
    desc: "Hybrid by design, with focused time and intentional collaboration.",
    bg: "bg-[#e5eacb]",
    iconBg: "bg-[#8aa4c2]",
    iconColor: "text-white",
    icon: ArrowLeftRight,
  },
  {
    title: "You're covered.",
    desc: "Comprehensive medical support for you and the people who matter to you.",
    bg: "bg-[#f0dfd4]",
    iconBg: "bg-transparent",
    iconColor: "text-[#282b21]",
    icon: Heart,
  },
  {
    title: "Keep becoming.",
    desc: "A generous learning budget and room to stretch into your next chapter.",
    bg: "bg-[#e4e6ef]",
    iconBg: "bg-[#8aa4c2]",
    iconColor: "text-white",
    icon: ArrowUpRight,
  },
  {
    title: "Time to switch off.",
    desc: "Thoughtful leave, flexible holidays, and a culture that respects rest.",
    bg: "bg-[#f1e8c9]",
    iconBg: "bg-transparent",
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
  },
  {
    id: "fse",
    team: "Engineering",
    title: "Full-stack Engineer",
    meta: "Dubai · Hybrid",
    summary:
      "Build resilient, fast TypeScript and Next.js product surfaces paired with clean, well-modeled APIs across our unified data graph.",
  },
  {
    id: "pp",
    team: "People",
    title: "People Partner",
    meta: "Dubai · On-site",
    summary:
      "Help our growing team thrive from day one—owning onboarding, hiring partnerships, and thoughtful manager enablement.",
  },
  {
    id: "csl",
    team: "Growth",
    title: "Customer Success Lead",
    meta: "Remote · MENA",
    summary:
      "Guide forward-thinking organizations onto Aaralia, turning early rollouts into long-term customer advocacy.",
  },
];

const TEAM_FILTERS = ["All teams", "Product", "Engineering", "People", "Growth"];

export default function CareersPage() {
  const { openDemoModal } = useUiModal();
  const [selectedTeam, setSelectedTeam] = useState("All teams");
  const [expandedRoleId, setExpandedRoleId] = useState<string | null>(null);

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
            <Eyebrow>CAREERS / A LITTLE DIFFERENT HERE</Eyebrow>
            <h1 className="display-hero mt-5 text-[44px] font-bold text-[#282b21] sm:text-[62px] lg:text-[74px]">
              Big ideas.
              <br />
              Good humans.
              <br />
              <span className="text-[#e74b27]">Your kind of place.</span>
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
            <a
              href="#open-roles"
              className="aaralia-btn mt-6 inline-flex w-fit items-center gap-3 rounded-full bg-[#282b21] px-5 py-3 text-xs font-medium text-white hover:bg-[#1a1d16]"
            >
              <span>Find your next chapter</span>
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#dfefb1] text-[11px] font-bold text-[#282b21]">
                {OPEN_ROLES.length}
              </span>
              <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </section>

      {/* ASYMMETRIC PHOTO + BELONGING NOTE */}
      <section className="px-4 pb-16 sm:px-6 lg:px-10 lg:pb-24">
        <div className="mx-auto grid max-w-[1320px] gap-6 lg:grid-cols-12">
          <div
            data-gsap="clip-reveal"
            className="overflow-hidden rounded-3xl border border-[#dedfd4] bg-[#f9f9f3] lg:col-span-8"
          >
            <div className="relative h-[260px] w-full overflow-hidden sm:h-[340px] lg:h-[380px]">
              <Image
                src="/images/team-office.jpg"
                alt="Aaralia team working together"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 66vw"
                data-gsap="parallax"
                className="object-cover scale-105"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 px-6 py-4 text-xs text-[#5c5f58]">
              <span>Different minds. One shared mission.</span>
              <a
                href="#way-of-working"
                className="group inline-flex items-center gap-2 font-medium text-[#282b21]"
              >
                <span>Life at Aaralia</span>
                <ArrowSquare variant="blue" />
              </a>
            </div>
          </div>

          <div
            data-gsap="fade-up"
            className="flex flex-col justify-between rounded-3xl bg-[#e5eacb] p-8 sm:p-10 lg:col-span-4 min-h-[340px]"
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
          </div>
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
            className="divide-y divide-[#42463e] lg:col-span-7"
          >
            {PRINCIPLES.map((item) => (
              <div
                key={item.num}
                data-gsap-item
                className="flex items-start gap-6 py-6 first:pt-0 last:pb-0"
              >
                <span className="mt-1 text-xs font-semibold text-[#dfefb1]">
                  {item.num}
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-[#f7f6e9]">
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
            className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {PERKS.map((perk) => {
              const Icon = perk.icon;
              return (
                <div
                  key={perk.title}
                  data-gsap-item
                  className={`flex flex-col justify-between rounded-3xl ${perk.bg} p-7 min-h-[240px] transition duration-300 hover:-translate-y-1`}
                >
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-xl ${perk.iconBg} ${perk.iconColor}`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="mt-10">
                    <h3 className="text-base font-semibold text-[#282b21]">
                      {perk.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#4f5542]">
                      {perk.desc}
                    </p>
                  </div>
                </div>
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

            {/* Filter Pills */}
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
                    className={`inline-flex items-center gap-3 rounded-full px-4 py-2 text-xs font-medium transition ${
                      active
                        ? "bg-[#282b21] text-white"
                        : "text-[#5c5f58] hover:bg-[#e1e3d7] hover:text-[#282b21]"
                    }`}
                  >
                    <span>{team}</span>
                    <span
                      className={`text-[11px] ${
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

            <div className="space-y-4">
              <AnimatePresence mode="popLayout">
                {visibleRoles.map((role) => {
                  const isOpen = expandedRoleId === role.id;
                  return (
                    <motion.div
                      key={role.id}
                      layout
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.22 }}
                      className="rounded-3xl border border-[#dedfd4] bg-[#f9f9f3] p-6 sm:p-7"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedRoleId(isOpen ? null : role.id)
                        }
                        className="group flex w-full items-center justify-between gap-4 text-left"
                      >
                        <div>
                          <span className="inline-block rounded-full border border-[#dedfd4] bg-white px-3 py-1 text-[11px] font-medium text-[#5c5f58]">
                            {role.team}
                          </span>
                          <h3 className="mt-3 text-lg font-semibold text-[#282b21] sm:text-xl">
                            {role.title}
                          </h3>
                          <p className="mt-1 text-xs text-[#5c5f58]">
                            {role.meta} · View opportunity
                          </p>
                        </div>
                        <ArrowSquare variant="blue" />
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.22 }}
                            className="overflow-hidden"
                          >
                            <div className="mt-5 border-t border-[#e5e6dc] pt-4">
                              <p className="text-sm leading-relaxed text-[#5c5f58]">
                                {role.summary}
                              </p>
                              <button
                                type="button"
                                onClick={() =>
                                  openDemoModal(`Apply: ${role.title}`)
                                }
                                className="aaralia-btn mt-4 inline-flex items-center gap-3 rounded-full bg-[#282b21] px-5 py-2.5 text-xs font-medium text-white"
                              >
                                <span>Introduce yourself</span>
                                <ArrowSquare variant="glass" />
                              </button>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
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
                className="inline-flex items-center gap-1.5 font-medium text-[#282b21] underline decoration-[#b8bbb0] underline-offset-4 hover:decoration-[#282b21]"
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
