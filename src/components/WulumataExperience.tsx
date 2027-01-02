"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Instagram,
  MapPin,
  Menu,
  MessageCircle,
  Star,
  X,
} from "lucide-react";
import { gsap, ScrollTrigger, registerGsap } from "@/lib/gsap";
import { STUDIO_INFO, STUDIO_MODES, StudioModeId } from "@/data/modes";
import {
  DummyChatbot,
  ModeBottomSheet,
  ModernFooter,
  ModernNavbar,
  useThemeAndLang,
} from "./StudioWidgets";
import { RichSections } from "./RichSections";

const CHAPTERS = [
  { id: "ch1", label: "Mode", targetProgress: 0.02 },
  { id: "ch2", label: "The Craft", targetProgress: 0.28 },
  { id: "ch3", label: "Sensory", targetProgress: 0.50 },
  { id: "ch4", label: "Details", targetProgress: 0.72 },
  { id: "ch5", label: "Make It Yours", targetProgress: 0.94 },
] as const;

export function WulumataExperience() {
  const [modeId, setModeId] = useState<StudioModeId>("lash");
  const [activeChapter, setActiveChapter] = useState<number>(0);
  const [selectedHotspotId, setSelectedHotspotId] = useState<string>(STUDIO_MODES[0].hotspots[0].id);
  const [selectedOptionId, setSelectedOptionId] = useState<string>(STUDIO_MODES[0].options[0].id);
  const [preferredDay, setPreferredDay] = useState("Weekday (Senin – Jumat)");
  const [preferredTime, setPreferredTime] = useState("Siang (13:00 – 16:00)");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const { dark, toggleDark, lang, toggleLang } = useThemeAndLang();

  // Interactive 3D turn state for Chapter 4 ("Turn it. Look closer.")
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const dragRef = useRef({ active: false, startX: 0, startY: 0, baseRx: 0, baseRy: 0 });

  // Refs for the 520vh Pinned Desktop Stage
  const runwayRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const waveCanvasRef = useRef<HTMLCanvasElement>(null);
  const warmWashRef = useRef<HTMLDivElement>(null);
  const centerpieceRef = useRef<HTMLDivElement>(null);
  const ch1Ref = useRef<HTMLDivElement>(null);
  const ch2LeftRef = useRef<HTMLDivElement>(null);
  const ch2RightRef = useRef<HTMLDListElement>(null);
  const ch3Ref = useRef<HTMLDivElement>(null);
  const ch4Ref = useRef<HTMLDivElement>(null);
  const ch5Ref = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLElement>(null);

  const modeIndex = useMemo(
    () => Math.max(0, STUDIO_MODES.findIndex((m) => m.id === modeId)),
    [modeId]
  );
  const mode = STUDIO_MODES[modeIndex];

  const handleSelectMode = (nextId: StudioModeId) => {
    setModeId(nextId);
    window.dispatchEvent(new CustomEvent("lenis-scroll-to", { detail: 0 }));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Sync mode CSS custom properties & punchy transition on switch
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--mode-accent", mode.accent);
    root.style.setProperty("--mode-accent-soft", mode.accentSoft);
    root.style.setProperty("--mode-wash-start", mode.washStart);
    root.style.setProperty("--mode-wash-end", mode.washEnd);

    setSelectedOptionId(mode.options[0].id);
    setSelectedHotspotId(mode.hotspots[0].id);
    setTilt({ rx: 0, ry: 0 });

    if (centerpieceRef.current) {
      gsap.fromTo(
        centerpieceRef.current,
        { scale: 0.92, opacity: 0.55 },
        { scale: 1, opacity: 1, duration: 0.55, ease: "power3.out", overwrite: "auto" }
      );
    }
  }, [mode]);

  // Subtle flowing ambient wave lines canvas (#waves from mode.calmtechpro.com)
  useEffect(() => {
    const canvas = waveCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let phase = 0;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      phase += 0.008;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = mode.accent;
      ctx.globalAlpha = 0.09;
      ctx.lineWidth = 1.25;

      for (let l = 0; l < 4; l++) {
        ctx.beginPath();
        const baseY = h * (0.28 + l * 0.15);
        for (let x = 0; x <= w; x += 28) {
          const y =
            baseY +
            Math.sin(x * 0.0032 + phase + l * 0.9) * (24 + l * 8) +
            Math.cos(x * 0.0018 - phase * 0.7) * 14;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      rafId = requestAnimationFrame(draw);
    };
    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [mode.accent]);

  // EXACT mode.calmtechpro.com 5-Chapter Scrubbed Pinned Stage Choreography (Desktop >= 1025px)
  useEffect(() => {
    registerGsap();
    const runway = runwayRef.current;
    const centerpiece = centerpieceRef.current;
    if (!runway || !centerpiece) return;

    const mm = gsap.matchMedia();

    // Desktop (>=1025px): horizontal centerpiece glide across 5 chapters
    mm.add("(min-width: 1025px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.set(centerpiece, { xPercent: 52, yPercent: 0, scale: 1.0, rotateZ: 0 });
      gsap.set(ch1Ref.current, { opacity: 1, y: 0, pointerEvents: "auto" });
      gsap.set([ch2LeftRef.current, ch2RightRef.current, ch3Ref.current, ch4Ref.current, ch5Ref.current], {
        opacity: 0,
        y: 36,
        pointerEvents: "none",
      });
      gsap.set(warmWashRef.current, { opacity: 0 });
      gsap.set(railRef.current, { opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: runway,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.65,
          invalidateOnRefresh: true,
          onUpdate(self) {
            const p = self.progress;
            if (p < 0.17) setActiveChapter(0);
            else if (p < 0.40) setActiveChapter(1);
            else if (p < 0.62) setActiveChapter(2);
            else if (p < 0.83) setActiveChapter(3);
            else setActiveChapter(4);
          },
        },
      });

      tl.to(ch1Ref.current, { opacity: 0, y: -28, pointerEvents: "none", duration: 0.12, ease: "power2.in" }, 0.06)
        .to(railRef.current, { opacity: 1, duration: 0.08 }, 0.10)
        .to(centerpiece, { xPercent: 0, scale: 0.88, rotateZ: -1.5, duration: 0.16, ease: "power2.inOut" }, 0.08)
        .to(ch2LeftRef.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.10, ease: "power3.out" }, 0.18)
        .to(ch2RightRef.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.10, ease: "power3.out" }, 0.20)
        .to([ch2LeftRef.current, ch2RightRef.current], { opacity: 0, y: -28, pointerEvents: "none", duration: 0.09, ease: "power2.in" }, 0.36)
        .to(centerpiece, { xPercent: 48, scale: 1.08, rotateZ: 1.8, duration: 0.14, ease: "power2.inOut" }, 0.37)
        .to(warmWashRef.current, { opacity: 1, duration: 0.12 }, 0.39)
        .to(ch3Ref.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.10, ease: "power3.out" }, 0.42)
        .to(ch3Ref.current, { opacity: 0, y: -28, pointerEvents: "none", duration: 0.09, ease: "power2.in" }, 0.58)
        .to(warmWashRef.current, { opacity: 0.3, duration: 0.10 }, 0.58)
        .to(centerpiece, { xPercent: 34, scale: 1.0, rotateZ: 0, duration: 0.14, ease: "power2.inOut" }, 0.59)
        .to(ch4Ref.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.10, ease: "power3.out" }, 0.64)
        .to(ch4Ref.current, { opacity: 0, y: -28, pointerEvents: "none", duration: 0.09, ease: "power2.in" }, 0.80)
        .to(centerpiece, { xPercent: -52, scale: 0.92, rotateZ: -1, duration: 0.14, ease: "power2.inOut" }, 0.81)
        .to(ch5Ref.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.10, ease: "power3.out" }, 0.85)
        .to(centerpiece, { duration: 0.06 }, 0.94);

      return () => {
        tl.kill();
        gsap.set([centerpiece, ch1Ref.current, ch2LeftRef.current, ch2RightRef.current, ch3Ref.current, ch4Ref.current, ch5Ref.current, warmWashRef.current, railRef.current], { clearProps: "all" });
      };
    });

    // Mobile & Tablet (<1025px): exact mode.calmtechpro.com mobile pinned 5-chapter choreography!
    mm.add("(max-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.set(centerpiece, { xPercent: 0, yPercent: 46, scale: 0.72, rotateZ: 0, opacity: 0.95 });
      gsap.set(ch1Ref.current, { opacity: 1, y: 0, pointerEvents: "auto" });
      gsap.set([ch2LeftRef.current, ch2RightRef.current, ch3Ref.current, ch4Ref.current, ch5Ref.current], {
        opacity: 0,
        y: 26,
        pointerEvents: "none",
      });
      gsap.set(warmWashRef.current, { opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: runway,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.5,
          invalidateOnRefresh: true,
          onUpdate(self) {
            const p = self.progress;
            if (p < 0.17) setActiveChapter(0);
            else if (p < 0.40) setActiveChapter(1);
            else if (p < 0.62) setActiveChapter(2);
            else if (p < 0.83) setActiveChapter(3);
            else setActiveChapter(4);
          },
        },
      });

      // Ch1 -> Ch2: Visual glides up into center between top heading & bottom 2x2 specs
      tl.to(ch1Ref.current, { opacity: 0, y: -22, pointerEvents: "none", duration: 0.11, ease: "power2.in" }, 0.06)
        .to(centerpiece, { yPercent: -2, scale: 0.74, rotateZ: -2, duration: 0.15, ease: "power2.inOut" }, 0.08)
        .to(ch2LeftRef.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.10, ease: "power3.out" }, 0.18)
        .to(ch2RightRef.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.10, ease: "power3.out" }, 0.20)
        .to([ch2LeftRef.current, ch2RightRef.current], { opacity: 0, y: -20, pointerEvents: "none", duration: 0.09, ease: "power2.in" }, 0.36)

        // Ch2 -> Ch3: Visual zooms macro in background, warm wash surges, sensory copy & pills rise
        .to(centerpiece, { yPercent: 4, scale: 0.96, rotateZ: 2, opacity: 0.42, duration: 0.14, ease: "power2.inOut" }, 0.37)
        .to(warmWashRef.current, { opacity: 1, duration: 0.12 }, 0.39)
        .to(ch3Ref.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.10, ease: "power3.out" }, 0.42)
        .to(ch3Ref.current, { opacity: 0, y: -20, pointerEvents: "none", duration: 0.09, ease: "power2.in" }, 0.58)
        .to(warmWashRef.current, { opacity: 0.25, duration: 0.10 }, 0.58)

        // Ch3 -> Ch4: Visual returns crisp in center for tap-to-inspect hotspots
        .to(centerpiece, { yPercent: -4, scale: 0.80, rotateZ: 0, opacity: 1, duration: 0.14, ease: "power2.inOut" }, 0.59)
        .to(ch4Ref.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.10, ease: "power3.out" }, 0.64)
        .to(ch4Ref.current, { opacity: 0, y: -20, pointerEvents: "none", duration: 0.09, ease: "power2.in" }, 0.80)

        // Ch4 -> Ch5: Visual softly recedes upward while Booking card rises cleanly from bottom
        .to(centerpiece, { yPercent: -34, scale: 0.64, opacity: 0.35, duration: 0.14, ease: "power2.inOut" }, 0.81)
        .to(ch5Ref.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.10, ease: "power3.out" }, 0.85)
        .to(centerpiece, { duration: 0.06 }, 0.94);

      return () => {
        tl.kill();
        gsap.set([centerpiece, ch1Ref.current, ch2LeftRef.current, ch2RightRef.current, ch3Ref.current, ch4Ref.current, ch5Ref.current, warmWashRef.current], { clearProps: "all" });
      };
    });

    return () => mm.revert();
  }, []);

  const activeHotspot =
    mode.hotspots.find((h) => h.id === selectedHotspotId) ?? mode.hotspots[0];
  const selectedOption =
    mode.options.find((o) => o.id === selectedOptionId) ?? mode.options[0];

  const whatsappBookingUrl = useMemo(() => {
    const msg = `Halo Wulumata Beauty Studio, saya ingin reservasi ${mode.modeName} — ${selectedOption.label} (${selectedOption.duration}). Jadwal pilihan: ${preferredDay}, ${preferredTime}.`;
    return `${STUDIO_INFO.whatsappHref}?text=${encodeURIComponent(msg)}`;
  }, [mode.modeName, selectedOption, preferredDay, preferredTime]);

  const jumpToChapter = (targetProgress: number) => {
    setMobileMenuOpen(false);
    const runway = runwayRef.current;
    if (!runway) return;
    const top = runway.offsetTop;
    const scrollDist = runway.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + scrollDist * targetProgress, behavior: "smooth" });
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const nudgeTurn = (deltaY: number) => {
    setTilt((prev) => ({
      rx: prev.rx,
      ry: Math.max(-22, Math.min(22, prev.ry + deltaY)),
    }));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      baseRx: tilt.rx,
      baseRy: tilt.ry,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    setTilt({
      rx: Math.max(-14, Math.min(14, dragRef.current.baseRx - dy * 0.14)),
      ry: Math.max(-22, Math.min(22, dragRef.current.baseRy + dx * 0.18)),
    });
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
  };

  // Compact specs for Chapter 2 right column (#specs2)
  const modeSpecs = useMemo(() => {
    if (mode.id === "lash") {
      return [
        { k: "Duration", v: "90–120 MIN" },
        { k: "Retention", v: "4–6 WEEKS" },
        { k: "Fiber Weight", v: "0.05 MM" },
        { k: "Finish", v: "MATTE SILK" },
      ];
    }
    if (mode.id === "brow") {
      return [
        { k: "Duration", v: "45–60 MIN" },
        { k: "Retention", v: "5–7 WEEKS" },
        { k: "Formula", v: "KERATIN" },
        { k: "Finish", v: "FEATHERY" },
      ];
    }
    if (mode.id === "nail") {
      return [
        { k: "Duration", v: "60–120 MIN" },
        { k: "Retention", v: "3–5 WEEKS" },
        { k: "Prep", v: "DRY CUTICLE" },
        { k: "Finish", v: "GLASS GEL" },
      ];
    }
    return [
      { k: "Duration", v: "60–90 MIN" },
      { k: "Retention", v: "6–8 WEEKS" },
      { k: "Technique", v: "OWN LASH" },
      { k: "Studio", v: "LIPPO CIKARANG" },
    ];
  }, [mode.id]);

  return (
    <div className="relative min-h-screen">
      {/* MODERN FLOATING GLASS NAVBAR */}
      <ModernNavbar
        brandName={STUDIO_INFO.shortName}
        locationBadge="The Hive Uptown · Lippo Cikarang"
        accent={mode.accent}
        modes={STUDIO_MODES.map((m) => ({ id: m.id, label: m.shortName, accent: m.accent }))}
        activeModeId={mode.id}
        onSelectMode={(id) => handleSelectMode(id as StudioModeId)}
        onOpenMobileSheet={() => setSheetOpen(true)}
        dark={dark}
        onToggleDark={toggleDark}
        lang={lang}
        onToggleLang={toggleLang}
        ctaLabel={lang === "id" ? `Book · ${mode.shortName}` : `Book · ${mode.shortName}`}
        onCtaClick={() => jumpToChapter(0.94)}
      />

      {/* ================================================================= */}
      {/* UNIFIED MOBILE + DESKTOP 5-CHAPTER PINNED SCROLL STAGE            */}
      {/* ================================================================= */}
      <div id="top" ref={runwayRef} className="relative h-[460vh] lg:h-[520vh]">
        <div
          ref={stageRef}
          className="mode-stage-bg sticky top-0 h-[100svh] w-full overflow-hidden"
        >
          {/* Ambient lighting layers + flowing wave canvas */}
          <div className="mode-stage-spot pointer-events-none absolute inset-0" />
          <div
            ref={warmWashRef}
            className="pointer-events-none absolute inset-0"
            style={{
              background: `radial-gradient(60% 75% at 64% 48%, ${mode.accentSoft} 0%, transparent 72%)`,
            }}
          />
          <canvas
            ref={waveCanvasRef}
            className="pointer-events-none absolute inset-0 h-full w-full"
          />
          <div className="mode-stage-vig pointer-events-none absolute inset-0" />

          {/* RIGHT VERTICAL CHAPTER RAIL (#rail) */}
          <aside
            ref={railRef}
            aria-label="Chapters"
            className="absolute right-7 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-2 lg:flex"
          >
            {CHAPTERS.map((ch, idx) => {
              const on = idx === activeChapter;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => jumpToChapter(ch.targetProgress)}
                  className="group flex h-7 items-center justify-end gap-3 cursor-pointer"
                >
                  <span
                    className={`font-mono text-[11px] font-semibold uppercase tracking-[0.14em] transition-all ${
                      on
                        ? "opacity-100 translate-x-0 text-ink"
                        : "opacity-0 translate-x-1.5 text-ink-soft group-hover:opacity-100 group-hover:translate-x-0"
                    }`}
                  >
                    {ch.label}
                  </span>
                  <i
                    className={`block h-2 w-2 rounded-full transition-all ${
                      on ? "scale-150 mode-accent-bg" : "bg-ink/25 group-hover:bg-ink/55"
                    }`}
                  />
                </button>
              );
            })}
          </aside>

          {/* FLOATING CENTERPIECE VISUAL (Responsive across mobile & desktop!) */}
          <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
            <div
              ref={centerpieceRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="pointer-events-auto relative w-[min(68vw,280px)] select-none cursor-grab active:cursor-grabbing lg:w-[min(30vw,410px)]"
              style={{ perspective: "1200px" }}
            >
              <div
                className="relative overflow-hidden rounded-[30px] border border-ink/12 bg-ivory shadow-[0_32px_80px_-20px_rgba(20,14,10,0.28)] transition-transform duration-150 ease-out"
                style={{
                  transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                }}
              >
                <div className="aspect-[3/4] w-full overflow-hidden">
                  <img
                    src={mode.image}
                    alt={mode.imageAlt}
                    draggable={false}
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* Floating white pill hotspots (.hs) visible in Chapter 4 */}
                {mode.hotspots.map((spot) => {
                  const isSelected = spot.id === activeHotspot.id;
                  const showHs = activeChapter === 3;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      data-active={isSelected}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedHotspotId(spot.id);
                      }}
                      style={{
                        left: `${spot.x}%`,
                        top: `${spot.y}%`,
                        opacity: showHs ? 1 : 0,
                        visibility: showHs ? "visible" : "hidden",
                      }}
                      className="hs-pill cursor-pointer"
                    >
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: isSelected ? "#FBF8F3" : mode.accent }}
                      />
                      <span>{spot.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* --------------------------------------------------------------- */}
          {/* CHAPTER 1: HERO (Responsive mobile top / desktop left)          */}
          {/* --------------------------------------------------------------- */}
          <div
            ref={ch1Ref}
            className="absolute inset-x-5 top-20 z-30 lg:inset-x-auto lg:left-[clamp(24px,5.6vw,94px)] lg:top-[clamp(112px,16vh,170px)] lg:w-[min(45vw,640px)]"
          >
            {/* Hardware Mode Switcher (.msw) on Desktop — Mobile uses top Switch Mode pill + Bottom Sheet */}
            <div className="mb-12 hidden lg:block">
              <div
                className="msw"
                role="radiogroup"
                aria-label="Choose your mode"
                style={{ "--at": modeIndex } as React.CSSProperties}
              >
                <div className="msw-knob" aria-hidden="true" />
                {STUDIO_MODES.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    role="radio"
                    aria-checked={m.id === mode.id}
                    onClick={() => handleSelectMode(m.id)}
                    className="msw-btn"
                  >
                    <i style={{ backgroundColor: m.accent }} />
                    <b>{m.shortName}</b>
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-3 inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-soft">
              <Star className="h-3.5 w-3.5 fill-current mode-accent-text" />
              <span>
                5.0 ({STUDIO_INFO.reviewCount} Reviews) · Lippo Cikarang
              </span>
            </div>

            <h1 className="font-display text-[clamp(34px,9vw,86px)] font-extrabold uppercase leading-[0.92] tracking-[-0.04em] text-ink lg:text-[clamp(48px,5.4vw,86px)]">
              {mode.modeName}.
              <span className="mt-1.5 block mode-accent-text">
                {mode.tagline}
              </span>
            </h1>

            <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-soft sm:text-base lg:mt-5">
              {mode.heroSummary}
            </p>

            <div className="mt-5 flex items-center gap-4 lg:mt-7">
              <button
                type="button"
                onClick={() => jumpToChapter(0.28)}
                className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-bold text-ivory mode-accent-bg transition-opacity hover:opacity-90 sm:px-6 sm:py-3.5 sm:text-sm cursor-pointer"
              >
                <span>Discover {mode.modeName}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <span className="hidden font-mono text-xs uppercase tracking-[0.16em] text-ink-soft sm:inline">
                Scroll to explore ↓
              </span>
            </div>
          </div>

          {/* --------------------------------------------------------------- */}
          {/* CHAPTER 2: THE CRAFT (Mobile Top+Bottom / Desktop 3-Column)     */}
          {/* --------------------------------------------------------------- */}
          <div
            ref={ch2LeftRef}
            className="absolute inset-x-5 top-20 z-30 lg:inset-x-auto lg:left-[clamp(24px,5.6vw,94px)] lg:top-1/2 lg:w-[min(29vw,430px)] lg:-translate-y-1/2"
          >
            <p className="ch-eyebrow">02 · The Craft</p>
            <h2 className="mt-2 font-display text-[clamp(28px,7.2vw,64px)] font-extrabold uppercase leading-[0.95] tracking-[-0.04em] text-ink lg:mt-3 lg:text-[clamp(38px,4vw,64px)]">
              Built for weightless precision.
            </h2>
            <p className="mt-3 hidden text-base leading-relaxed text-ink-soft lg:block">
              {mode.facts.technique}. {mode.facts.careNote}.
            </p>
          </div>

          <dl
            ref={ch2RightRef}
            className="absolute inset-x-5 bottom-5 z-30 m-0 grid grid-cols-2 gap-x-5 rounded-2xl bg-ivory/85 p-4 backdrop-blur-md lg:inset-x-auto lg:bottom-auto lg:right-[clamp(76px,7vw,120px)] lg:top-1/2 lg:block lg:w-[min(21vw,310px)] lg:-translate-y-1/2 lg:rounded-none lg:bg-transparent lg:p-0 lg:backdrop-blur-none"
          >
            {modeSpecs.map((sp, i) => (
              <div
                key={sp.k}
                className={`border-t border-ink/15 py-2.5 lg:py-4 ${
                  i === modeSpecs.length - 1 ? "lg:border-b" : ""
                }`}
              >
                <dt className="spec-dt">{sp.k}</dt>
                <dd className="spec-dd">{sp.v}</dd>
              </div>
            ))}
          </dl>

          {/* --------------------------------------------------------------- */}
          {/* CHAPTER 3: SENSORY PROFILE (Responsive mobile + desktop)        */}
          {/* --------------------------------------------------------------- */}
          <div
            ref={ch3Ref}
            className="absolute inset-x-5 top-20 bottom-6 z-30 flex flex-col justify-between lg:inset-x-auto lg:bottom-auto lg:left-[clamp(24px,5.6vw,94px)] lg:top-1/2 lg:block lg:w-[min(38vw,560px)] lg:-translate-y-1/2"
          >
            <div>
              <p className="ch-eyebrow">03 · Sensory Profile</p>
              <h2 className="mt-2 font-display text-[clamp(32px,8.5vw,74px)] font-extrabold uppercase leading-[0.94] tracking-[-0.04em] text-ink lg:mt-3 lg:text-[clamp(40px,4.4vw,74px)]">
                <span className="mode-accent-text">{mode.sensoryNotes[0].label}.</span>{" "}
                <span>{mode.sensoryNotes[1].label}.</span>
              </h2>
            </div>
            <div>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-ink sm:text-base lg:text-ink-soft">
                {mode.sensoryLine}
              </p>
              <div className="mt-4 flex flex-wrap gap-2 lg:mt-6 lg:gap-2.5">
                {mode.sensoryNotes.map((note) => (
                  <div
                    key={note.label}
                    className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white/80 px-3.5 py-2 text-xs font-bold text-ink backdrop-blur-xs lg:px-4 lg:py-2.5"
                  >
                    <span className="h-2.5 w-2.5 rounded-full mode-accent-bg lg:h-3 lg:w-3" />
                    <span>{note.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* --------------------------------------------------------------- */}
          {/* CHAPTER 4: EVERY DETAIL MATTERS (Responsive mobile + desktop)   */}
          {/* --------------------------------------------------------------- */}
          <div
            ref={ch4Ref}
            className="absolute inset-x-5 top-20 bottom-5 z-30 flex flex-col justify-between pointer-events-none lg:inset-x-auto lg:bottom-auto lg:left-[clamp(24px,5.6vw,94px)] lg:top-1/2 lg:block lg:w-[min(31vw,440px)] lg:-translate-y-1/2 lg:pointer-events-auto"
          >
            <div>
              <p className="ch-eyebrow">04 · Every Detail Matters</p>
              <h2 className="mt-2 font-display text-[clamp(30px,8vw,68px)] font-extrabold uppercase leading-[0.94] tracking-[-0.04em] text-ink lg:mt-3 lg:text-[clamp(40px,4.2vw,68px)]">
                Turn it.
                <br />
                Look closer.
              </h2>
              <p className="mt-3 hidden text-sm leading-relaxed text-ink-soft lg:block">
                Geser gambar untuk melihat sudut detail, atau klik titik putih pada visual untuk
                inspeksi standar pengerjaan Wulumata.
              </p>
            </div>

            <div className="pointer-events-auto">
              {/* #hint tactile turn pill control */}
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/85 p-1.5 shadow-[0_8px_28px_rgba(40,30,30,0.08)] backdrop-blur-md lg:mt-5">
                <button
                  type="button"
                  aria-label="Turn left"
                  onClick={() => nudgeTurn(-10)}
                  className="grid h-8 w-8 place-items-center rounded-full bg-ink text-ivory lg:h-9 lg:w-9 cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <span className="px-2.5 text-xs font-bold text-ink">Drag or tap</span>
                <button
                  type="button"
                  aria-label="Turn right"
                  onClick={() => nudgeTurn(10)}
                  className="grid h-8 w-8 place-items-center rounded-full bg-ink text-ivory lg:h-9 lg:w-9 cursor-pointer"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              {/* Active Hotspot Inspection Card */}
              <div className="mt-3 rounded-2xl border border-ink/12 bg-ivory/95 p-4 shadow-sm lg:mt-5 lg:p-5">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] mode-accent-text">
                  Selected Detail
                </p>
                <h3 className="mt-0.5 text-base font-extrabold text-ink lg:mt-1 lg:text-lg">
                  {activeHotspot.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-ink-soft lg:text-sm">
                  {activeHotspot.detail}
                </p>
              </div>
            </div>
          </div>

          {/* --------------------------------------------------------------- */}
          {/* CHAPTER 5: MAKE IT YOURS (Mobile Bottom Sheet / Desktop Right)  */}
          {/* --------------------------------------------------------------- */}
          <div
            ref={ch5Ref}
            className="absolute inset-x-4 bottom-4 z-30 lg:inset-x-auto lg:bottom-auto lg:right-[clamp(76px,7vw,120px)] lg:top-1/2 lg:w-[min(42vw,520px)] lg:-translate-y-1/2"
          >
            <div className="rounded-3xl border border-ink/12 bg-ivory/95 p-5 shadow-[0_24px_60px_-20px_rgba(20,14,10,0.18)] backdrop-blur-md lg:p-7">
              <p className="ch-eyebrow">05 · Make It Yours</p>
              <h2 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-[-0.03em] text-ink">
                Book {mode.modeName}
              </h2>
              <p className="mt-1 text-xs text-ink-soft">{mode.finePrint}</p>

              <div className="mt-5 space-y-2">
                {mode.options.map((opt) => {
                  const active = opt.id === selectedOption.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSelectedOptionId(opt.id)}
                      className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left transition-all cursor-pointer ${
                        active
                          ? "border-ink bg-porcelain"
                          : "border-ink/12 bg-ivory hover:border-ink/35"
                      }`}
                    >
                      <div>
                        <div className="text-sm font-bold text-ink">{opt.label}</div>
                        <div className="text-xs text-ink-soft">{opt.subtitle}</div>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-xs text-ink-soft">{opt.duration}</span>
                        <span
                          className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                            active ? "border-transparent text-ivory mode-accent-bg" : "border-ink/25"
                          }`}
                        >
                          {active && <Check className="h-3 w-3" />}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <select
                  aria-label="Hari pilihan"
                  value={preferredDay}
                  onChange={(e) => setPreferredDay(e.target.value)}
                  className="w-full rounded-xl border border-ink/15 bg-porcelain px-3 py-2.5 text-xs font-semibold text-ink focus:border-ink focus:outline-none"
                >
                  <option>Weekday (Senin – Jumat)</option>
                  <option>Weekend (Sabtu – Minggu)</option>
                  <option>Hari Ini / Terdekat</option>
                </select>
                <select
                  aria-label="Waktu pilihan"
                  value={preferredTime}
                  onChange={(e) => setPreferredTime(e.target.value)}
                  className="w-full rounded-xl border border-ink/15 bg-porcelain px-3 py-2.5 text-xs font-semibold text-ink focus:border-ink focus:outline-none"
                >
                  <option>Pagi (09:00 – 12:00)</option>
                  <option>Siang (13:00 – 16:00)</option>
                  <option>Sore (16:00 – 19:00)</option>
                </select>
              </div>

              <a
                href={whatsappBookingUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-sm font-bold text-ivory mode-accent-bg transition-opacity hover:opacity-90"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Book via WhatsApp ({STUDIO_INFO.whatsappDisplay})</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ================================================================= */}
      {/* LOWER EDITORIAL BAND 1: ALL 4 MODES CATALOG (#FBF8F3 Ivory)       */}
      {/* ================================================================= */}
      <section id="menu" className="border-t border-ink/12 bg-ivory py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
          <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="ch-eyebrow">Studio Collection</p>
              <h2 className="mt-2 font-display text-4xl font-extrabold uppercase tracking-[-0.03em] text-ink sm:text-5xl">
                Four modes. One standard.
              </h2>
            </div>
            <p className="max-w-md text-sm text-ink-soft">
              Pilih mode di bawah ini untuk langsung mengganti tema warna, detail pengerjaan, dan
              pengalaman interaktif di atas.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STUDIO_MODES.map((m) => {
              const isCurrent = m.id === mode.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    setModeId(m.id);
                    window.dispatchEvent(new CustomEvent("lenis-scroll-to", { detail: 0 }));
    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className={`group flex flex-col overflow-hidden rounded-2xl border text-left transition-all cursor-pointer ${
                    isCurrent
                      ? "border-ink bg-porcelain"
                      : "border-ink/12 bg-ivory hover:border-ink/45"
                  }`}
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-bone">
                    <img
                      src={m.image}
                      alt={m.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                    <div>
                      <span
                        className="mb-3 block h-1.5 w-10 rounded-full"
                        style={{ backgroundColor: m.accent }}
                      />
                      <h3 className="text-lg font-extrabold uppercase tracking-[-0.02em] text-ink">
                        {m.modeName}
                      </h3>
                      <p className="mt-1 text-sm text-ink-soft">{m.tagline}</p>
                    </div>
                    <div className="flex items-center justify-between border-t border-ink/10 pt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-ink">
                      <span>{m.facts.duration}</span>
                      <span className="inline-flex items-center gap-1 font-bold">
                        Switch <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <RichSections
        accent={mode.accent}
        businessName={STUDIO_INFO.name}
        ratingLabel="5.0 ★ dari 470 ulasan Google Maps di The Hive Uptown, Lippo Cikarang"
        trustHighlights={[
          { value: "5.0 ★", label: "Rating Sempurna (470 Google Reviews)" },
          { value: "1:1", label: "Mapping Personal & Isolasi Helai Presisi" },
          { value: "4–6 Mgg", label: "Ketahanan Eyelash & Gel Manicure" },
        ]}
        menuCategories={["Eyelash", "Brow", "Nail Art"]}
        menuItems={[
          { category: "Eyelash", name: "Classic Natural Extension", duration: "90 Min", desc: "Pemasangan 1:1 super ringan mengikuti arah bulu mata asli untuk tampilan rapi harian.", tag: "Best Seller" },
          { category: "Eyelash", name: "Wispy / Soft Russian Volume", duration: "110–120 Min", desc: "Dimensi bertekstur halus dan fluffy dengan serat ultra-ringan 0.05–0.07mm." },
          { category: "Eyelash", name: "Keratin Lash Lift & Tint", duration: "60 Min", desc: "Melentikkan bulu mata asli dari pangkal dengan nutrisi keratin tanpa ekstensi." },
          { category: "Brow", name: "Brow Bomber / Lamination", duration: "50 Min", desc: "Menata helaian alis agar tampak feathery, penuh, dan simetris tanpa menggambar tiap hari.", tag: "Favorit" },
          { category: "Nail Art", name: "Russian / Dry Cuticle Gel Manicure", duration: "60–90 Min", desc: "Pembersihan kutikula presisi + gel color sheer, cat-eye, atau chrome minimalis." },
          { category: "Nail Art", name: "Complete Mani + Pedi Gel Care", duration: "120 Min", desc: "Perawatan kuku tangan dan kaki menyeluruh menggunakan instrumen steril." },
        ]}
        steps={[
          { num: "01", title: "Pilih Mode & Booking WA", desc: "Pilih layanan Lash, Brow, atau Nail lalu konfirmasi jadwal via WhatsApp +62 877-2387-4400." },
          { num: "02", title: "Personal Eye & Nail Mapping", desc: "Terapis menganalisis bentuk mata, kondisi bulu mata, atau proporsi kuku sebelum mulai." },
          { num: "03", title: "Relax & Aftercare Guide", desc: "Nikmati sesi tenang di The Hive Uptown dan pulang membawa panduan aftercare." },
        ]}
        faqs={[
          { q: "Apakah eyelash extension di Wulumata terasa berat atau menusuk?", a: "Tidak. Kami menerapkan teknik isolasi helai demi helai dengan jarak aman 1mm dari kelopak dan serat ringan 0.05–0.07mm." },
          { q: "Berapa lama ketahanan eyelash extension & nail gel?", a: "Eyelash extension bertahan rata-rata 4–6 minggu dan gel manicure 3–5 minggu tergantung siklus tumbuh & aftercare." },
          { q: "Apakah perlu booking terlebih dahulu?", a: "Ya, sangat disarankan reservasi melalui WhatsApp +62 877-2387-4400 agar slot terapis tersedia sesuai jam Anda." },
          { q: "Di mana lokasi persis Wulumata Beauty Studio?", a: "Kami berada di The Hive Uptown, Lippo Cikarang, Cikarang Selatan (lihat peta Google Maps di bawah)." },
        ]}
        onQuickBook={() => jumpToChapter(0.94)}
      />

      {/* ================================================================= */}
      {/* LOWER EDITORIAL BAND 2: FULL-BLEED MODE ACCENT MANIFESTO          */}
      {/* ================================================================= */}
      <section id="studio" className="mode-accent-bg py-24 text-ivory">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-10 lg:grid-cols-12 lg:items-center">
          <div className="space-y-6 lg:col-span-6">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-ivory/75">
              The Hive Uptown · Lippo Cikarang
            </p>
            <h2 className="font-display text-4xl font-extrabold uppercase leading-[0.96] tracking-[-0.03em] sm:text-5xl">
              5.0 Rating. 470+ Reviews. Zero shortcuts.
            </h2>
            <p className="text-lg leading-relaxed text-ivory/90">
              Wulumata Beauty Studio hadir sebagai ruang perawatan kecantikan yang tenang, steril,
              dan personal di The Hive Uptown, Lippo Cikarang. Setiap sesi eyelash, brow, dan nail
              dikerjakan dengan ketelitian tinggi tanpa terburu-buru.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={whatsappBookingUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-ivory px-6 py-3.5 text-sm font-bold text-ink transition-opacity hover:opacity-90"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp {STUDIO_INFO.whatsappDisplay}</span>
              </a>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Wulumata+Beauty+Studio+The+Hive+Uptown+Lippo+Cikarang"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-ivory/40 px-5 py-3.5 text-sm font-semibold text-ivory hover:border-ivory"
              >
                <MapPin className="h-4 w-4" />
                <span>Google Maps</span>
              </a>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-ivory/25">
              <img
                src="/images/wulumata-studio.jpg"
                alt="Interior Wulumata Beauty Studio di The Hive Uptown Lippo Cikarang"
                className="aspect-[16/9] w-full object-cover"
              />
            </div>

            {/* Embedded Google Maps — The Hive Uptown, Lippo Cikarang */}
            <div className="overflow-hidden rounded-3xl border border-ivory/25 bg-obsidian">
              <iframe
                title="Peta Lokasi Wulumata Beauty Studio — The Hive Uptown, Lippo Cikarang"
                src="https://maps.google.com/maps?q=Wulumata+Beauty+Studio+The+Hive+Uptown+Lippo+Cikarang&t=&z=16&ie=UTF8&iwloc=&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[240px] w-full border-0 sm:h-[260px]"
              />
            </div>
            <p className="font-mono text-xs text-ivory/80">
              {STUDIO_INFO.address} · {STUDIO_INFO.hours}
            </p>
          </div>
        </div>
      </section>

      {/* MODERN EDITORIAL FOOTER */}
      <ModernFooter
        brandWordmark={STUDIO_INFO.shortName}
        fullName={STUDIO_INFO.name}
        tagline="Eyelash Extension, Brow Lamination & Japanese Gel Nail Art Studio di The Hive Uptown, Lippo Cikarang."
        address={STUDIO_INFO.address}
        hours={STUDIO_INFO.hours}
        ratingBadge="5.0 ★ · 470 Google Reviews"
        accent={mode.accent}
        modes={STUDIO_MODES.map((m) => ({ id: m.id, name: m.modeName, badge: m.facts.duration.split(" ")[0] + "m" }))}
        onSelectMode={(id) => handleSelectMode(id as StudioModeId)}
        primaryCtaLabel={lang === "id" ? "Booking WhatsApp" : "Book via WhatsApp"}
        primaryCtaHref={whatsappBookingUrl}
        mapsHref="https://www.google.com/maps/search/?api=1&query=Wulumata+Beauty+Studio+The+Hive+Uptown+Lippo+Cikarang"
        contactLabel={`${STUDIO_INFO.whatsappDisplay} · ${STUDIO_INFO.instagramHandle}`}
        lang={lang}
      />

      {/* BOTTOM-SHEET MODE SWITCHER (exact match to reference screenshot) */}
      <ModeBottomSheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        title={lang === "id" ? "PILIH LAYANAN WULUMATA" : "CHOOSE YOUR MODE"}
        activeId={mode.id}
        onSelect={(id) => handleSelectMode(id as StudioModeId)}
        items={STUDIO_MODES.map((m) => ({
          id: m.id,
          name: m.modeName,
          subtitle: m.tagline,
          badge: m.facts.duration.split(" ")[0] + "m",
          image: m.image,
          accent: m.accent,
        }))}
      />

      {/* DUMMY AI CONCIERGE CHATBOT */}
      <DummyChatbot
        lang={lang}
        config={{
          studioName: STUDIO_INFO.name,
          location: STUDIO_INFO.location,
          hours: STUDIO_INFO.hours,
          whatsappDisplay: STUDIO_INFO.whatsappDisplay,
          whatsappHref: STUDIO_INFO.whatsappHref,
          accent: mode.accent,
          quickPrompts: [
            { id: "Layanan eyelash & nail", en: "Lash & nail services" },
            { id: "Lokasi & jam buka", en: "Location & hours" },
            { id: "Cara booking", en: "How to book" },
          ],
          replyBuilder: (q, l) => {
            const s = q.toLowerCase();
            if (s.includes("lokasi") || s.includes("alamat") || s.includes("location") || s.includes("jam") || s.includes("hour")) {
              return l === "id"
                ? `Wulumata Beauty Studio berlokasi di ${STUDIO_INFO.address}. Jam operasional: ${STUDIO_INFO.hours}.`
                : `Wulumata Beauty Studio is at ${STUDIO_INFO.address}. Hours: ${STUDIO_INFO.hours}.`;
            }
            if (s.includes("book") || s.includes("jadwal") || s.includes("slot") || s.includes("wa")) {
              return l === "id"
                ? `Untuk booking cepat, pilih treatment di Chapter 05 atau hubungi WhatsApp resmi kami di ${STUDIO_INFO.whatsappDisplay} (IG @wulumata).`
                : `To reserve a slot, pick your treatment in Chapter 05 or message us on WhatsApp at ${STUDIO_INFO.whatsappDisplay} (IG @wulumata).`;
            }
            return l === "id"
              ? `Kami spesialis Eyelash Extension (Classic, Wispy, Volume), Brow Lamination, Japanese Gel Nail Art, dan Keratin Lash Lift — rating 5.0 dari 470 ulasan Google di Lippo Cikarang.`
              : `We specialize in Eyelash Extensions (Classic, Wispy, Volume), Brow Lamination, Japanese Gel Nail Art, and Keratin Lash Lift — rated 5.0 across 470 Google reviews in Lippo Cikarang.`;
          },
        }}
      />
    </div>
  );
}
