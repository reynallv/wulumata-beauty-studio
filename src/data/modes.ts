export type StudioModeId = "lash" | "brow" | "nail" | "glow";

export interface ModeHotspot {
  id: string;
  x: number; // percentage 0-100
  y: number; // percentage 0-100
  title: string;
  detail: string;
}

export interface ModeOption {
  id: string;
  label: string;
  subtitle: string;
  duration: string;
}

export interface StudioMode {
  id: StudioModeId;
  shortName: string;
  modeName: string;
  tagline: string;
  heroSummary: string;
  accent: string;
  accentSoft: string;
  washStart: string;
  washEnd: string;
  image: string;
  imageAlt: string;
  facts: {
    technique: string;
    duration: string;
    retention: string;
    finish: string;
    careNote: string;
  };
  sensoryLine: string;
  sensoryNotes: { label: string; desc: string }[];
  hotspots: ModeHotspot[];
  options: ModeOption[];
  finePrint: string;
}

export const STUDIO_INFO = {
  name: "Wulumata Beauty Studio",
  shortName: "wulumata.",
  location: "The Hive Uptown, Lippo Cikarang",
  address: "The Hive Uptown, Lippo Cikarang, Cikarang Selatan, Kabupaten Bekasi, Jawa Barat",
  rating: "5.0",
  reviewCount: "470",
  whatsappDisplay: "+62 877-2387-4400",
  whatsappHref: "https://wa.me/6287723874400",
  instagramHandle: "@wulumata",
  instagramHref: "https://www.instagram.com/wulumata/",
  hours: "Setiap hari • 09:00 – 20:00 WIB (By Appointment)",
} as const;

