"use client";

import React, { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";
import { ArrowSquare } from "./BrandLogo";
import { TextScramble } from "./EditorialAnimations";
import { MagneticWrap } from "./MotionPrimitives";
import { useUiModal } from "./SmoothScrollProvider";

interface CtaBannerProps {
  eyebrow?: string;
  headingLine1?: string;
  headingLine2?: string;
  subtitle?: string;
  buttonLabel?: string;
  modalTitle?: string;
}

export function CtaBanner({
  eyebrow = "YOUR NEXT CHAPTER STARTS HERE",
  headingLine1 = "Make room for",
  headingLine2 = "a better way to work.",
  subtitle = "Less friction. More connection. A whole new kind of workday.",
  buttonLabel = "Let's make it happen",
  modalTitle = "Book a personal walkthrough",
}: CtaBannerProps) {
  const { openDemoModal } = useUiModal();
  const prefersReduced = useReducedMotion();
  const bannerRef = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(-400);
  const my = useMotionValue(-400);

  const glow = useMotionTemplate`radial-gradient(520px circle at ${mx}px ${my}px, rgba(255, 255, 255, 0.48), transparent 72%)`;

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType === "touch") return;
    const rect = bannerRef.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set(e.clientX - rect.left);
    my.set(e.clientY - rect.top);
  };

  return (
    <section className="px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
      <div
        ref={bannerRef}
        data-gsap="fade-up"
        onPointerMove={handleMove}
        onPointerLeave={() => {
          mx.set(-400);
          my.set(-400);
        }}
        className="group relative mx-auto max-w-[1320px] overflow-hidden rounded-[28px] sm:rounded-[34px] bg-[#e5eacb] px-6 py-16 text-center sm:px-12 sm:py-24"
      >
        {/* Subtle cursor spotlight */}
        {!prefersReduced && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{ background: glow }}
          />
        )}

        {/* Ambient floating organic shapes */}
        <div
          aria-hidden="true"
          className="ambient-orb pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-[#dfefb1]/70 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="ambient-orb pointer-events-none absolute -bottom-20 -right-12 h-64 w-64 rounded-full bg-[#f6d7b9]/45 blur-2xl"
          style={{ animationDelay: "2.2s" }}
        />

        <div className="relative z-10">
          <p className="eyebrow text-[#525943]">
            <TextScramble text={eyebrow} />
          </p>
          <h2 className="display-section mx-auto mt-5 max-w-3xl text-4xl font-semibold text-[#282b21] sm:text-5xl lg:text-[62px]">
            {headingLine1}
            <br />
            {headingLine2}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm sm:text-base text-[#4f5542]">
            {subtitle}
          </p>
          <MagneticWrap strength={0.18} className="mt-8">
            <button
              type="button"
              onClick={() => openDemoModal(modalTitle)}
              className="aaralia-btn inline-flex items-center gap-3 rounded-full bg-[#282b21] px-7 py-3.5 text-sm font-medium text-white hover:bg-[#1a1d16]"
            >
              <span>{buttonLabel}</span>
              <ArrowSquare variant="glass" />
            </button>
          </MagneticWrap>
        </div>
      </div>
    </section>
  );
}
