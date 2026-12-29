"use client";

import React from "react";
import { ArrowSquare } from "./BrandLogo";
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

  return (
    <section className="px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
      <div
        data-gsap="fade-up"
        className="mx-auto max-w-[1320px] rounded-[28px] sm:rounded-[34px] bg-[#e5eacb] px-6 py-16 text-center sm:px-12 sm:py-24"
      >
        <p className="eyebrow text-[#525943]">{eyebrow}</p>
        <h2 className="display-section mx-auto mt-5 max-w-3xl text-4xl font-semibold text-[#282b21] sm:text-5xl lg:text-[62px]">
          {headingLine1}
          <br />
          {headingLine2}
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-sm sm:text-base text-[#4f5542]">
          {subtitle}
        </p>
        <button
          type="button"
          onClick={() => openDemoModal(modalTitle)}
          className="aaralia-btn mt-8 inline-flex items-center gap-3 rounded-full bg-[#282b21] px-7 py-3.5 text-sm font-medium text-white hover:bg-[#1a1d16]"
        >
          <span>{buttonLabel}</span>
          <ArrowSquare variant="glass" />
        </button>
      </div>
    </section>
  );
}
