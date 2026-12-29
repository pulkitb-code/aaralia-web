"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

interface VideoModalProps {
  open: boolean;
  title: string;
  src: string;
  onClose: () => void;
}

/**
 * Full-screen modal dialog that plays a walkthrough video in a 16:9 frame.
 */
export function VideoModal({ open, title, src, onClose }: VideoModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-modal-title"
        >
          <div
            className="absolute inset-0 bg-[#1c1e18]/75 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            className="relative z-10 w-full max-w-4xl overflow-hidden rounded-3xl border border-[#dedfd4] bg-[#f7f7ef] p-4 sm:p-6 shadow-2xl"
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mb-4 flex items-center justify-between gap-4 pr-1">
              <div>
                <div className="eyebrow inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#e74b27]" />
                  <span className="text-[#5c5f58]">Aaralia Walkthrough</span>
                </div>
                <h3
                  id="video-modal-title"
                  className="display-section mt-1 text-xl sm:text-2xl font-semibold text-[#282b21]"
                >
                  {title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close video dialog"
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#dedfd4] bg-[#f9f9f3] text-[#282b21] transition hover:bg-[#eaece1]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="aspect-video w-full overflow-hidden rounded-2xl border border-[#dedfd4] bg-[#1c1e18]">
              <video
                key={src}
                src={src}
                poster="/images/dashboard-admin.png"
                controls
                autoPlay
                playsInline
                preload="metadata"
                className="h-full w-full object-contain"
              >
                Your browser does not support the video tag.
              </video>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
