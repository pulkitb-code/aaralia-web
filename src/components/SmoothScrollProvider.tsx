"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DemoModal } from "./DemoModal";
import { VideoModal } from "./VideoModal";

gsap.registerPlugin(ScrollTrigger);

interface UiContextValue {
  openDemoModal: (title?: string) => void;
  openVideoModal: (title?: string, src?: string) => void;
}

const UiContext = createContext<UiContextValue>({
  openDemoModal: () => {},
  openVideoModal: () => {},
});

export function useUiModal() {
  return useContext(UiContext);
}

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState("Book a demo with Aaralia");
  const [videoOpen, setVideoOpen] = useState(false);
  const [videoTitle, setVideoTitle] = useState("See how Aaralia works");
  const [videoSrc, setVideoSrc] = useState("/videos/how-it-works.mp4");

  const openDemoModal = (title?: string) => {
    setModalTitle(title ?? "Book a demo with Aaralia");
    setModalOpen(true);
  };

  const openVideoModal = (title?: string, src?: string) => {
    setVideoTitle(title ?? "See how Aaralia works");
    setVideoSrc(src ?? "/videos/how-it-works.mp4");
    setVideoOpen(true);
  };

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const update = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(update);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    const id = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  return (
    <UiContext.Provider value={{ openDemoModal, openVideoModal }}>
      {children}
      <DemoModal
        open={modalOpen}
        contextTitle={modalTitle}
        onClose={() => setModalOpen(false)}
      />
      <VideoModal
        open={videoOpen}
        title={videoTitle}
        src={videoSrc}
        onClose={() => setVideoOpen(false)}
      />
    </UiContext.Provider>
  );
}
