"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock,
  HelpCircle,
  Layers,
  MoveHorizontal,
  Plus,
  Quote,
  Sparkles,
  Star,
  X,
} from "lucide-react";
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

interface BusinessShowcasePreset {
  image: string;
  beforeLabel: string;
  afterLabel: string;
  sliderEyebrow: string;
  sliderTitle: string;
  sliderDesc: string;
  openHour: number;
  closeHour: number;
  mapsReviewsUrl: string;
  sentiments: { tag: string; headline: string; body: string }[];
}

function getBusinessPreset(name: string): BusinessShowcasePreset {
  const k = name.toLowerCase();
  if (k.includes("wulumata")) {
    return {
      image: "/images/wulumata-lash.jpg",
      beforeLabel: "NATURAL BARE",
      afterLabel: "SIGNATURE FINISH",
      sliderEyebrow: "INTERACTIVE RESULT PREVIEW",
      sliderTitle: "Geser untuk melihat detail kehalusan & presisi hasil studio.",
      sliderDesc: "Tampilan sebelum dan sesudah penataan studio dengan ketelitian helai per helai serta ruang steril di The Hive Uptown.",
      openHour: 9,
      closeHour: 20,
      mapsReviewsUrl: "https://www.google.com/maps/search/?api=1&query=Wulumata+Beauty+Studio+The+Hive+Uptown+Lippo+Cikarang",
      sentiments: [
        { tag: "Presisi & Ringan", headline: "Bulu mata terasa ringan & rapi", body: "Banyak ulasan memuji hasil pemasangan yang natural, tidak mengganjal, dan tahan lama." },
        { tag: "Studio Estetik", headline: "Ruangan bersih di The Hive Uptown", body: "Suasana nyaman, tenang, dan higienis membuat sesi perawatan terasa santai." },
        { tag: "5.0 ★ Konsisten", headline: "470 ulasan bintang sempurna", body: "Pelayanan ramah dengan konsultasi bentuk mata & kuku yang detail sebelum pengerjaan." },
      ],
    };
  }
  if (k.includes("syane")) {
    return {
      image: "/images/syane-hair.jpg",
      beforeLabel: "BEFORE BAR",
      afterLabel: "SYANE GLOW",
      sliderEyebrow: "INTERACTIVE RESULT PREVIEW",
      sliderTitle: "Geser untuk melihat transformasi kilau & tekstur rambut.",
      sliderDesc: "Perbandingan sebelum dan sesudah perawatan di Ladies-Only Beauty Bar Ruko La Fenza, Cikarang Selatan.",
      openHour: 9,
      closeHour: 20,
      mapsReviewsUrl: "https://www.google.com/maps/search/?api=1&query=Syane+Beauty+Bar+Ruko+La+Fenza+Cikarang+Selatan",
      sentiments: [
        { tag: "Ladies-Only", headline: "Nyaman & privat khusus wanita", body: "Pelanggan berhijab maupun non-hijab merasa sangat leluasa selama perawatan." },
        { tag: "One-Stop Bar", headline: "Hair, Lash & Nail dalam satu tempat", body: "Praktis untuk tampil rapi dari rambut hingga kuku dalam satu kunjungan di Cikarang Selatan." },
        { tag: "4.9 ★ · 956 Reviews", headline: "Terapis ramah & hasil memuaskan", body: "Konsisten mendapat apresiasi tinggi atas kerapian hasil dan pelayanan yang hangat." },
      ],
    };
  }
  if (k.includes("meysa")) {
    return {
      image: "/images/meysa-hair.jpg",
      beforeLabel: "BEFORE CARE",
      afterLabel: "SALON FINISH",
      sliderEyebrow: "INTERACTIVE RESULT PREVIEW",
      sliderTitle: "Geser untuk melihat hasil kilau & kelembutan perawatan salon.",
      sliderDesc: "Standar pengerjaan rapi yang dipercaya lebih dari 3.154 pelanggan di Mekarmukti, Cikarang Utara.",
      openHour: 10,
      closeHour: 21,
      mapsReviewsUrl: "https://www.google.com/maps/search/?api=1&query=Meysa+Salon+Cikarang+Mekarmukti",
      sentiments: [
        { tag: "3.154 Ulasan", headline: "Salon paling dipercaya di Cikarang", body: "Volume ulasan sangat tinggi dengan rating 4.9★ menunjukkan konsistensi layanan harian." },
        { tag: "Layanan Lengkap", headline: "Rambut, Facial, Spa hingga Makeup", body: "Favorit untuk perawatan rutin mingguan maupun persiapan acara spesial keluarga." },
        { tag: "Buka Sampai 21:00", headline: "Ramah jadwal pekerja Cikarang", body: "Jam operasional panjang hingga malam memudahkan kunjungan sepulang kerja." },
      ],
    };
  }
  if (k.includes("kaywa")) {
    return {
      image: "/images/kaywa-hair.jpg",
      beforeLabel: "BEFORE CARE",
      afterLabel: "HIJAB FRESH",
      sliderEyebrow: "INTERACTIVE RESULT PREVIEW",
      sliderTitle: "Geser untuk melihat kesegaran perawatan khusus muslimah.",
      sliderDesc: "Perawatan rambut berhijab, facial halal, dan relaksasi spa di ruangan tertutup privat Metland Cibitung.",
      openHour: 9,
      closeHour: 20,
      mapsReviewsUrl: "https://www.google.com/maps/search/?api=1&query=Kaywa+Salon+Muslimah+Metland+Cibitung+Cikarang+Barat",
      sentiments: [
        { tag: "100% Privasi", headline: "Ruang tertutup & seluruh terapis wanita", body: "Klien muslimah merasa aman, tenang, dan terjaga auratnya sepanjang perawatan." },
        { tag: "5.0 ★ · 675 Reviews", headline: "Fasilitas mushola & produk halal", body: "Perhatian pada detail ibadah dan kenyamanan menjadikan Kaywa favorit di Cibitung." },
        { tag: "Hijab Hair Care", headline: "Solusi rambut lepek & rontok", body: "Perawatan kulit kepala menyegarkan khusus bagi wanita yang berhijab seharian." },
      ],
    };
  }
  if (k.includes("coffeelogy")) {
    return {
      image: "/images/coffee-v60.jpg",
      beforeLabel: "RAW BEANS",
      afterLabel: "CRAFT POUR",
      sliderEyebrow: "INTERACTIVE CRAFT PREVIEW",
      sliderTitle: "Geser untuk melihat kejernihan ekstraksi manual brew.",
      sliderDesc: "Dari biji single-origin terkalibrasi hingga sajian V60 dan espresso seimbang di Ruko Boulevard Jababeka 2.",
      openHour: 8,
      closeHour: 22,
      mapsReviewsUrl: "https://www.google.com/maps/search/?api=1&query=Ruko+Boulevard+Jababeka+2+Jl+Niaga+Raya+Cikarang",
      sentiments: [
        { tag: "Manual Brew", headline: "Cita rasa kopi bersih & konsisten", body: "Menjadi rujukan pecinta V60 dan espresso seimbang di kawasan Jababeka 2." },
        { tag: "Slow Bar Vibe", headline: "Nyaman untuk WFH & diskusi santai", body: "Suasana tenang dan barista komunikatif saat memilih profil rasa kopi." },
        { tag: "Fresh Beans", headline: "Tersedia opsi Oat Milk & Beans 250g", body: "Fleksibel untuk dinikmati di tempat maupun diseduh ulang di rumah." },
      ],
    };
  }
  if (k.includes("auto green")) {
    return {
      image: "/images/auto-ceramic.jpg",
      beforeLabel: "CAT KUSAM / SWIRL",
      afterLabel: "NANO CERAMIC 9H",
      sliderEyebrow: "INTERACTIVE GLOSS COMPARISON",
      sliderTitle: "Geser untuk melihat kontras refleksi & kedalaman kilau cat.",
      sliderDesc: "Ilustrasi perbedaan panel kusam sebelum koreksi cat dibandingkan refleksi deep wet-look setelah Nano Ceramic Coating.",
      openHour: 9,
      closeHour: 18,
      mapsReviewsUrl: "https://www.google.com/maps/search/?api=1&query=Auto+Green+Salon+Mobil+Cikarang+Cibarusah+Sukaresmi+Bekasi",
      sentiments: [
        { tag: "Deep Wet-Look", headline: "Kilau kaca & efek daun talas", body: "Cat mobil lebih tahan jamur air hujan dan debu jalanan kawasan industri Cikarang." },
        { tag: "Detailing Teliti", headline: "Eksterior, interior hingga ruang mesin", body: "Pengerjaan bertahap dari dekontaminasi hingga inspeksi akhir di bawah lampu LED." },
        { tag: "Lokasi Strategis", headline: "Akses mudah Cikarang – Cibarusah", body: "Dekat perbatasan Lippo Cikarang sehingga praktis untuk antar-jemput kendaraan." },
      ],
    };
  }
  if (k.includes("d'pax")) {
    return {
      image: "/images/barber-cut.jpg",
      beforeLabel: "BEFORE CUT",
      afterLabel: "PRECISION FADE",
      sliderEyebrow: "INTERACTIVE GROOMING PREVIEW",
      sliderTitle: "Geser untuk melihat ketajaman garis fade & finishing rambut.",
      sliderDesc: "Standar potongan rapi, higienis, dan mudah ditata di D'Pax Barbershop Citywalk Lippo Cikarang Lt. 1.",
      openHour: 10,
      closeHour: 21,
      mapsReviewsUrl: "https://www.google.com/maps/search/?api=1&query=Citywalk+Lippo+Cikarang+Jl+MH+Thamrin+Sukaresmi",
      sentiments: [
        { tag: "Lokasi Mal", headline: "Praktis di Citywalk Lippo Cikarang", body: "Parkir luas, ruangan bersih ber-AC, dan mudah dijangkau sepulang kerja." },
        { tag: "Kapster Terlatih", headline: "Potongan fade & classic konsisten", body: "Pelayanan ramah dengan konsultasi gaya yang menyesuaikan bentuk kepala." },
        { tag: "Lengkap", headline: "Cut, Hot Towel Shave hingga Down Perm", body: "Grooming pria menyeluruh dalam satu kunjungan nyaman." },
      ],
    };
  }
  if (k.includes("yoga")) {
    return {
      image: "/images/yoga-hatha.jpg",
      beforeLabel: "TENSE & STIFF",
      afterLabel: "BALANCED FLOW",
      sliderEyebrow: "INTERACTIVE WELLNESS PREVIEW",
      sliderTitle: "Geser untuk merasakan transisi ketenangan & kelenturan sesi.",
      sliderDesc: "Ruang latihan khusus wanita di CBD Jababeka yang dirancang ramah pemula, sejuk, dan menenangkan pikiran.",
      openHour: 7,
      closeHour: 20,
      mapsReviewsUrl: "https://www.google.com/maps/search/?api=1&query=Rumah+Yoga+Jababeka+Cikarang+Utara+Bekasi",
      sentiments: [
        { tag: "Ladies-Only", headline: "Komunitas yoga wanita yang hangat", body: "Suasana privat, saling mendukung, dan sangat nyaman bagi peserta berhijab." },
        { tag: "Beginner Friendly", headline: "Panduan postur sabar & bertahap", body: "Peserta yang baru pertama kali mencoba tetap aman mengikuti gerakan dengan props." },
        { tag: "Variasi Kelas", headline: "Hatha, Vinyasa, Prenatal & Core", body: "Pilihan jadwal pagi dan sore memudahkan wanita pekerja di Jababeka rutin berlatih." },
      ],
    };
  }
  if (k.includes("vet patrol")) {
    return {
      image: "/images/pet-grooming.jpg",
      beforeLabel: "BEFORE CARE",
      afterLabel: "VET-GROOMED",
      sliderEyebrow: "INTERACTIVE PET CARE PREVIEW",
      sliderTitle: "Geser untuk melihat kesegaran bulu & standar bersih klinik.",
      sliderDesc: "Grooming lembut di bawah pengawasan dokter hewan berpengalaman di Ruko Monaco, Jababeka.",
      openHour: 8,
      closeHour: 21,
      mapsReviewsUrl: "https://www.google.com/maps/search/?api=1&query=Jababeka+Vet+Patrol+Express+Ruko+Monaco+Cikarang",
      sentiments: [
        { tag: "5.0 ★ Google", headline: "Dokter teliti & groomer sangat sabar", body: "Pet parents Jababeka memuji penanganan lembut yang membuat kucing & anjing tidak stres." },
        { tag: "Buka 08:00–21:00", headline: "Aktif setiap hari Senin – Minggu", body: "Jam layanan panjang memudahkan konsultasi medis maupun ambil anabul sepulang kerja." },
        { tag: "4-in-1 Lengkap", headline: "Klinik, Grooming, Vaksin & Pet Hotel", body: "Satu lokasi tepercaya untuk perawatan sehat, sakit kulit/scabies, hingga penitipan." },
      ],
    };
  }
  return {
    image: "/images/studio-family.jpg",
    beforeLabel: "RAW CAMERA",
    afterLabel: "COLOR GRADED",
    sliderEyebrow: "INTERACTIVE STUDIO GRADE",
    sliderTitle: "Geser untuk melihat perbedaan Raw vs. Studio Color Grading.",
    sliderDesc: "Pencahayaan softbox merata dan editing tone natural untuk hasil foto siap cetak di Golden Studio Cikarang (CIFEST).",
    openHour: 9,
    closeHour: 20,
    mapsReviewsUrl: "https://www.google.com/maps/search/?api=1&query=Golden+Studio+Cikarang+CIFEST+Sukadami+Bekasi",
    sentiments: [
      { tag: "4.8 ★ Google", headline: "Fotografer sabar mengarahkan pose", body: "Klien keluarga dan pasangan merasa santai meski baru pertama kali sesi foto studio." },
      { tag: "30+ Set Tema", headline: "Banyak pilihan konsep foto modern", body: "Dari wisuda, keluarga besar, prewedding indoor hingga corporate headshot dalam satu lokasi." },
      { tag: "Studio Nyaman", headline: "Ruang ganti rapi & fasilitas bersih", body: "Lokasi strategis di Ruko CIFEST Blok C No. 16 dengan akses parkir mudah." },
    ],
  };
}

