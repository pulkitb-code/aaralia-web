"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, CheckCircle2 } from "lucide-react";
import { ArrowSquare } from "./BrandLogo";

interface DemoModalProps {
  open: boolean;
  contextTitle: string;
  onClose: () => void;
}

export function DemoModal({ open, contextTitle, onClose }: DemoModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [teamSize, setTeamSize] = useState("10–50 people");

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, company, teamSize, contextTitle }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(data.error ?? "Unable to submit request.");
      }
      setSubmitted(true);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setSubmitting(false);
    setErrorMsg(null);
    setName("");
    setEmail("");
    setCompany("");
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="demo-modal-title"
        >
          <div
            className="absolute inset-0 bg-[#1c1e18]/65 backdrop-blur-sm"
            onClick={handleResetAndClose}
          />
          <motion.div
            className="relative z-10 w-full max-w-lg rounded-3xl border border-[#dedfd4] bg-[#f7f7ef] p-6 sm:p-8 shadow-2xl"
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <button
              type="button"
              onClick={handleResetAndClose}
              aria-label="Close dialog"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-[#dedfd4] bg-[#f9f9f3] text-[#282b21] transition hover:bg-[#eaece1]"
            >
              <X className="h-4 w-4" />
            </button>

            {submitted ? (
              <div className="py-6 text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e5eacb] text-[#282b21]">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h3
                  id="demo-modal-title"
                  className="display-section text-2xl font-semibold text-[#282b21]"
                >
                  We&apos;ve got your note.
                </h3>
                <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-[#5c5f58]">
                  Thanks{name ? `, ${name}` : ""}. Someone from the Aaralia team
                  will reach out shortly to set up your walkthrough.
                </p>
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="aaralia-btn mt-6 inline-flex items-center gap-2 rounded-full bg-[#282b21] px-6 py-3 text-sm font-medium text-white"
                >
                  Back to Aaralia
                </button>
              </div>
            ) : (
              <div>
                <div className="eyebrow inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#e74b27]" />
                  <span className="text-[#5c5f58]">Aaralia Platform</span>
                </div>
                <h3
                  id="demo-modal-title"
                  className="display-section mt-2 text-2xl sm:text-3xl font-semibold text-[#282b21]"
                >
                  {contextTitle}
                </h3>
                <p className="mt-2 text-sm text-[#5c5f58]">
                  Tell us a little about your team and we&apos;ll tailor a calm,
                  practical walkthrough around your workflow.
                </p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block text-xs font-medium text-[#282b21]">
                      Full name
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Sameer Raj"
                        className="mt-1.5 w-full rounded-xl border border-[#dedfd4] bg-[#f9f9f3] px-3.5 py-2.5 text-sm text-[#282b21] outline-none focus:border-[#282b21]"
                      />
                    </label>
                    <label className="block text-xs font-medium text-[#282b21]">
                      Work email
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="mt-1.5 w-full rounded-xl border border-[#dedfd4] bg-[#f9f9f3] px-3.5 py-2.5 text-sm text-[#282b21] outline-none focus:border-[#282b21]"
                      />
                    </label>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block text-xs font-medium text-[#282b21]">
                      Company name
                      <input
                        type="text"
                        required
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Aaura Softwares"
                        className="mt-1.5 w-full rounded-xl border border-[#dedfd4] bg-[#f9f9f3] px-3.5 py-2.5 text-sm text-[#282b21] outline-none focus:border-[#282b21]"
                      />
                    </label>
                    <label className="block text-xs font-medium text-[#282b21]">
                      Team size
                      <select
                        value={teamSize}
                        onChange={(e) => setTeamSize(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#dedfd4] bg-[#f9f9f3] px-3.5 py-2.5 text-sm text-[#282b21] outline-none focus:border-[#282b21]"
                      >
                        <option>1–10 people</option>
                        <option>10–50 people</option>
                        <option>50–250 people</option>
                        <option>250+ people</option>
                      </select>
                    </label>
                  </div>

                  {errorMsg && (
                    <p className="rounded-xl bg-[#f6bdab]/40 px-3.5 py-2 text-xs font-medium text-[#9f2b12]">
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="aaralia-btn mt-2 flex w-full items-center justify-center gap-3 rounded-full bg-[#282b21] px-6 py-3.5 text-sm font-medium text-white hover:bg-[#1e2119] disabled:opacity-60"
                  >
                    <span>
                      {submitting ? "Sending request..." : "Request walkthrough"}
                    </span>
                    <ArrowSquare variant="glass" />
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
