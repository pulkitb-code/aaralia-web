"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function PageAnimator({ children }: { children: React.ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const revealed = new WeakSet<Element>();

    const ctx = gsap.context(() => {
      // 1. Immediate hero entrance stagger
      const heroGroups = root.querySelectorAll<HTMLElement>(
        '[data-gsap="hero-stagger"]'
      );
      heroGroups.forEach((group) => {
        gsap.from(group.children, {
          y: 24,
          opacity: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "all",
        });
      });

      const heroShowcases = root.querySelectorAll<HTMLElement>(
        '[data-gsap="hero-showcase"]'
      );
      heroShowcases.forEach((el) => {
        gsap.from(el, {
          y: 30,
          scale: 0.94,
          opacity: 0,
          duration: 0.9,
          delay: 0.14,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      });

      const barGroups = root.querySelectorAll<HTMLElement>(
        '[data-gsap="bar-grow"]'
      );
      barGroups.forEach((group) => {
        gsap.from(group.children, {
          scaleY: 0,
          transformOrigin: "bottom center",
          duration: 0.65,
          delay: 0.45,
          stagger: 0.05,
          ease: "power3.out",
          clearProps: "transform",
        });
      });

      const orbitPulses = root.querySelectorAll<HTMLElement>(
        '[data-gsap="orbit-pulse"]'
      );
      orbitPulses.forEach((el) => {
        gsap.to(el, {
          scale: 1.07,
          duration: 4.2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });

      // 2. Bulletproof scroll reveal helper (works with Lenis, anchor jumps, and programmatic scrollTo)
      const fadeUps = Array.from(
        root.querySelectorAll<HTMLElement>('[data-gsap="fade-up"]')
      );
      const grids = Array.from(
        root.querySelectorAll<HTMLElement>('[data-gsap="stagger-grid"]')
      );
      const clips = Array.from(
        root.querySelectorAll<HTMLElement>('[data-gsap="clip-reveal"]')
      );
      const counters = Array.from(
        root.querySelectorAll<HTMLElement>('[data-gsap="count-up"]')
      );

      // Prep elements below the fold cleanly
      const vh = window.innerHeight || 900;
      fadeUps.forEach((el) => {
        if (el.getBoundingClientRect().top > vh * 0.95) {
          gsap.set(el, { y: 26, opacity: 0 });
        }
      });
      grids.forEach((grid) => {
        if (grid.getBoundingClientRect().top > vh * 0.95) {
          const items = grid.querySelectorAll<HTMLElement>("[data-gsap-item]");
          if (items.length) gsap.set(items, { y: 26, opacity: 0 });
        }
      });
      clips.forEach((el) => {
        if (el.getBoundingClientRect().top > vh * 0.95) {
          gsap.set(el, {
            clipPath: "inset(8% 0% 8% 0% round 24px)",
            opacity: 0.65,
          });
        }
      });

      const triggerElement = (el: HTMLElement) => {
        if (revealed.has(el)) return;
        revealed.add(el);

        const kind = el.dataset.gsap;
        if (kind === "fade-up") {
          gsap.to(el, {
            y: 0,
            opacity: 1,
            duration: 0.72,
            ease: "power3.out",
            clearProps: "all",
          });
        } else if (kind === "stagger-grid") {
          const items = el.querySelectorAll<HTMLElement>("[data-gsap-item]");
          if (items.length) {
            gsap.to(items, {
              y: 0,
              opacity: 1,
              duration: 0.68,
              stagger: 0.08,
              ease: "power3.out",
              clearProps: "all",
            });
          }
        } else if (kind === "clip-reveal") {
          gsap.to(el, {
            clipPath: "inset(0% 0% 0% 0% round 24px)",
            opacity: 1,
            duration: 0.85,
            ease: "power3.out",
            clearProps: "clipPath,opacity",
          });
        } else if (kind === "count-up") {
          const target = Number(el.dataset.target ?? "0");
          const suffix = el.dataset.suffix ?? "";
          const pad = Number(el.dataset.pad ?? "0");
          const obj = { val: 0 };

          gsap.to(obj, {
            val: target,
            duration: 1.25,
            ease: "power2.out",
            onUpdate: () => {
              const rounded = Math.round(obj.val);
              const formatted =
                pad > 0 ? String(rounded).padStart(pad, "0") : String(rounded);
              el.textContent = `${formatted}${suffix}`;
            },
          });
        }
      };

      const targets = [...fadeUps, ...grids, ...clips, ...counters];

      const checkVisible = () => {
        const thresholdY = (window.innerHeight || 900) * 0.94;
        targets.forEach((el) => {
          if (revealed.has(el)) return;
          const rect = el.getBoundingClientRect();
          if (rect.top <= thresholdY) {
            triggerElement(el);
          }
        });
      };

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              triggerElement(entry.target as HTMLElement);
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.04, rootMargin: "0px 0px -40px 0px" }
      );

      targets.forEach((el) => observer.observe(el));
      window.addEventListener("scroll", checkVisible, { passive: true });
      // Initial pass for elements already above or in viewport
      requestAnimationFrame(checkVisible);

      // 3. Desktop-only ambient floating cards & subtle parallax
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const floaters = root.querySelectorAll<HTMLElement>(
          '[data-gsap="hero-float"]'
        );
        floaters.forEach((el, idx) => {
          gsap.to(el, {
            y: idx % 2 === 0 ? -7 : 7,
            duration: 2.8 + idx * 0.4,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
        });

        const parallaxItems = root.querySelectorAll<HTMLElement>(
          '[data-gsap="parallax"]'
        );
        parallaxItems.forEach((el) => {
          gsap.to(el, {
            y: -28,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
            },
          });
        });

        const tiltCleanupFns: Array<() => void> = [];
        const tiltFrames = root.querySelectorAll<HTMLElement>(
          '[data-gsap="tilt-3d"]'
        );
        tiltFrames.forEach((el) => {
          gsap.set(el, { transformPerspective: 1000 });
          const rotX = gsap.quickTo(el, "rotationX", {
            duration: 0.45,
            ease: "power2.out",
          });
          const rotY = gsap.quickTo(el, "rotationY", {
            duration: 0.45,
            ease: "power2.out",
          });

          const onMove = (e: MouseEvent) => {
            const rect = el.getBoundingClientRect();
            const px = (e.clientX - rect.left) / rect.width - 0.5;
            const py = (e.clientY - rect.top) / rect.height - 0.5;
            rotX(-py * 7);
            rotY(px * 9);
          };

          const onLeave = () => {
            rotX(0);
            rotY(0);
          };

          el.addEventListener("mousemove", onMove);
          el.addEventListener("mouseleave", onLeave);
          tiltCleanupFns.push(() => {
            el.removeEventListener("mousemove", onMove);
            el.removeEventListener("mouseleave", onLeave);
          });
        });

        return () => {
          tiltCleanupFns.forEach((fn) => fn());
        };
      });

      return () => {
        observer.disconnect();
        window.removeEventListener("scroll", checkVisible);
      };
    }, root);

    return () => ctx.revert();
  }, []);

  return <div ref={rootRef}>{children}</div>;
}