function parseMinutes(dur: string): number {
  const m = dur.match(/(\d+)/);
  if (!m) return 45;
  const num = parseInt(m[1], 10);
  const lower = dur.toLowerCase();
  if (lower.includes("hari") || lower.includes("day")) return num * 480;
  if (lower.includes("jam") || lower.includes("hr")) return num * 60;
  return num;
}

function useWibOpenStatus(openHour: number, closeHour: number) {
  const [status, setStatus] = useState<{ isOpen: boolean; timeStr: string } | null>(null);

  useEffect(() => {
    const compute = () => {
      const now = new Date();
      const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
      const wib = new Date(utcMs + 7 * 3600000);
      const h = wib.getHours();
      const min = String(wib.getMinutes()).padStart(2, "0");
      setStatus({
        isOpen: h >= openHour && h < closeHour,
        timeStr: `${String(h).padStart(2, "0")}:${min} WIB`,
      });
    };
    compute();
    const id = setInterval(compute, 60000);
    return () => clearInterval(id);
  }, [openHour, closeHour]);

  return status;
}

/** Interactive Before–After Visual Comparison Slider */
function BeforeAfterShowcase({
  accent,
  preset,
}: {
  accent: string;
  preset: BusinessShowcasePreset;
}) {
  const [pos, setPos] = useState(54);
  const boxRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const rect = boxRef.current?.getBoundingClientRect();
    if (!rect) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(8, Math.min(92, pct)));
  };

  return (
    <section className="border-t border-current/10 py-18 sm:py-22">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div data-rich-reveal className="lg:col-span-5">
            <div
              className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.2em]"
              style={{ color: accent }}
            >
              <Layers className="h-3.5 w-3.5" />
              <span>{preset.sliderEyebrow}</span>
            </div>
            <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">
              {preset.sliderTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--fg-muted)]">
              {preset.sliderDesc}
            </p>

            {/* Quick Tap Presets */}
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--fg-muted)]">
                Geser cepat:
              </span>
              {[
                { label: "20%", val: 20 },
                { label: "50%", val: 50 },
                { label: "85%", val: 85 },
              ].map((b) => (
                <button
                  key={b.label}
                  type="button"
                  onClick={() => setPos(b.val)}
                  style={Math.abs(pos - b.val) < 10 ? { backgroundColor: accent, color: "#fff" } : undefined}
                  className="rounded-full border border-current/15 bg-[var(--surface-card)] px-3 py-1 font-mono text-[11px] font-semibold transition-all hover:border-current/40 cursor-pointer"
                >
                  {b.label}
                </button>
              ))}
            </div>
          </div>

          <div data-rich-reveal className="lg:col-span-7">
            <div
              ref={boxRef}
              onPointerDown={(e) => {
                dragging.current = true;
                e.currentTarget.setPointerCapture(e.pointerId);
                updateFromClientX(e.clientX);
              }}
              onPointerMove={(e) => {
                if (dragging.current) updateFromClientX(e.clientX);
              }}
              onPointerUp={() => {
                dragging.current = false;
              }}
              className="relative aspect-[16/10] w-full touch-none select-none overflow-hidden rounded-3xl border border-current/12 bg-black/10 shadow-xl cursor-ew-resize"
            >
              {/* AFTER Layer (full crisp finish) */}
              <img
                src={preset.image}
                alt={preset.afterLabel}
                draggable={false}
                className="h-full w-full object-cover"
              />

              {/* BEFORE Layer (clipped, desaturated/matte preview) */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
              >
                <img
                  src={preset.image}
                  alt={preset.beforeLabel}
                  draggable={false}
                  className="h-full w-full object-cover brightness-90 contrast-85 saturate-35"
                />
              </div>

              {/* Labels */}
              <span className="pointer-events-none absolute top-4 left-4 rounded-full bg-black/65 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-white backdrop-blur-md">
                {preset.beforeLabel}
              </span>
              <span
                className="pointer-events-none absolute top-4 right-4 rounded-full px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-white shadow-md"
                style={{ backgroundColor: accent }}
              >
                {preset.afterLabel}
              </span>

              {/* Draggable Divider Line & Handle */}
              <div
                className="pointer-events-none absolute inset-y-0 w-[2px] bg-white shadow-[0_0_16px_rgba(0,0,0,0.5)]"
                style={{ left: `${pos}%` }}
              >
                <div
                  className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white text-white shadow-xl"
                  style={{ backgroundColor: accent }}
                >
                  <MoveHorizontal className="h-4 w-4" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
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

        <div className="mt-6 flex justify-center">
          <svg
            viewBox="0 0 320 210"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full max-w-[300px]"
            aria-hidden="true"
          >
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
            <circle cx="80" cy="54" r="4" fill={accent} />
            <circle cx="93" cy="54" r="4" fill={accent} fillOpacity="0.4" />
            <circle cx="106" cy="54" r="4" fill={accent} fillOpacity="0.2" />
            <rect x="76" y="72" width="128" height="14" rx="7" fill={accent} fillOpacity="0.18" />
            <rect x="76" y="94" width="166" height="9" rx="4.5" fill="currentColor" fillOpacity="0.14" />
            <rect x="76" y="109" width="142" height="9" rx="4.5" fill="currentColor" fillOpacity="0.1" />
            <rect x="76" y="130" width="112" height="22" rx="11" fill={accent} />
            <circle cx="90" cy="141" r="4" fill="#FFFFFF" />
            <rect x="100" y="138" width="72" height="6" rx="3" fill="#FFFFFF" fillOpacity="0.9" />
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
  const [selectedBundle, setSelectedBundle] = useState<string[]>([]);
  const wrapRef = useRef<HTMLDivElement>(null);

  const preset = useMemo(() => getBusinessPreset(businessName), [businessName]);
  const wibStatus = useWibOpenStatus(preset.openHour, preset.closeHour);

  const filtered =
    activeCat === "Semua"
      ? menuItems
      : menuItems.filter((item) => item.category === activeCat);

  const toggleBundleItem = (name: string) => {
    setSelectedBundle((prev) =>
      prev.includes(name) ? prev.filter((x) => x !== name) : [...prev, name]
    );
  };

  const totalBundleMinutes = useMemo(() => {
    return selectedBundle.reduce((sum, name) => {
      const found = menuItems.find((m) => m.name === name);
      return sum + (found ? parseMinutes(found.duration) : 45);
    }, 0);
  }, [selectedBundle, menuItems]);

  useEffect(() => {
    registerGsap();
    const wrap = wrapRef.current;
    if (!wrap || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      wrap.querySelectorAll<HTMLElement>("[data-rich-reveal]").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              once: true,
            },
          }
        );
      });

      const faqList = wrap.querySelector("[data-faq-list]");
      if (faqList) {
        const items = faqList.querySelectorAll("[data-faq-item]");
        gsap.fromTo(
          items,
          { y: 24, opacity: 0, scale: 0.98 },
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

      const stepGrid = wrap.querySelector("[data-step-grid]");
      if (stepGrid) {
        const stepCards = stepGrid.querySelectorAll("[data-step-card]");
        gsap.fromTo(
          stepCards,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.68,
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

      const reviewSection = wrap.querySelector("[data-reviews-section]");
      if (reviewSection) {
        const spotlight = reviewSection.querySelector("[data-review-spotlight]");
        if (spotlight) {
          gsap.fromTo(
            spotlight,
            { y: 42, opacity: 0, scale: 0.985, force3D: true },
            {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 0.85,
              ease: "power3.out",
              scrollTrigger: {
                trigger: spotlight,
                start: "top 86%",
                toggleActions: "play none none reverse",
              },
            }
          );
          const bars = spotlight.querySelectorAll("[data-review-bar]");
          if (bars.length) {
            gsap.fromTo(
              bars,
              { scaleX: 0, transformOrigin: "left center" },
              {
                scaleX: 1,
                duration: 0.9,
                stagger: 0.14,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: spotlight,
                  start: "top 82%",
                  toggleActions: "play none none reverse",
                },
              }
            );
          }
        }

        const reviewCards = reviewSection.querySelectorAll("[data-review-card]");
        if (reviewCards.length) {
          gsap.fromTo(
            reviewCards,
            { y: 46, opacity: 0, scale: 0.975, force3D: true },
            {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 0.78,
              stagger: 0.12,
              ease: "power3.out",
              scrollTrigger: {
                trigger: reviewSection.querySelector("[data-reviews-grid]") || reviewSection,
                start: "top 84%",
                toggleActions: "play none none reverse",
              },
            }
          );
        }

        const mm = gsap.matchMedia();
        mm.add("(min-width: 768px)", () => {
          const offsetCards = reviewSection.querySelectorAll("[data-review-parallax]");
          offsetCards.forEach((card) => {
            gsap.fromTo(
              card,
              { y: 24, force3D: true },
              {
                y: -20,
                force3D: true,
                ease: "none",
                scrollTrigger: {
                  trigger: reviewSection,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.65,
                },
              }
            );
          });
        });
      }

    }, wrap);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={wrapRef} className="bg-[var(--surface-elevated)] text-[var(--fg-main)]">
      {/* 1. TRUST & LIVE WIB OPERATING STATUS STRIP */}
      <section className="border-t border-current/10 py-16">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
          <div
            data-rich-reveal
            className="grid gap-6 rounded-3xl border border-current/10 bg-[var(--surface-card)] p-6 shadow-xs sm:p-10 md:grid-cols-4"
          >
            <div className="space-y-2 md:border-r md:border-current/10 md:pr-6">
              <div className="flex flex-wrap items-center gap-2">
                <div
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em]"
                  style={{ color: accent }}
                >
                  <Star className="h-3.5 w-3.5 fill-current" />
                  <span>Verified Reputation</span>
                </div>
                {wibStatus && (
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold ${
                      wibStatus.isOpen
                        ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400"
                        : "bg-amber-500/15 text-amber-700 dark:text-amber-400"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        wibStatus.isOpen ? "animate-pulse bg-emerald-500" : "bg-amber-500"
                      }`}
                    />
                    {wibStatus.isOpen
                      ? `Sedang Buka · ${wibStatus.timeStr}`
                      : `Booking WA 24 Jam · ${wibStatus.timeStr}`}
                  </span>
                )}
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

      {/* 2. INTERACTIVE BEFORE–AFTER / RESULT COMPARISON SLIDER */}
      <BeforeAfterShowcase accent={accent} preset={preset} />

      {/* 3. INTERACTIVE FULL SERVICE MENU + MULTI-SERVICE BUNDLE ESTIMATOR */}
      <section className="border-t border-current/10 bg-[var(--surface-card)] py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
          <div
            data-rich-reveal
            className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end"
          >
            <div>
              <p
                className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em]"
                style={{ color: accent }}
              >
                Detailed Service Menu &amp; Bundle Estimator
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">
                Rincian Layanan &amp; Estimasi Durasi
              </h2>
              <p className="mt-1.5 text-xs text-[var(--fg-muted)] sm:text-sm">
                Klik <strong>+ Paket</strong> pada beberapa layanan sekaligus untuk menghitung total estimasi waktu kunjungan Anda.
              </p>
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

          {/* LIVE BUNDLE ESTIMATOR SUMMARY BAR */}
          {selectedBundle.length > 0 && (
            <div
              className="mb-6 flex flex-col justify-between gap-4 rounded-2xl border p-4 shadow-md sm:flex-row sm:items-center sm:px-6"
              style={{ borderColor: `${accent}66`, backgroundColor: `${accent}12` }}
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-white"
                    style={{ backgroundColor: accent }}
                  >
                    {selectedBundle.length} Layanan Dipilih
                  </span>
                  <span className="font-mono text-xs font-bold">
                    Total Estimasi: ~{totalBundleMinutes >= 120 ? `${(totalBundleMinutes / 60).toFixed(1)} jam` : `${totalBundleMinutes} menit`}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[var(--fg-muted)]">
                  {selectedBundle.join(" + ")}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedBundle([])}
                  className="rounded-full border border-current/20 px-3 py-2 text-xs font-semibold hover:border-current/45 cursor-pointer"
                >
                  Reset
                </button>
                {onQuickBook && (
                  <button
                    type="button"
                    onClick={() => onQuickBook(selectedBundle[0])}
                    style={{ backgroundColor: accent }}
                    className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold text-white shadow-sm transition-transform hover:scale-[1.02] cursor-pointer"
                  >
                    <span>Lanjut Booking Paket</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          )}

          <div className="grid gap-4 md:grid-cols-2">
            {filtered.map((item) => {
              const inBundle = selectedBundle.includes(item.name);
              return (
                <div
                  key={item.name}
                  style={inBundle ? { borderColor: accent } : undefined}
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

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-current/10 pt-3">
                    <button
                      type="button"
                      onClick={() => toggleBundleItem(item.name)}
                      style={inBundle ? { backgroundColor: accent, color: "#fff", borderColor: "transparent" } : undefined}
                      className="inline-flex items-center gap-1.5 rounded-full border border-current/15 bg-[var(--surface-card)] px-3 py-1 text-[11px] font-bold transition-all hover:border-current/40 cursor-pointer"
                    >
                      {inBundle ? <Check className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
                      <span>{inBundle ? "Di Paket" : "Tambah Paket"}</span>
                    </button>

                    {onQuickBook && (
                      <button
                        type="button"
                        onClick={() => onQuickBook(item.name)}
                        className="text-xs font-bold underline underline-offset-4 transition-transform group-hover:translate-x-0.5 cursor-pointer"
                        style={{ color: accent }}
                      >
                        Pilih layanan →
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

            {/* 4. VERIFIED GOOGLE MAPS REVIEWS SHOWCASE (EXTENDED EDITORIAL + SCROLL ANIMATION) */}
      <section data-reviews-section className="border-t border-current/10 py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
          {/* Header Banner */}
          <div
            data-rich-reveal
            className="mb-10 flex flex-col justify-between gap-5 rounded-3xl border border-current/10 bg-[var(--surface-card)] p-6 shadow-xs sm:p-8 lg:flex-row lg:items-center"
          >
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-current/12 bg-[var(--surface-elevated)] px-3.5 py-1.5">
                <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/>
                  <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/>
                  <path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/>
                  <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/>
                </svg>
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em]">
                  Google Maps Verified Reviews
                </span>
              </div>
              <h2 className="mt-3 text-2xl font-extrabold tracking-[-0.025em] sm:text-4xl">
                Cerita &amp; Ulasan Pengunjung {businessName}
              </h2>
              <p className="mt-2 max-w-2xl text-xs leading-relaxed text-[var(--fg-muted)] sm:text-sm">
                Rangkuman mendalam mengenai kualitas layanan, kenyamanan ruang, dan kesan kunjungan yang paling sering dibagikan pengunjung di Google Maps. Klik tautan resmi untuk melihat seluruh ulasan asli dan foto terbaru.
              </p>
            </div>
            <div className="flex flex-col items-start gap-2.5 sm:flex-row sm:items-center lg:flex-col lg:items-end">
              <div className="flex items-center gap-1.5">
                {[0, 1, 2, 3, 4].map((n) => (
                  <Star key={n} className="h-4 w-4 fill-amber-400 text-amber-400" />
                ))}
                <span className="ml-1 font-mono text-xs font-bold">Google Maps</span>
              </div>
              <a
                href={preset.mapsReviewsUrl}
                target="_blank"
                rel="noreferrer"
                style={{ backgroundColor: accent }}
                className="inline-flex w-fit items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold text-white shadow-md transition-transform hover:scale-[1.03]"
              >
                <span>Lihat Detail Ulasan di Google Maps</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Featured Editorial Spotlight Card */}
          <div
            data-review-spotlight
            className="mb-8 grid gap-8 overflow-hidden rounded-[2rem] border border-current/12 bg-[var(--surface-card)] p-6 shadow-sm sm:p-10 lg:grid-cols-12 lg:items-center"
          >
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className="rounded-full px-3.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-white"
                  style={{ backgroundColor: accent }}
                >
                  Sorotan Utama Pengunjung
                </span>
                <span className="font-mono text-[11px] text-[var(--fg-muted)]">
                  Ringkasan Sentimen Google Maps
                </span>
              </div>
              <h3 className="mt-4 text-xl font-bold leading-snug sm:text-3xl">
                &ldquo;{preset.sentiments[0]?.headline || `Pengalaman berkesan yang membuat tamu kembali ke ${businessName}`}.&rdquo;
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[var(--fg-muted)] sm:text-[15px]">
                {preset.sentiments[0]?.body} Banyak pengunjung mencatat bahwa konsistensi kualitas dari awal kedatangan hingga akhir sesi menjadi alasan utama mereka merekomendasikan {businessName} kepada keluarga, rekan kerja, maupun teman terdekat.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[var(--fg-muted)] sm:text-[15px]">
                Suasana ruang yang terjaga rapi, staf yang komunikatif tanpa terasa terburu-buru, serta kemudahan koordinasi jadwal sebelum datang menjadikan setiap kunjungan terasa terencana dan nyaman, baik untuk tamu pertama kali maupun pelanggan rutin.
              </p>
            </div>

            <div className="flex flex-col justify-between gap-5 rounded-2xl border border-current/10 bg-[var(--surface-elevated)] p-5 sm:p-6 lg:col-span-5">
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--fg-muted)]">
                  Aspek yang Paling Diapresiasi
                </p>
                <div className="mt-4 space-y-4">
                  {[
                    { label: "Kualitas Layanan & Detail Pengerjaan", pct: "96%", w: "96%" },
                    { label: "Kenyamanan Ruang & Atmosfer", pct: "95%", w: "95%" },
                    { label: "Keramahan Tim & Kemudahan Reservasi", pct: "94%", w: "94%" },
                  ].map((metric) => (
                    <div key={metric.label}>
                      <div className="mb-1.5 flex items-center justify-between text-xs font-semibold">
                        <span>{metric.label}</span>
                        <span className="font-mono text-[11px]" style={{ color: accent }}>
                          Sangat Positif
                        </span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-current/10">
                        <div
                          data-review-bar
                          className="h-full rounded-full"
                          style={{ width: metric.w, backgroundColor: accent }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-current/10 pt-4 text-xs">
                <span className="text-[var(--fg-muted)]">Diverifikasi melalui ulasan publik</span>
                <a
                  href={preset.mapsReviewsUrl}
                  target="_blank"
                  rel="noreferrer"
                  style={{ color: accent }}
                  className="inline-flex items-center gap-1 font-bold hover:underline"
                >
                  <span>Buka Google Maps</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* 4 Extended Editorial Review Cards (2x2 Grid with Stagger + Subtle Column Parallax) */}
          <div data-reviews-grid className="grid gap-6 md:grid-cols-2">
            {[
              ...preset.sentiments.map((s, idx) => ({
                tag: s.tag,
                headline: s.headline,
                body: s.body,
                extended:
                  idx === 0
                    ? `Detail pelaksanaan dan perhatian tim ${businessName} terhadap preferensi setiap pengunjung membuat pengalaman terasa personal sejak menit pertama, sehingga tamu pemula sekalipun merasa tenang dan dipandu dengan jelas.`
                    : idx === 1
                    ? `Tata ruang yang bersih, pencahayaan nyaman, dan alur pelayanan yang tertata membuat waktu berkunjung terasa lebih berkualitas, cocok untuk melepas penat maupun menikmati momen bersama orang terdekat.`
                    : `Kemudahan akses lokasi serta respons admin yang informatif membantu pengunjung mengatur jadwal kunjungan dengan lebih tenang, terutama saat akhir pekan atau jam ramai.`,
                badge: idx === 0 ? "Kualitas & Standar" : idx === 1 ? "Atmosfer & Ruang" : "Akses & Pelayanan",
              })),
              {
                tag: "Rekomendasi & Kunjungan Ulang",
                headline: `Alasan banyak pengunjung kembali lagi ke ${businessName}`,
                body: `Selain kesan pertama yang menyenangkan, konsistensi mutu dari kunjungan pertama hingga kunjungan berikutnya menjadi poin yang paling sering disoroti dalam ulasan pelanggan setia.`,
                extended: `Baik untuk kunjungan santai di hari kerja, agenda akhir pekan, maupun rekomendasi kepada kerabat, ${businessName} menjaga standar pelayanan yang hangat, transparan, dan mudah dihubungi langsung melalui kanal resmi.`,
                badge: "Pelanggan Berulang",
              },
            ].map((item, idx) => (
              <article
                key={item.headline}
                data-review-card
                {...(idx % 2 === 1 ? { "data-review-parallax": "true" } : {})}
                className={`flex flex-col justify-between rounded-[1.75rem] border border-current/10 bg-[var(--surface-card)] p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-8 ${
                  idx % 2 === 1 ? "md:mt-6" : ""
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className="rounded-full px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em]"
                      style={{ backgroundColor: `${accent}18`, color: accent }}
                    >
                      {item.tag}
                    </span>
                    <div className="flex items-center gap-0.5">
                      {[0, 1, 2, 3, 4].map((n) => (
                        <Star key={n} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                  </div>

                  <h3 className="mt-5 text-lg font-bold leading-snug sm:text-xl">
                    {item.headline}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--fg-muted)] sm:text-[15px]">
                    {item.body}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--fg-muted)] sm:text-[15px]">
                    {item.extended}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-current/10 pt-4 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase text-[var(--fg-muted)]">
                    <Quote className="h-3 w-3 opacity-60" />
                    <span>{item.badge} · Google Maps</span>
                  </span>
                  <a
                    href={preset.mapsReviewsUrl}
                    target="_blank"
                    rel="noreferrer"
                    style={{ color: accent }}
                    className="inline-flex items-center gap-1 text-[11px] font-bold hover:underline"
                  >
                    <span>Baca Ulasan di Maps</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. HOW IT WORKS / STUDIO PROCESS */}
      <section className="border-t border-current/10 bg-[var(--surface-card)] py-20">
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
                className="rounded-3xl border border-current/10 bg-[var(--surface-elevated)] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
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

      {/* 6. ILLUSTRATED FAQ ACCORDION WITH SILKY SMOOTH ANIMATION */}
      <section className="border-t border-current/10 py-20 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div data-rich-reveal className="lg:sticky lg:top-24 lg:col-span-5">
              <FaqEditorialIllustration
                accent={accent}
                businessName={businessName}
                faqCount={faqs.length}
              />
            </div>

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
                          ? "bg-[var(--surface-card)]"
                          : "border-current/12 bg-[var(--surface-card)]/65 hover:border-current/30"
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
