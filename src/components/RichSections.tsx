"use client";

import React, { useEffect, useRef, useState } from "react";
import { CheckCircle2, Clock, HelpCircle, Plus, Sparkles, Star } from "lucide-react";
import { gsap, registerGsap } from "@/lib/gsap";

export interface RichMenuItem {
  category: string;
  name: string;
  duration: string;
  desc: string;
  tag?: string;
}

export interface RichStep {
  num: string;
  title: string;
  desc: string;
}

export interface RichFaq {
  q: string;
  a: string;
}

export interface RichSectionsProps {
  accent: string;
  businessName: string;
  ratingLabel: string;
  trustHighlights: { value: string; label: string }[];
  menuCategories: string[];
  menuItems: RichMenuItem[];
  steps: RichStep[];
  faqs: RichFaq[];
  onQuickBook?: (itemName: string) => void;
}

/** Custom Editorial Vector Illustration for the FAQ Section */
function FaqEditorialIllustration({
  accent,
  businessName,
  faqCount,
}: {
  accent: string;
  businessName: string;
  faqCount: number;
}) {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-current/12 bg-[var(--surface-elevated)] p-6 sm:p-8">
      {/* Ambient accent aura */}
      <div
        className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full opacity-20 blur-3xl"
        style={{ backgroundColor: accent }}
      />

      <div className="relative">
        <div
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-white"
          style={{ backgroundColor: accent }}
        >
          <HelpCircle className="h-3 w-3" />
          <span>{faqCount} Panduan Cepat</span>
        </div>

        <h3 className="mt-4 text-2xl font-extrabold tracking-[-0.03em] sm:text-3xl">
          Pertanyaan yang Sering Ditanyakan
        </h3>
        <p className="mt-2 text-xs leading-relaxed text-[var(--fg-muted)] sm:text-sm">
          Semua informasi penting soal layanan, durasi, dan jadwal kunjungan di {businessName}.
        </p>

        {/* Crisp Custom Vector Illustration */}
        <div className="mt-6 flex justify-center">
          <svg
            viewBox="0 0 320 210"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full max-w-[300px]"
            aria-hidden="true"
          >
            {/* Soft orbital backdrop */}
            <circle cx="160" cy="108" r="78" fill={accent} fillOpacity="0.08" />
            <circle
              cx="160"
              cy="108"
              r="62"
              stroke={accent}
              strokeOpacity="0.22"
              strokeWidth="1.5"
              strokeDasharray="5 5"
            />

            {/* Main floating FAQ card */}
            <rect
              x="58"
              y="34"
              width="204"
              height="136"
              rx="22"
              fill="var(--surface-card)"
              stroke={accent}
              strokeOpacity="0.28"
              strokeWidth="1.5"
            />

            {/* Top card header dots */}
            <circle cx="80" cy="54" r="4" fill={accent} />
            <circle cx="93" cy="54" r="4" fill={accent} fillOpacity="0.4" />
            <circle cx="106" cy="54" r="4" fill={accent} fillOpacity="0.2" />

            {/* Stylized chat/FAQ rows */}
            <rect x="76" y="72" width="128" height="14" rx="7" fill={accent} fillOpacity="0.18" />
            <rect x="76" y="94" width="166" height="9" rx="4.5" fill="currentColor" fillOpacity="0.14" />
            <rect x="76" y="109" width="142" height="9" rx="4.5" fill="currentColor" fillOpacity="0.1" />

            {/* Highlighted answer pill */}
            <rect x="76" y="130" width="112" height="22" rx="11" fill={accent} />
            <circle cx="90" cy="141" r="4" fill="#FFFFFF" />
            <rect x="100" y="138" width="72" height="6" rx="3" fill="#FFFFFF" fillOpacity="0.9" />

            {/* Floating Question Mark Emblem */}
            <g transform="translate(232, 22)">
              <rect width="46" height="46" rx="16" fill={accent} />
              <text
                x="23"
                y="31"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="24"
                fontWeight="800"
                fontFamily="system-ui, sans-serif"
              >
                ?
              </text>
            </g>

            {/* Floating Check Badge */}
            <g transform="translate(36, 134)">
              <rect
                width="44"
                height="44"
                rx="14"
                fill="var(--surface-card)"
                stroke={accent}
                strokeWidth="2"
              />
              <path
                d="M14 22.5L19.5 28L30 16.5"
                stroke={accent}
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>

            {/* Sparkle accents */}
            <path
              d="M274 148L276 153L281 155L276 157L274 162L272 157L267 155L272 153L274 148Z"
              fill={accent}
            />
            <path
              d="M46 46L47.5 50L51.5 51.5L47.5 53L46 57L44.5 53L40.5 51.5L44.5 50L46 46Z"
              fill={accent}
              fillOpacity="0.7"
            />
          </svg>
        </div>

        <button
          type="button"
          onClick={() => window.dispatchEvent(new CustomEvent("open-ai-concierge"))}
          className="group mt-4 flex w-full items-center justify-between rounded-2xl border border-current/12 bg-[var(--surface-card)] px-4 py-3 text-left text-xs transition-all hover:border-current/35 hover:shadow-sm cursor-pointer"
        >
          <span className="font-semibold text-[var(--fg-muted)]">
            Masih ada pertanyaan lain?
          </span>
          <span
            className="font-bold transition-transform group-hover:translate-x-0.5"
            style={{ color: accent }}
          >
            Klik AI Concierge →
          </span>
        </button>
      </div>
    </div>
  );
}

