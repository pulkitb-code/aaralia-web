"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

/**
 * Top hairline progress bar tied to page scroll position.
 */
export function ScrollProgressBar() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  if (prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-[#e74b27] via-[#e74b27] to-[#8da85d]"
      style={{ scaleX }}
    />
  );
}

/**
 * Subtle spring magnetic hover wrapper for buttons and interactive badges.
 */
export function MagneticWrap({
  children,
  strength = 0.22,
  className = "",
}: {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 320, damping: 24, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 320, damping: 24, mass: 0.4 });

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{ x: springX, y: springY }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Interactive card surface with cursor-tracking warm spotlight glow and optional subtle tilt.
 */
export function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(231, 75, 39, 0.09)",
  tilt = false,
  ...rest
}: React.HTMLAttributes<HTMLDivElement> & {
  spotlightColor?: string;
  tilt?: boolean;
}) {
  const prefersReduced = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  const smoothRotateX = useSpring(rotateX, { stiffness: 220, damping: 26 });
  const smoothRotateY = useSpring(rotateY, { stiffness: 220, damping: 26 });

  const background = useMotionTemplate`radial-gradient(420px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 75%)`;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType === "touch") return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    mouseX.set(px);
    mouseY.set(py);

    if (tilt) {
      const nx = (px / rect.width - 0.5) * 2;
      const ny = (py / rect.height - 0.5) * 2;
      rotateY.set(nx * 3.5);
      rotateX.set(-ny * 3.5);
    }
  };

  const handlePointerLeave = () => {
    mouseX.set(-300);
    mouseY.set(-300);
    if (tilt) {
      rotateX.set(0);
      rotateY.set(0);
    }
  };

  return (
    <motion.div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        tilt && !prefersReduced
          ? {
              rotateX: smoothRotateX,
              rotateY: smoothRotateY,
              transformPerspective: 1000,
            }
          : undefined
      }
      className={`relative overflow-hidden ${className}`}
      {...(rest as Record<string, unknown>)}
    >
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 hover:opacity-100"
          style={{ background }}
        />
      )}
      <div className="relative z-10 flex h-full flex-col justify-between">
        {children}
      </div>
    </motion.div>
  );
}

/**
 * Interactive 3D parallax showcase for the home hero mockup and floating pills.
 */
export function HeroParallaxShowcase({
  children,
}: {
  children: (layers: {
    frameRotateX: ReturnType<typeof useSpring>;
    frameRotateY: ReturnType<typeof useSpring>;
    floatOffsetX: ReturnType<typeof useSpring>;
    floatOffsetY: ReturnType<typeof useSpring>;
    backdropX: ReturnType<typeof useSpring>;
    backdropY: ReturnType<typeof useSpring>;
  }) => React.ReactNode;
}) {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const fx = useMotionValue(0);
  const fy = useMotionValue(0);
  const bx = useMotionValue(0);
  const by = useMotionValue(0);

  const frameRotateX = useSpring(rx, { stiffness: 160, damping: 24 });
  const frameRotateY = useSpring(ry, { stiffness: 160, damping: 24 });
  const floatOffsetX = useSpring(fx, { stiffness: 150, damping: 22 });
  const floatOffsetY = useSpring(fy, { stiffness: 150, damping: 22 });
  const backdropX = useSpring(bx, { stiffness: 110, damping: 26 });
  const backdropY = useSpring(by, { stiffness: 110, damping: 26 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType === "touch") return;
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

    rx.set(-ny * 5);
    ry.set(nx * 6);
    fx.set(nx * 14);
    fy.set(ny * 10);
    bx.set(-nx * 18);
    by.set(-ny * 14);
  };

  const handleLeave = () => {
    rx.set(0);
    ry.set(0);
    fx.set(0);
    fy.set(0);
    bx.set(0);
    by.set(0);
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className="relative"
      style={{ perspective: 1200 }}
    >
      {children({
        frameRotateX,
        frameRotateY,
        floatOffsetX,
        floatOffsetY,
        backdropX,
        backdropY,
      })}
    </div>
  );
}

/**
 * Scroll-driven 3D straighten + subtle scale for large product frames.
 */
export function ScrollPerspectiveFrame({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });

  const rotateX = useTransform(scrollYProgress, [0, 1], [7, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.96, 1]);

  return (
    <div ref={ref} style={{ perspective: 1200 }}>
      <motion.div
        style={prefersReduced ? undefined : { rotateX, scale }}
        className={className}
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Smooth rolling integer transition for pricing and metric toggles.
 */
export function AnimatedNumber({
  value,
  prefix = "",
  suffix = "",
  className = "",
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(value);
  const motionVal = useMotionValue(value);
  const spring = useSpring(motionVal, {
    stiffness: 180,
    damping: 26,
    mass: 0.7,
  });

  useEffect(() => {
    if (prefersReduced) {
      setDisplay(value);
      return;
    }
    motionVal.set(value);
  }, [value, motionVal, prefersReduced]);

  useEffect(() => {
    if (prefersReduced) return;
    const unsubscribe = spring.on("change", (latest) => {
      setDisplay(Math.round(latest));
    });
    return () => unsubscribe();
  }, [spring, prefersReduced]);

  return (
    <span className={className}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}
