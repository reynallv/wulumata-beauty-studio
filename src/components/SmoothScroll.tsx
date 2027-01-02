"use client";
import React, { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, registerGsap } from "@/lib/gsap";

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    registerGsap();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: window.matchMedia("(min-width: 1025px)").matches,
      syncTouch: false,
    });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const onLenisScrollTo = (ev: Event) => {
      const target = (ev as CustomEvent<number>).detail ?? 0;
      lenis.scrollTo(target, { duration: 0.7, force: true });
    };
    window.addEventListener("lenis-scroll-to", onLenisScrollTo);

    let timer: ReturnType<typeof setTimeout> | null = null;
    const ro = new ResizeObserver(() => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => ScrollTrigger.refresh(), 120);
    });
    ro.observe(document.documentElement);
    return () => {
      window.removeEventListener("lenis-scroll-to", onLenisScrollTo);
      if (timer) clearTimeout(timer);
      ro.disconnect();
      gsap.ticker.remove(tick);
      lenis.off("scroll", ScrollTrigger.update);
      lenis.destroy();
    };
  }, []);
  return <>{children}</>;
}