export function RichSections({
  accent,
  businessName,
  ratingLabel,
  trustHighlights,
  menuCategories,
  menuItems,
  steps,
  faqs,
  onQuickBook,
}: RichSectionsProps) {
  const [activeCat, setActiveCat] = useState<string>("Semua");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const wrapRef = useRef<HTMLDivElement>(null);

  const filtered =
    activeCat === "Semua"
      ? menuItems
      : menuItems.filter((item) => item.category === activeCat);

  useEffect(() => {
    registerGsap();
    const wrap = wrapRef.current;
    if (!wrap || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      wrap.querySelectorAll<HTMLElement>("[data-rich-reveal]").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              once: true,
            },
          }
        );
      });

      // Staggered FAQ rows smooth scroll entrance
      const faqList = wrap.querySelector("[data-faq-list]");
      if (faqList) {
        const items = faqList.querySelectorAll("[data-faq-item]");
        gsap.fromTo(
          items,
          { y: 26, opacity: 0, scale: 0.98 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.65,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: faqList,
              start: "top 84%",
              once: true,
            },
          }
        );
      }

      // Staggered Process steps smooth scroll entrance
      const stepGrid = wrap.querySelector("[data-step-grid]");
      if (stepGrid) {
        const stepCards = stepGrid.querySelectorAll("[data-step-card]");
        gsap.fromTo(
          stepCards,
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: stepGrid,
              start: "top 84%",
              once: true,
            },
          }
        );
      }
    }, wrap);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={wrapRef} className="bg-[var(--surface-elevated)] text-[var(--fg-main)]">
      {/* 1. TRUST & STUDIO STANDARDS STRIP */}
      <section className="border-t border-current/10 py-16">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
          <div
            data-rich-reveal
            className="grid gap-6 rounded-3xl border border-current/10 bg-[var(--surface-card)] p-6 shadow-xs sm:p-10 md:grid-cols-4"
          >
            <div className="space-y-2 md:border-r md:border-current/10 md:pr-6">
              <div
                className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em]"
                style={{ color: accent }}
              >
                <Star className="h-3.5 w-3.5 fill-current" />
                <span>Verified Reputation</span>
              </div>
              <div className="text-2xl font-extrabold">{businessName}</div>
              <p className="text-xs text-[var(--fg-muted)]">{ratingLabel}</p>
            </div>

            {trustHighlights.map((t) => (
              <div key={t.label} className="flex flex-col justify-center space-y-1">
                <div className="text-3xl font-extrabold tabular-nums" style={{ color: accent }}>
                  {t.value}
                </div>
                <div className="text-xs font-medium text-[var(--fg-muted)]">{t.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE FULL SERVICE MENU EXPLORER */}
      <section className="border-t border-current/10 bg-[var(--surface-card)] py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
          <div
            data-rich-reveal
            className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end"
          >
            <div>
              <p
                className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em]"
                style={{ color: accent }}
              >
                Detailed Service Menu
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">
                Rincian Layanan &amp; Estimasi Durasi
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {["Semua", ...menuCategories].map((cat) => {
                const active = cat === activeCat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCat(cat)}
                    style={active ? { backgroundColor: accent, color: "#fff" } : undefined}
                    className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                      active
                        ? "border-transparent shadow-sm"
                        : "border-current/15 bg-[var(--surface-elevated)] text-[var(--fg-main)] hover:border-current/40"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {filtered.map((item) => (
              <div
                key={item.name}
                className="group flex flex-col justify-between gap-4 rounded-2xl border border-current/10 bg-[var(--surface-elevated)] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-current/30 hover:shadow-md"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em]"
                      style={{ color: accent }}
                    >
                      {item.category}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--fg-muted)]">
                      <Clock className="h-3 w-3" />
                      {item.duration}
                    </span>
                  </div>
                  <div className="mt-1.5 flex items-center gap-2">
                    <h3 className="text-base font-bold">{item.name}</h3>
                    {item.tag && (
                      <span
                        className="rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold text-white"
                        style={{ backgroundColor: accent }}
                      >
                        {item.tag}
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--fg-muted)]">
                    {item.desc}
                  </p>
                </div>

                {onQuickBook && (
                  <div className="flex items-center justify-between border-t border-current/10 pt-3">
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--fg-muted)]">
                      Tanyakan harga &amp; promo terbaru
                    </span>
                    <button
                      type="button"
                      onClick={() => onQuickBook(item.name)}
                      className="text-xs font-bold underline underline-offset-4 transition-transform group-hover:translate-x-0.5 cursor-pointer"
                      style={{ color: accent }}
                    >
                      Pilih layanan →
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. HOW IT WORKS / STUDIO PROCESS */}
      <section className="border-t border-current/10 py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
          <div data-rich-reveal className="mb-10">
            <p
              className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em]"
              style={{ color: accent }}
            >
              Experience Flow
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">
              Alur Pelayanan di {businessName}
            </h2>
          </div>

          <div data-step-grid className="grid gap-5 md:grid-cols-3">
            {steps.map((st) => (
              <div
                key={st.num}
                data-step-card
                className="rounded-3xl border border-current/10 bg-[var(--surface-card)] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <span
                    className="rounded-full px-3 py-1 font-mono text-[11px] font-bold text-white"
                    style={{ backgroundColor: accent }}
                  >
                    STEP {st.num}
                  </span>
                  <CheckCircle2 className="h-4 w-4 opacity-50" />
                </div>
                <h3 className="mt-4 text-lg font-bold">{st.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--fg-muted)]">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ILLUSTRATED FAQ ACCORDION WITH SILKY SMOOTH ANIMATION */}
      <section className="border-t border-current/10 bg-[var(--surface-card)] py-20 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Sticky Editorial Illustration */}
            <div data-rich-reveal className="lg:sticky lg:top-24 lg:col-span-5">
              <FaqEditorialIllustration
                accent={accent}
                businessName={businessName}
                faqCount={faqs.length}
              />
            </div>

            {/* Right Smooth Animated Accordion */}
            <div className="lg:col-span-7">
              <div data-rich-reveal className="mb-6 flex items-center gap-2">
                <Sparkles className="h-4 w-4" style={{ color: accent }} />
                <span
                  className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em]"
                  style={{ color: accent }}
                >
                  Interactive Knowledge Base
                </span>
              </div>

              <div data-faq-list className="space-y-3.5">
                {faqs.map((f, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={f.q}
                      data-faq-item
                      style={
                        isOpen
                          ? { borderColor: `${accent}80`, boxShadow: `0 12px 30px -16px ${accent}55` }
                          : undefined
                      }
                      className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                        isOpen
                          ? "bg-[var(--surface-elevated)]"
                          : "border-current/12 bg-[var(--surface-elevated)]/55 hover:border-current/30"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5 cursor-pointer"
                      >
                        <div className="flex items-center gap-3.5">
                          <span
                            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-bold transition-colors duration-300"
                            style={
                              isOpen
                                ? { backgroundColor: accent, color: "#FFFFFF" }
                                : { backgroundColor: "rgba(128,128,128,0.12)" }
                            }
                          >
                            0{idx + 1}
                          </span>
                          <span className="text-sm font-bold sm:text-base">{f.q}</span>
                        </div>

                        <span
                          className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                            isOpen ? "rotate-45 border-transparent text-white" : "border-current/15"
                          }`}
                          style={isOpen ? { backgroundColor: accent } : undefined}
                        >
                          <Plus className="h-4 w-4" />
                        </span>
                      </button>

                      {/* Smooth CSS Grid-Row Collapse/Expand */}
                      <div
                        className={`grid transition-[grid-template-rows,opacity] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p className="px-5 pt-0 pb-5 pl-[62px] text-xs leading-relaxed text-[var(--fg-muted)] sm:px-6 sm:pb-6 sm:pl-[66px] sm:text-sm">
                            {f.a}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
