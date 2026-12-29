"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

/**
 * Typewriter "writing words" animation with a smooth blinking caret.
 * Uses a clean non-jumping container and respects prefers-reduced-motion.
 */
export function TypewriterPhrase({
  words,
  className = "",
  caretColor = "#e74b27",
  typingSpeed = 72,
  deletingSpeed = 42,
  pauseMs = 2200,
}: {
  words: string[];
  className?: string;
  caretColor?: string;
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseMs?: number;
}) {
  const prefersReduced = useReducedMotion();
  const [wordIdx, setWordIdx] = useState(0);
  const [text, setText] = useState(words[0] ?? "");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (prefersReduced || words.length <= 1) {
      setText(words[0] ?? "");
      return;
    }

    const current = words[wordIdx % words.length];
    let timeout: number;

    if (!deleting && text === current) {
      timeout = window.setTimeout(() => setDeleting(true), pauseMs);
    } else if (deleting && text === "") {
      setDeleting(false);
      setWordIdx((i) => (i + 1) % words.length);
      return;
    } else {
      timeout = window.setTimeout(
        () => {
          setText((prev) =>
            deleting
              ? current.slice(0, Math.max(0, prev.length - 1))
              : current.slice(0, prev.length + 1)
          );
        },
        deleting ? deletingSpeed : typingSpeed
      );
    }

    return () => window.clearTimeout(timeout);
  }, [text, deleting, wordIdx, words, typingSpeed, deletingSpeed, pauseMs, prefersReduced]);

  return (
    <span className={`inline ${className}`}>
      <span>{text}</span>
      {!prefersReduced && (
        <motion.span
          aria-hidden="true"
          animate={{ opacity: [1, 1, 0, 0] }}
          transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }}
          style={{ backgroundColor: caretColor }}
          className="ml-[3px] inline-block h-[0.78em] w-[0.075em] rounded-full align-baseline translate-y-[0.04em]"
        />
      )}
    </span>
  );
}

/**
 * One-shot live streaming/typing text used when AI prompt scenarios change.
 */
export function StreamText({
  text,
  speedMs = 20,
  caretColor = "#dfefb1",
  className = "",
}: {
  text: string;
  speedMs?: number;
  caretColor?: string;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const [displayed, setDisplayed] = useState(prefersReduced ? text : "");

  useEffect(() => {
    if (prefersReduced) {
      setDisplayed(text);
      return;
    }
    setDisplayed("");
    let i = 0;
    const timer = window.setInterval(() => {
      i += 1;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) {
        window.clearInterval(timer);
      }
    }, speedMs);

    return () => window.clearInterval(timer);
  }, [text, speedMs, prefersReduced]);

  const done = displayed.length >= text.length;

  return (
    <span className={className}>
      {displayed}
      {!prefersReduced && !done && (
        <span
          aria-hidden="true"
          style={{ backgroundColor: caretColor }}
          className="ml-0.5 inline-block h-[0.95em] w-[2px] align-middle animate-pulse"
        />
      )}
    </span>
  );
}

/**
 * Hand-drawn SVG brush underline that literally draws itself under key text
 * on scroll-in and playfully redraws when hovered.
 */
export function HandDrawnUnderline({
  children,
  color = "#e74b27",
  className = "",
}: {
  children: React.ReactNode;
  color?: string;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [hoverKey, setHoverKey] = useState(0);

  return (
    <span
      ref={ref}
      onMouseEnter={() => {
        if (!prefersReduced) setHoverKey((k) => k + 1);
      }}
      className={`relative inline-block ${className}`}
    >
      <span className="relative z-10">{children}</span>
      <svg
        key={hoverKey}
        viewBox="0 0 320 22"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[0.12em] left-0 h-[0.26em] w-full overflow-visible"
      >
        <motion.path
          d="M3 15.5C68 5.2 195 2.5 317 12.2"
          stroke={color}
          strokeWidth="5"
          strokeLinecap="round"
          initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
          animate={inView || hoverKey > 0 ? { pathLength: 1 } : { pathLength: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
    </span>
  );
}

const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

/**
 * Tactile character-decode scramble hover effect for short uppercase eyebrows/labels.
 */
export function TextScramble({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(text);
  const frameRef = useRef<number | null>(null);

  const runScramble = () => {
    if (prefersReduced) return;
    if (frameRef.current) window.clearInterval(frameRef.current);

    let iteration = 0;
    frameRef.current = window.setInterval(() => {
      setDisplay(
        text
          .split("")
          .map((char, idx) => {
            if (!/[A-Za-z]/.test(char)) return char;
            if (idx < iteration) return char;
            return SCRAMBLE_CHARS[
              Math.floor(Math.random() * SCRAMBLE_CHARS.length)
            ];
          })
          .join("")
      );
      iteration += 0.65;
      if (iteration >= text.length) {
        if (frameRef.current) window.clearInterval(frameRef.current);
        setDisplay(text);
      }
    }, 24);
  };

  useEffect(() => {
    return () => {
      if (frameRef.current) window.clearInterval(frameRef.current);
    };
  }, []);

  return (
    <span
      onMouseEnter={runScramble}
      className={`inline-block cursor-default ${className}`}
    >
      {display}
    </span>
  );
}

/**
 * Editorial circular rotating text stamp (like a studio seal) that speeds up on hover.
 */
export function RotatingStamp({
  text = "BUILT IN INDIA · DESIGNED FOR EVERYWHERE · ",
  size = 128,
  color = "#282b21",
  className = "",
}: {
  text?: string;
  size?: number;
  color?: string;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const rawId = useId();
  const pathId = `stamp-path-${rawId.replace(/:/g, "")}`;

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 128 128"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      animate={prefersReduced ? undefined : { rotate: 360 }}
      transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
    >
      <defs>
        <path
          id={pathId}
          d="M 64, 64 m -49, 0 a 49,49 0 1,1 98,0 a 49,49 0 1,1 -98,0"
        />
      </defs>
      <text
        fill={color}
        fontSize="7.4"
        fontWeight="700"
        letterSpacing="1.65"
        textLength="294"
      >
        <textPath href={`#${pathId}`}>{text}</textPath>
      </text>
    </motion.svg>
  );
}

/**
 * Hover-animated sliding ink underline link.
 */
export function InkUnderline({
  children,
  className = "",
  lineColor = "#282b21",
}: {
  children: React.ReactNode;
  className?: string;
  lineColor?: string;
}) {
  return (
    <span className={`group/ink relative inline-flex items-center ${className}`}>
      <span>{children}</span>
      <span
        aria-hidden="true"
        style={{ backgroundColor: lineColor }}
        className="pointer-events-none absolute -bottom-0.5 left-0 h-[1.5px] w-full origin-left scale-x-0 transition-transform duration-300 ease-out group-hover/ink:scale-x-100"
      />
    </span>
  );
}