export const STUDIO_MODES: StudioMode[] = [
  {
    id: "lash",
    shortName: "Lash",
    modeName: "Lash Mode",
    tagline: "Featherlight lift. Zero heaviness.",
    heroSummary:
      "Eyelash extension presisi dengan mapping bentuk mata personal — dari Classic natural hingga Wispy & Russian Volume yang ringan sepanjang hari.",
    accent: "#D6336C",
    accentSoft: "rgba(214, 51, 108, 0.14)",
    washStart: "#FFF6F9",
    washEnd: "#FFE0EC",
    image: "/images/wulumata-lash.jpg",
    imageAlt: "Macro editorial portrait of featherlight wispy eyelash extensions at Wulumata Beauty Studio",
    facts: {
      technique: "Custom Eye-Shape Mapping (1:1 & Handmade Fan)",
      duration: "90 – 120 Menit",
      retention: "4 – 6 Minggu (dengan aftercare tepat)",
      finish: "Featherlight Matte Silk / Wispy",
      careNote: "Bebas uap air & minyak 24 jam pertama",
    },
    sensoryLine: "Dirancang mengikuti lengkung alami bulu mata Anda — nyaman tanpa rasa menusuk.",
    sensoryNotes: [
      { label: "Ultra-Light Fiber", desc: "Serat halus 0.05–0.07mm yang tidak membebani akar bulu mata asli." },
      { label: "Isolated Precision", desc: "Setiap helai dipasang terpisah agar pertumbuhan bulu mata tetap sehat." },
      { label: "Low-Fume Bond", desc: "Lem berkualitas salon untuk kenyamanan mata sensitif selama sesi." },
    ],
    hotspots: [
      {
        id: "lash-mapping",
        x: 36,
        y: 38,
        title: "Custom Eye Mapping",
        detail: "Setiap sesi dimulai dengan analisis bentuk kelopak dan arah tumbuh bulu mata agar hasil proporsional.",
      },
      {
        id: "lash-root",
        x: 62,
        y: 48,
        title: "1mm Root Clearance",
        detail: "Jarak aman dari garis kelopak menjaga sirkulasi pori dan membuat hasil terasa seperti bulu mata sendiri.",
      },
      {
        id: "lash-curl",
        x: 48,
        y: 66,
        title: "Soft Tapered Tips",
        detail: "Ujung serat meruncing alami menghasilkan siluet lembut yang tetap rapi tanpa maskara.",
      },
    ],
    options: [
      { id: "classic", label: "Classic Natural", subtitle: "Tampilan bersih seperti maskara halus", duration: "90 min" },
      { id: "wispy", label: "Wispy / Anime Set", subtitle: "Dimensi bertekstur, lembut, dan modern", duration: "110 min" },
      { id: "volume", label: "Soft Russian Volume", subtitle: "Penuh namun tetap ringan & fluffy", duration: "120 min" },
    ],
    finePrint: "Konsultasi mapping personal · Termasuk spoolie brush & panduan aftercare",
  },
  {
    id: "brow",
    shortName: "Brow",
    modeName: "Brow Mode",
    tagline: "Structured frame. Effortless symmetry.",
    heroSummary:
      "Perawatan alis arsitektural — mulai dari Brow Bomber, Lamination, hingga shaping dan tinting yang merapikan arah rambut alis tanpa kesan kaku.",
    accent: "#B54572",
    accentSoft: "rgba(181, 69, 114, 0.14)",
    washStart: "#FFF6F9",
    washEnd: "#F9E2EC",
    image: "/images/wulumata-brow.jpg",
    imageAlt: "Sculpted feathery laminated eyebrows in soft architectural studio lighting",
    facts: {
      technique: "Brow Lamination, Architectural Shaping & Keratin Tint",
      duration: "45 – 60 Menit",
      retention: "5 – 7 Minggu",
      finish: "Feathery, Clean & Sculpted",
      careNote: "Sisir mengikuti arah alami tiap pagi",
    },
    sensoryLine: "Alis yang membingkai wajah secara proporsional tanpa perlu menggambar ulang setiap hari.",
    sensoryNotes: [
      { label: "Keratin Infusion", desc: "Menjaga kelembutan helaian rambut alis agar tetap lentur dan sehat." },
      { label: "Golden-Ratio Trim", desc: "Proporsi lengkung disesuaikan dengan struktur tulang wajah Anda." },
      { label: "Natural Pigment", desc: "Pilihan tint lembut yang menyatu dengan warna rambut asli." },
    ],
    hotspots: [
      {
        id: "brow-arch",
        x: 54,
        y: 34,
        title: "Balanced Arch Mapping",
        detail: "Penentuan titik puncak alis yang mempertegas ekspresi tanpa terlihat berlebihan.",
      },
      {
        id: "brow-texture",
        x: 34,
        y: 52,
        title: "Feathery Upward Lift",
        detail: "Teknik laminasi lembut yang menata arah helaian alis agar tampak lebih penuh.",
      },
      {
        id: "brow-edge",
        x: 70,
        y: 58,
        title: "Clean Tail Finish",
        detail: "Garis ujung alis rapi dengan perawatan kulit sekitar yang menenangkan.",
      },
    ],
    options: [
      { id: "shaping", label: "Brow Shaping & Trim", subtitle: "Perapian proporsional sesuai bentuk wajah", duration: "30 min" },
      { id: "lamination", label: "Brow Bomber / Lamination", subtitle: "Efek feathery rapi & lebih penuh", duration: "50 min" },
      { id: "combo", label: "Lamination + Soft Tint", subtitle: "Paket lengkap dimensi & warna natural", duration: "60 min" },
    ],
    finePrint: "Produk lembut ramah kulit sensitif · Termasuk soothing brow balm",
  },
  {
    id: "nail",
    shortName: "Nail",
    modeName: "Nail Mode",
    tagline: "Clean cuticles. Sculptural gloss.",
    heroSummary:
      "Manicure, pedicure, dan nail art presisi bergaya minimalis hingga Japanese gel — fokus pada kutikula bersih, lapisan tipis kuat, dan kilau tahan lama.",
    accent: "#E85D75",
    accentSoft: "rgba(232, 93, 117, 0.14)",
    washStart: "#FFF6F9",
    washEnd: "#FFE3E8",
    image: "/images/wulumata-nail.jpg",
    imageAlt: "Minimalist glossy Japanese gel nail art hands resting on raw travertine stone",
    facts: {
      technique: "Dry Cuticle Prep + Builder Gel / Japanese Nail Art",
      duration: "60 – 120 Menit",
      retention: "3 – 5 Minggu",
      finish: "Glass Gloss / Milky Sheer / Fine Chrome",
      careNote: "Gunakan cuticle oil rutin agar kilau terjaga",
    },
    sensoryLine: "Detail kecil di ujung jari yang langsung terasa rapi saat mengetik, menggenggam, dan beraktivitas.",
    sensoryNotes: [
      { label: "Sterilized Tools", desc: "Seluruh instrumen manicure disterilkan ketat sebelum setiap klien." },
      { label: "Apex Balance", desc: "Struktur gel tipis namun kokoh sehingga kuku tidak mudah patah." },
      { label: "Curated Palette", desc: "Koleksi warna sheer, neutral, hingga chrome minimalis modern." },
    ],
    hotspots: [
      {
        id: "nail-cuticle",
        x: 42,
        y: 44,
        title: "Clean Cuticle Line",
        detail: "Pembersihan kutikula presisi membuat warna gel tampak menyatu mulus dari pangkal kuku.",
      },
      {
        id: "nail-gloss",
        x: 60,
        y: 35,
        title: "High-Shine Top Seal",
        detail: "Lapisan pelindung anti-kusam menjaga efek glass finish selama berminggu-minggu.",
      },
      {
        id: "nail-shape",
        x: 52,
        y: 68,
        title: "Symmetrical Filing",
        detail: "Bentuk almond, oval, atau squoval dikikir simetris sesuai proporsi jari.",
      },
    ],
    options: [
      { id: "mani-gel", label: "Classic Gel Manicure", subtitle: "Cuticle care + solid / sheer gel color", duration: "60 min" },
      { id: "nail-art", label: "Signature Nail Art", subtitle: "Cat-eye, chrome, atau custom minimalist art", duration: "105 min" },
      { id: "mani-pedi", label: "Mani + Pedi Complete", subtitle: "Perawatan kuku tangan & kaki menyeluruh", duration: "120 min" },
    ],
    finePrint: "Sterilisasi alat standar studio · Tersedia gel removal lembut tanpa merusak kuku",
  },
  {
    id: "glow",
    shortName: "Glow",
    modeName: "Glow Mode",
    tagline: "Your own features, awakened.",
    heroSummary:
      "Kombinasi perawatan cepat tanpa ekstensi — Keratin Lash Lift, Brow Lift, dan express nail care untuk Anda yang menyukai tampilan bersih siap jalan.",
    accent: "#C04B8C",
    accentSoft: "rgba(192, 75, 140, 0.14)",
    washStart: "#FFF6F9",
    washEnd: "#F9E0F0",
    image: "/images/wulumata-studio.jpg",
    imageAlt: "Serene minimalist interior of Wulumata Beauty Studio with travertine stone and warm plaster walls",
    facts: {
      technique: "Keratin Lash Lift + Brow Tidy + Express Care",
      duration: "60 – 90 Menit",
      retention: "6 – 8 Minggu (Lash Lift)",
      finish: "Zero-Maintenance Natural Glow",
      careNote: "Cocok untuk jadwal padat & travel",
    },
    sensoryLine: "Satu sesi tenang di The Hive Uptown — keluar studio dengan tampilan segar tanpa makeup tebal.",
    sensoryNotes: [
      { label: "Own-Lash Lift", desc: "Melentikkan bulu mata asli dari pangkal dengan nutrisi keratin." },
      { label: "Calm Studio Pace", desc: "Suasana studio tenang dan bersih di The Hive Uptown, Lippo Cikarang." },
      { label: "Time-Efficient", desc: "Bisa digabung dalam satu jadwal kunjungan tanpa perlu bolak-balik." },
    ],
    hotspots: [
      {
        id: "glow-space",
        x: 32,
        y: 52,
        title: "Calm Private Setting",
        detail: "Interior hangat dan rapi di The Hive Uptown dirancang agar setiap sesi terasa seperti jeda istirahat.",
      },
      {
        id: "glow-hygiene",
        x: 56,
        y: 44,
        title: "Hospital-Grade Hygiene",
        detail: "Linen bersih, peralatan steril, dan ruang perawatan yang selalu disanitasi antar tamu.",
      },
      {
        id: "glow-host",
        x: 74,
        y: 62,
        title: "Appointment-First Flow",
        detail: "Sistem reservasi via WhatsApp memastikan terapis fokus penuh tanpa terburu-buru.",
      },
    ],
    options: [
      { id: "lash-lift", label: "Keratin Lash Lift", subtitle: "Lentik alami tahan hingga 6–8 minggu", duration: "60 min" },
      { id: "lift-brow", label: "Lash Lift + Brow Shaping", subtitle: "Bingkai mata & alis segar dalam 1 sesi", duration: "85 min" },
      { id: "full-refresh", label: "Studio Reset Combo", subtitle: "Lash Lift + Brow + Express Gel", duration: "120 min" },
    ],
    finePrint: "Reservasi langsung via WhatsApp +62 877-2387-4400 · The Hive Uptown, Lippo Cikarang",
  },
];
