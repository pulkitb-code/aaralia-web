"use client";

import React from "react";
import Link from "next/link";
import { ArrowSquare, Eyebrow } from "@/components/BrandLogo";
import { PageAnimator } from "@/components/PageAnimator";

const TERMS_SECTIONS = [
  {
    num: "01",
    title: "Using Aaralia",
    body: "Aaralia is designed for organizations managing people, payroll, performance, and everyday operations. You are responsible for keeping your workspace credentials secure and ensuring authorized use by your team.",
  },
  {
    num: "02",
    title: "Your Data & Privacy",
    body: "Your organization retains full ownership of all employee records, documents, and operational data entered into Aaralia. We process data solely to deliver and improve your workspace experience.",
  },
  {
    num: "03",
    title: "Plans, Trials & Billing",
    body: "Every paid plan starts with a 14-day free trial. Subscriptions may be billed monthly or annually and can be adjusted or cancelled at any time before the next billing cycle.",
  },
  {
    num: "04",
    title: "Responsible Intelligence",
    body: "Aaralia's AI capabilities are built to assist human judgment—never replace it. Recommendations remain transparent and under your team's control.",
  },
];

export default function TermsPage() {
  return (
    <PageAnimator>
      <section className="px-4 pt-12 pb-16 sm:px-6 lg:px-10 lg:pt-18 lg:pb-24">
        <div className="mx-auto max-w-[920px]">
          <div data-gsap="hero-stagger">
            <Eyebrow>TERMS OF SERVICE</Eyebrow>
            <h1 className="display-hero mt-5 text-[42px] font-bold text-[#282b21] sm:text-[56px]">
              Clear terms for a{" "}
              <span className="text-[#e74b27]">trusted partnership.</span>
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#5c5f58] sm:text-base">
              Plain-language commitments on how Aaralia works, how your data is
              protected, and what you can expect from us.
            </p>
          </div>

          <div
            data-gsap="stagger-grid"
            className="mt-12 grid gap-5 sm:grid-cols-2"
          >
            {TERMS_SECTIONS.map((item) => (
              <div
                key={item.num}
                data-gsap-item
                className="aaralia-card rounded-3xl border border-[#dedfd4] bg-[#f9f9f3] p-7"
              >
                <p className="text-[11px] font-semibold tracking-[0.14em] text-[#8b8e83]">
                  {item.num}
                </p>
                <h2 className="mt-3 text-xl font-semibold text-[#282b21]">
                  {item.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5c5f58]">
                  {item.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/pricing"
              className="aaralia-btn inline-flex items-center gap-3 rounded-full bg-[#282b21] px-6 py-3 text-xs font-medium text-white hover:bg-[#1a1d16]"
            >
              <span>Back to Plans and Pricing</span>
              <ArrowSquare variant="glass" />
            </Link>
          </div>
        </div>
      </section>
    </PageAnimator>
  );
}
