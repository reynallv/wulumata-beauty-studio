"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowUp,
  ArrowUpRight,
  Clock,
  Globe,
  MapPin,
  Moon,
  Send,
  Sparkles,
  Sun,
  X,
} from "lucide-react";

export type Lang = "id" | "en";

export interface SwitcherItem {
  id: string;
  name: string;
  subtitle: string;
  badge: string;
  image: string;
  accent: string;
}

export interface ChatbotConfig {
  studioName: string;
  location: string;
  hours: string;
  whatsappDisplay: string;
  whatsappHref: string;
  accent: string;
  quickPrompts: { id: string; en: string }[];
  replyBuilder: (input: string, lang: Lang) => string;
}

export interface ModernNavbarMode {
  id: string;
  label: string;
  accent: string;
}

export interface ModernNavbarProps {
  brandName: string;
  locationBadge: string;
  accent: string;
  modes: ModernNavbarMode[];
  activeModeId: string;
  onSelectMode: (id: string) => void;
  onOpenMobileSheet: () => void;
  dark: boolean;
  onToggleDark: () => void;
  lang: Lang;
  onToggleLang: () => void;
  ctaLabel: string;
  ctaHref?: string;
  onCtaClick?: () => void;
  progressRef?: React.RefObject<HTMLDivElement | null>;
}

export interface ModernFooterProps {
  brandWordmark: string;
  fullName: string;
  tagline: string;
  address: string;
  hours: string;
  ratingBadge: string;
  accent: string;
  modes: { id: string; name: string; badge: string }[];
  onSelectMode: (id: string) => void;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  mapsHref: string;
  contactLabel: string;
  lang: Lang;
}

const ID_TO_EN_PHRASES: [RegExp, string][] = [
  // RichSections Live Status, Before-After, Bundle Estimator & Sentiment Wall
  [/Sedang Buka ·/gi, "Open Now ·"],
  [/Booking WA 24 Jam ·/gi, "24/7 WhatsApp Booking ·"],
  [/Mengapa Pelanggan Memilih /gi, "Why Clients Choose "],
  [/Lihat Ulasan Asli di Google Maps/gi, "View Verified Google Maps Reviews"],
  [/Ringkasan Ulasan Lokal/gi, "Verified Local Review Summary"],
  [/Lanjut Booking Paket/gi, "Proceed to Bundle Booking"],
  [/Tambah Paket/gi, "Add to Bundle"],
  [/Di Paket/gi, "In Bundle"],
  [/\+ Paket/gi, "+ Bundle"],
  [/Layanan Dipilih/gi, "Services Selected"],
  [/Total Estimasi:/gi, "Estimated Total:"],
  [/Geser cepat:/gi, "Quick compare:"],
  [/WhatsApp Resmi/gi, "Official WhatsApp"],
  [/pada beberapa layanan sekaligus untuk menghitung total estimasi waktu kunjungan Anda\./gi, "on multiple services to calculate your estimated total visit duration."],
  [/\b(\d+(?:–\d+)?)\s*mnt\b/gi, "$1 min"],
  [/\b(\d+(?:\.\d+)?)\s*jam\b/gi, "$1 hr"],
  [/\b(\d+)\s*menit\b/gi, "$1 min"],
  // Common UI, Headings, Navigation & CTAs
  [/Rincian Layanan & Estimasi Durasi/gi, "Service Menu & Estimated Duration"],
  [/Tanyakan harga & promo terbaru/gi, "Ask for latest price & promo"],
  [/Pilih layanan →/gi, "Select service →"],
  [/Alur Pelayanan di /gi, "Experience Flow at "],
  [/Pertanyaan yang Sering Ditanyakan/gi, "Frequently Asked Questions"],
  [/Semua informasi penting soal layanan, durasi, dan jadwal kunjungan di /gi, "Key information about services, durations, and visiting "],
  [/Panduan Cepat/gi, "Quick Guides"],
  [/Masih ada pertanyaan lain\?/gi, "Still have questions?"],
  [/Klik AI Concierge →/gi, "Open AI Concierge →"],
  [/Buka di Google Maps/gi, "Open in Google Maps"],
  [/Buka Google Maps/gi, "Open Google Maps"],
  [/Petunjuk Arah Google Maps/gi, "Google Maps Directions"],
  [/Booking via WhatsApp/gi, "Book via WhatsApp"],
  [/Booking WhatsApp/gi, "WhatsApp Booking"],
  [/Booking Tanpa Antre/gi, "Skip-Queue Booking"],
  [/Booking Kursi Sekarang/gi, "Reserve a Chair Now"],
  [/Booking Kursi/gi, "Book Chair"],
  [/Booking Sesi Foto/gi, "Book Photo Session"],
  [/Booking Sesi/gi, "Book Session"],
  [/Booking Klinik/gi, "Book Clinic Visit"],
  [/Tanya Slot via Instagram/gi, "Check Slots via Instagram"],
  [/Daftar via Instagram/gi, "Register via Instagram"],
  [/Cek Jadwal di Instagram/gi, "Check Schedule on Instagram"],
  [/Cek Jadwal & Daftar/gi, "View Schedule & Join"],
  [/Estimasi & Booking/gi, "Estimate & Book"],
  [/Lihat spesifikasi/gi, "View specs"],
  [/Lihat detail studio/gi, "View studio specs"],
  [/Detail standar/gi, "Craft details"],
  [/Detail kelas/gi, "Class details"],
  [/Pilih mode/gi, "Switch mode"],
  [/Pilih perawatan/gi, "Switch treatment"],
  [/Pilih bar/gi, "Switch bar"],
  [/Pilih divisi/gi, "Switch division"],
  [/Pilih seduhan/gi, "Switch brew"],
  [/Geser atau ketuk/gi, "Drag or tap"],
  [/Detail Terpilih/gi, "Selected Detail"],
  [/Semua Layanan/gi, "All Services"],
  [/Lokasi & Maps/gi, "Location & Maps"],
  [/WORKSHOP & LOKASI/g, "WORKSHOP & LOCATION"],
  [/OUTLET & LOKASI/g, "OUTLET & LOCATION"],
  [/STUDIO & LOKASI/g, "STUDIO & LOCATION"],
  [/KLINIK & LOKASI/g, "CLINIC & LOCATION"],
  [/LOKASI & JAM OPERASIONAL/g, "LOCATION & HOURS"],
  [/EKSPLORASI MODE LAYANAN/g, "EXPLORE SERVICE MODES"],
  [/KONTAK LANGSUNG/g, "DIRECT CONTACT"],
  [/Ukuran Kendaraan/gi, "Vehicle Size"],
  [/Preferensi Gaya Rambut/gi, "Preferred Cut Style"],
  [/Preferensi Level & Waktu/gi, "Level & Time Preference"],
  [/Jenis Anabul/gi, "Pet Category"],
  [/Jumlah Peserta Sesi/gi, "Session Group Size"],
  [/Setiap hari/gi, "Open daily"],
  [/Senin – Minggu/gi, "Monday – Sunday"],
  [/Senin – Jumat/gi, "Monday – Friday"],
  [/Sabtu – Minggu/gi, "Saturday – Sunday"],
  [/khusus wanita/gi, "ladies-only"],
  [/khusus muslimah/gi, "Muslimah-only"],
  [/Konsultasi AI/gi, "Ask AI"],
  [/Tutup AI/gi, "Close AI"],
  [/Online · Instan/gi, "Online · Instant"],
  [/Ingin konsultasi dengan AI\?/gi, "Want to consult with AI?"],
  [/Tanya rekomendasi layanan, durasi & lokasi secara instan\./gi, "Ask for service advice, duration & directions instantly."],
  [/Tulis pertanyaan Anda\.\.\./gi, "Type your question..."],
  [/Konfirmasi jadwal, ketersediaan slot, dan daftar harga terbaru langsung melalui admin resmi\./gi, "Confirm schedules, slot availability, and latest pricing directly via official admin."],

  // Key Headlines & Multi-Word Domain Phrases
  [/Kilau cermin\. Proteksi jangka panjang\./gi, "Mirror gloss. Long-term protection."],
  [/Hapus baret halus\. Kembalikan warna asli\./gi, "Erase swirl marks. Restore true color."],
  [/Kabin higienis\. Nyaman untuk keluarga\./gi, "Hygienic cabin. Comfortable for family."],
  [/Cuci aman anti-baret\. Mesin rapi bersih\./gi, "Scratch-safe wash. Spotless engine bay."],
  [/Potongan tajam\. Rapi sepanjang minggu\./gi, "Sharp cuts. Crisp all week long."],
  [/Cukur bersih\. Kulit tenang tanpa iritasi\./gi, "Clean shave. Calm, irritation-free skin."],
  [/Rambut samping rapi\. Volume natural\./gi, "Tamed sides. Natural effortless volume."],
  [/Kulit kepala segar\. Bebas penat kerja\./gi, "Fresh scalp. Release workday tension."],
  [/Tarik napas\. Lepaskan kaku tubuh\./gi, "Breathe deep. Release body stiffness."],
  [/Gerak mengalir\. Energi kembali penuh\./gi, "Flowing movement. Recharged energy."],
  [/Lembut, aman, dan menenangkan jiwa\./gi, "Gentle, safe, and deeply calming."],
  [/Postur tegap\. Otot inti lebih kuat\./gi, "Tall posture. Stronger core stability."],
  [/Anabul bersih, wangi, dan tetap tenang\./gi, "Clean, fresh, and calm pets."],
  [/Pemeriksaan teliti\. Penanganan cepat\./gi, "Thorough checkups. Prompt care."],
  [/Cegah penyakit\. Jaga usia panjang anabul\./gi, "Prevent illness. Support a long, healthy life."],
  [/Bepergian tenang\. Anabul terpantau dokter\./gi, "Travel worry-free. Vet-monitored boarding."],
  [/Abadikan momen terbaik bersama keluarga\./gi, "Capture timeless moments with your family."],
  [/Cerita berdua\. Elegan tanpa terikat cuaca\./gi, "Your story for two. Elegant, weather-proof studio."],
  [/Momen menanti buah hati yang tak terulang\./gi, "Unrepeatable moments awaiting your little one."],
  [/Kesan pertama profesional\. Gaya bebas maksimal\./gi, "Sharp professional impression. Effortless expression."],
  [/tidak harus lentur dulu untuk mulai yoga/gi, "you don't need to be flexible to start yoga"],
  [/tidak perlu bingung pose di depan kamera/gi, "no need to worry about posing in front of the camera"],
  [/di bawah pengawasan dokter hewan/gi, "under veterinary supervision"],
  [/di bawah pengawasan dokter/gi, "under doctor supervision"],
  [/di bawah lampu inspeksi/gi, "under inspection lights"],
  [/dokter hewan/gi, "veterinarian"],
  [/klinik hewan/gi, "veterinary clinic"],
  [/kulit kepala/gi, "scalp"],
  [/tulang belakang/gi, "spine"],
  [/otot inti/gi, "core muscles"],
  [/ruang ganti/gi, "changing room"],
  [/ruang tunggu/gi, "waiting lounge"],
  [/ruang mesin/gi, "engine bay"],
  [/ruang privat/gi, "private room"],
  [/ruangan tertutup privat/gi, "closed private rooms"],
  [/ibu hamil/gi, "expectant mothers"],
  [/buah hati/gi, "little one"],
  [/keluarga besar/gi, "extended family"],
  [/keluarga inti/gi, "immediate family"],
  [/daftar harga terbaru/gi, "latest price list"],
  [/jam operasional/gi, "operating hours"],
  [/akhir pekan/gi, "weekends"],
  [/sepulang kerja/gi, "after work"],
  [/tanpa antre/gi, "without queuing"],
  [/ramah pemula/gi, "beginner-friendly"],
  [/ramah hijab/gi, "hijab-friendly"],
  [/berhijab/gi, "hijab-wearing"],
  [/terapis wanita/gi, "female therapists"],
  [/pisau baru/gi, "fresh blade"],
  [/handuk hangat/gi, "hot towel"],
  [/jamur kaca/gi, "glass water spots"],
  [/baret halus/gi, "fine scratches"],
  [/cuci mobil/gi, "car wash"],
  [/salon mobil/gi, "car detailing studio"],
  [/potong rambut/gi, "haircut"],
  [/potong kuku/gi, "nail trim"],
  [/obat cacing/gi, "deworming"],
  [/buku vaksin resmi/gi, "official vaccination booklet"],
  [/anti-jamur/gi, "anti-fungal"],
  [/anti-kutu/gi, "anti-flea"],
  [/anti-baret/gi, "scratch-safe"],
  [/sebelum datang/gi, "before visiting"],
  [/saat ini/gi, "currently"],
  [/tergantung pada/gi, "depending on"],
  [/tergantung/gi, "depending on"],
  [/lengkap dengan/gi, "complete with"],
  [/dilengkapi dengan/gi, "equipped with"],
  [/dilengkapi/gi, "equipped with"],
  [/tersedia juga/gi, "also available"],
  [/sangat disarankan/gi, "highly recommended"],
  [/sangat cocok untuk/gi, "ideal for"],
  [/cocok untuk/gi, "ideal for"],
  [/berlokasi di/gi, "located at"],
  [/berada di/gi, "located at"],
  [/mudah diakses dari/gi, "easily accessible from"],
  [/mudah dijangkau/gi, "easy to reach"],
  [/klik titik/gi, "tap any pin"],
  [/pilih titik/gi, "select any pin"],
  [/sentuh titik/gi, "tap any pin"],
  [/untuk melihat/gi, "to explore"],
  [/SPESIFIKASI /g, "SPECIFICATIONS · "],
  [/^Semua$/g, "All"],
  [/^Hari Ini \/ Terdekat$/g, "Today / Earliest Slot"],
];

const ID_WORD_MAP: Record<string, string> = {
  // Connectors & Prepositions
  untuk: "for",
  dengan: "with",
  tanpa: "without",
  dan: "and",
  atau: "or",
  yang: "that",
  dari: "from",
  di: "at",
  ke: "to",
  pada: "on",
  dalam: "in",
  oleh: "by",
  agar: "so",
  supaya: "so",
  karena: "because",
  sehingga: "so that",
  hingga: "up to",
  sampai: "until",
  sebelum: "before",
  sesudah: "after",
  setelah: "after",
  selama: "during",
  saat: "when",
  ketika: "when",
  jika: "if",
  apabila: "if",
  namun: "however",
  tetapi: "but",
  serta: "as well as",
  maupun: "as well as",
  seperti: "such as",
  termasuk: "including",
  mulai: "starting",
  antara: "between",
  sekitar: "around",
  dekat: "near",
  lebih: "more",
  paling: "most",
  sangat: "very",
  tetap: "stays",
  sudah: "already",
  belum: "not yet",
  tidak: "not",
  bukan: "not",
  hanya: "only",
  juga: "also",
  bisa: "can",
  dapat: "can",
  akan: "will",
  harus: "must",
  perlu: "need",
  ingin: "want to",
  mau: "want to",
  kami: "we",
  anda: "you",
  semua: "all",
  seluruh: "all",
  setiap: "every",
  beberapa: "several",
  banyak: "many",
  lain: "other",
  lainnya: "others",
  sendiri: "own",
  langsung: "directly",
  rutin: "regular",
  harian: "daily",
  mingguan: "weekly",
  bulanan: "monthly",
  tahunan: "annual",
  terbaru: "latest",
  terbaik: "best",
  terpercaya: "trusted",
  terjaga: "well-maintained",
  terukur: "calibrated",
  terpandu: "guided",
  terpantau: "monitored",

  // Common Verbs & Actions
  menjaga: "maintaining",
  melindungi: "protecting",
  membersihkan: "cleaning",
  menghilangkan: "removing",
  mengurangi: "reducing",
  mengembalikan: "restoring",
  meningkatkan: "enhancing",
  membantu: "helping",
  memberikan: "providing",
  menyediakan: "offering",
  melayani: "serving",
  memilih: "choosing",
  pilih: "select",
  memastikan: "ensuring",
  memeriksa: "inspecting",
  mengecek: "checking",
  cek: "check",
  menyesuaikan: "tailoring",
  mengarahkan: "guiding",
  membuat: "making",
  menciptakan: "creating",
  menampilkan: "showcasing",
  menawarkan: "offering",
  merawat: "caring for",
  meredakan: "relieving",
  melemaskan: "relaxing",
  melenturkan: "stretching",
  memperkuat: "strengthening",
  membentuk: "shaping",
  merapikan: "tidying",
  mengangkat: "lifting",
  menyamarkan: "smoothing",
  mencegah: "preventing",
  mendapatkan: "getting",
  menikmati: "enjoying",
  datang: "visit",
  hubungi: "contact",
  kirim: "send",
  tanya: "ask",
  daftar: "register",
  pesan: "order",
  reservasi: "reserve",
  jadwalkan: "schedule",
  konfirmasi: "confirm",
  eksplorasi: "explore",
  lihat: "view",
  buka: "open",
  tutup: "close",
  bawa: "bring",
  gunakan: "use",
  menggunakan: "using",

  // Adjectives & Quality Terms
  aman: "safe",
  nyaman: "comfortable",
  bersih: "clean",
  higienis: "hygienic",
  lembut: "gentle",
  halus: "smooth",
  rapi: "neat",
  tajam: "sharp",
  segar: "fresh",
  hangat: "warm",
  dingin: "cool",
  sejuk: "cool",
  tenang: "calm",
  sabar: "patient",
  ramah: "friendly",
  teliti: "thorough",
  presisi: "precise",
  profesional: "professional",
  berpengalaman: "experienced",
  lengkap: "complete",
  menyeluruh: "comprehensive",
  mendalam: "deep",
  cepat: "fast",
  mudah: "easy",
  praktis: "practical",
  fleksibel: "flexible",
  maksimal: "maximum",
  optimal: "optimal",
  seimbang: "balanced",
  alami: "natural",
  elegan: "elegant",
  modern: "modern",
  klasik: "classic",
  privat: "private",
  eksklusif: "exclusive",
  spesialis: "specialist",
  favorit: "favorite",
  populer: "popular",
  berkualitas: "high-quality",
  resmi: "official",
  luas: "spacious",
  lega: "spacious",
  sehat: "healthy",
  wangi: "fragrant",
  ringan: "light",
  kaku: "stiff",
  pegal: "sore",
  kusam: "dull",
  lama: "long",
  baru: "new",
  asli: "original",
  panjang: "long",
  pendek: "short",
  kecil: "small",
  sedang: "medium",
  besar: "large",

  // Nouns across all 10 business domains
  layanan: "service",
  perawatan: "treatment",
  paket: "package",
  sesi: "session",
  kelas: "class",
  jadwal: "schedule",
  waktu: "time",
  durasi: "duration",
  estimasi: "estimate",
  harga: "price",
  biaya: "cost",
  lokasi: "location",
  alamat: "address",
  tempat: "place",
  kawasan: "area",
  area: "area",
  ruang: "room",
  ruangan: "rooms",
  fasilitas: "facilities",
  peralatan: "equipment",
  produk: "products",
  bahan: "materials",
  hasil: "results",
  proses: "process",
  tahap: "stage",
  tahapan: "steps",
  langkah: "step",
  standar: "standard",
  kualitas: "quality",
  pengalaman: "experience",
  suasana: "atmosphere",
  keamanan: "safety",
  kebersihan: "hygiene",
  kenyamanan: "comfort",
  privasi: "privacy",
  pelanggan: "guests",
  klien: "clients",
  peserta: "participants",
  tamu: "guests",
  tim: "team",
  staf: "staff",
  instruktur: "instructor",
  kapster: "barber",
  fotografer: "photographer",
  barista: "barista",
  dokter: "doctor",
  wanita: "women",
  pria: "men",
  anak: "kids",
  keluarga: "family",
  pasangan: "couples",
  sahabat: "friends",
  pemula: "beginners",
  rambut: "hair",
  bulu: "coat",
  mata: "eyes",
  alis: "brows",
  wajah: "face",
  kulit: "skin",
  kuku: "nails",
  tubuh: "body",
  kepala: "head",
  bahu: "shoulders",
  leher: "neck",
  punggung: "back",
  pinggang: "lower back",
  pinggul: "hips",
  kaki: "legs",
  tangan: "hands",
  otot: "muscles",
  postur: "posture",
  napas: "breath",
  pernapasan: "breathing",
  peregangan: "stretching",
  relaksasi: "relaxation",
  pijat: "massage",
  keramas: "wash",
  jenggot: "beard",
  kumis: "mustache",
  potongan: "cut",
  gaya: "style",
  warna: "color",
  kilau: "gloss",
  lapisan: "layer",
  proteksi: "protection",
  cat: "paint",
  bodi: "body",
  kaca: "glass",
  lampu: "headlamps",
  kabin: "cabin",
  jok: "seats",
  karpet: "carpets",
  mesin: "engine",
  velg: "wheels",
  mobil: "car",
  kendaraan: "vehicle",
  kopi: "coffee",
  biji: "beans",
  seduhan: "brew",
  gelas: "cup",
  rasa: "flavor",
  aroma: "aroma",
  susu: "milk",
  anabul: "pets",
  hewan: "pets",
  kucing: "cats",
  anjing: "dogs",
  telinga: "ears",
  mandi: "bath",
  vaksin: "vaccine",
  vaksinasi: "vaccination",
  steril: "spay/neuter",
  penitipan: "boarding",
  kandang: "kennels",
  pakan: "food",
  obat: "medicine",
  penyakit: "illness",
  kesehatan: "health",
  pemeriksaan: "checkup",
  konsultasi: "consultation",
  penanganan: "care",
  pemulihan: "recovery",
  foto: "photo",
  potret: "portrait",
  wisuda: "graduation",
  tema: "themes",
  konsep: "concepts",
  latar: "backdrops",
  pencahayaan: "lighting",
  kamera: "camera",
  cetak: "prints",
  busana: "outfits",
  momen: "moments",
  kenangan: "memories",
  undangan: "invitations",
  kantor: "office",
  perusahaan: "corporate",
  parkir: "parking",
  antrean: "queue",
  slot: "slots",
  ulasan: "reviews",
  pertanyaan: "questions",
  jawaban: "answers",
  informasi: "information",
  panduan: "guide",
  catatan: "notes",
  laporan: "updates",
  pilihan: "options",
  kebutuhan: "needs",
  manfaat: "benefits",
  keunggulan: "advantages",
  detik: "sec",
  mnt: "min",
  menit: "mins",
  jam: "hrs",
  hari: "days",
  minggu: "weeks",
  bulan: "months",
  tahun: "years",
  orang: "people",
  pagi: "morning",
  siang: "afternoon",
  sore: "evening",
  malam: "night",
};

function matchCase(source: string, target: string): string {
  if (source === source.toUpperCase() && source.length > 1) return target.toUpperCase();
  if (source[0] === source[0].toUpperCase()) {
    return target.charAt(0).toUpperCase() + target.slice(1);
  }
  return target;
}

function translateIndonesianToEnglish(raw: string): string {
  let out = raw;
  // Pass 1: Multi-word Indonesian phrases & headlines
  for (const [pattern, replacement] of ID_TO_EN_PHRASES) {
    out = out.replace(pattern, replacement);
  }
  // Pass 2: Comprehensive word-boundary translation for remaining Indonesian prose
  out = out.replace(/\b([A-Za-z]+)\b/g, (word) => {
    const lower = word.toLowerCase();
    const mapped = ID_WORD_MAP[lower];
    if (!mapped) return word;
    return matchCase(word, mapped);
  });
  return out;
}

export function useThemeAndLang() {
  const [dark, setDark] = useState(false);
  const [lang, setLang] = useState<Lang>("id");
  const originalTextMap = useRef<WeakMap<Text, string>>(new WeakMap());

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
  }, [dark]);

  useEffect(() => {
    document.documentElement.lang = lang;
    const map = originalTextMap.current;

    const processNode = (node: Node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        const textNode = node as Text;
        const parentTag = textNode.parentElement?.tagName;
        if (parentTag === "SCRIPT" || parentTag === "STYLE" || parentTag === "NOSCRIPT") return;
        const val = textNode.nodeValue;
        if (!val || !val.trim()) return;

        if (lang === "en") {
          if (!map.has(textNode)) {
            map.set(textNode, val);
          }
          const base = map.get(textNode) ?? val;
          const translated = translateIndonesianToEnglish(base);
          if (translated !== textNode.nodeValue) {
            textNode.nodeValue = translated;
          }
        } else {
          if (map.has(textNode)) {
            const orig = map.get(textNode)!;
            if (textNode.nodeValue !== orig) {
              textNode.nodeValue = orig;
            }
            map.delete(textNode);
          }
        }
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        node.childNodes.forEach(processNode);
      }
    };

    let isTranslating = false;
    const runSafely = (fn: () => void) => {
      if (isTranslating) return;
      isTranslating = true;
      try {
        fn();
      } finally {
        isTranslating = false;
      }
    };

    runSafely(() => processNode(document.body));

    if (lang !== "en") return;

    const observer = new MutationObserver((mutations) => {
      runSafely(() => {
        for (const m of mutations) {
          if (m.type === "characterData" && m.target.nodeType === Node.TEXT_NODE) {
            const tn = m.target as Text;
            map.set(tn, tn.nodeValue ?? "");
            processNode(tn);
          } else {
            m.addedNodes.forEach(processNode);
          }
        }
      });
    });
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
    return () => observer.disconnect();
  }, [lang]);

  return {
    dark,
    toggleDark: () => setDark((d) => !d),
    lang,
    toggleLang: () => setLang((l) => (l === "id" ? "en" : "id")),
  };
}

/** Animated SVG AI Mascot (expressive geometric bot with blinking eyes + orbiting halo) */
export function AiMascotAvatar({
  accent,
  size = 44,
  animated = true,
}: {
  accent: string;
  size?: number;
  animated?: boolean;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={animated ? "ai-mascot-bob shrink-0" : "shrink-0"}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="mascotBody" x1="10" y1="8" x2="54" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
          <stop offset="100%" stopColor="#EAECEF" stopOpacity="0.92" />
        </linearGradient>
        <linearGradient id="mascotVisor" x1="16" y1="22" x2="48" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#14161A" />
          <stop offset="100%" stopColor="#262A33" />
        </linearGradient>
      </defs>

      {/* Outer subtle orbit ring */}
      <circle
        cx="32"
        cy="32"
        r="29"
        stroke={accent}
        strokeOpacity="0.32"
        strokeWidth="1.5"
        strokeDasharray="6 5"
        className={animated ? "ai-mascot-spin" : undefined}
        style={{ transformOrigin: "32px 32px" }}
      />

      {/* Antenna glow */}
      <line x1="32" y1="12" x2="32" y2="17" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="32" cy="10" r="3.5" fill={accent} />

      {/* Ears */}
      <rect x="9" y="27" width="5" height="12" rx="2.5" fill={accent} />
      <rect x="50" y="27" width="5" height="12" rx="2.5" fill={accent} />

      {/* Head shell */}
      <rect
        x="13"
        y="16"
        width="38"
        height="34"
        rx="14"
        fill="url(#mascotBody)"
        stroke={accent}
        strokeWidth="2"
      />

      {/* Dark glass visor */}
      <rect x="18" y="23" width="28" height="18" rx="9" fill="url(#mascotVisor)" />

      {/* Blinking glowing eyes */}
      <g className={animated ? "ai-mascot-blink" : undefined} style={{ transformOrigin: "32px 32px" }}>
        <rect x="23" y="29" width="5.5" height="6.5" rx="2.75" fill={accent} />
        <rect x="35.5" y="29" width="5.5" height="6.5" rx="2.75" fill={accent} />
        <circle cx="24.8" cy="30.8" r="1.1" fill="#FFFFFF" />
        <circle cx="37.3" cy="30.8" r="1.1" fill="#FFFFFF" />
      </g>

      {/* Friendly smile arc */}
      <path
        d="M28.5 37.5C29.8 38.8 34.2 38.8 35.5 37.5"
        stroke="#FFFFFF"
        strokeOpacity="0.85"
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* Floating sparkle star */}
      <path
        d="M52 13L53.2 16.2L56.4 17.4L53.2 18.6L52 21.8L50.8 18.6L47.6 17.4L50.8 16.2L52 13Z"
        fill={accent}
      />
    </svg>
  );
}

/** Exact mobile/desktop pill trigger matching uploaded mode.calmtechpro.com screenshot */
export function SwitchModePill({
  accent,
  label,
  onClick,
}: {
  accent: string;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-2 rounded-full border border-current/20 bg-[var(--surface-pill)] px-3 py-1.5 text-xs font-semibold text-[var(--fg-main)] shadow-xs transition-all hover:border-current/45 hover:scale-[1.02] cursor-pointer"
    >
      <span
        className="relative inline-flex h-4 w-7 items-center rounded-full p-0.5 transition-colors"
        style={{ backgroundColor: accent }}
        aria-hidden="true"
      >
        <span className="ml-auto block h-3 w-3 rounded-full bg-white shadow-xs" />
      </span>
      <span className="whitespace-nowrap">{label}</span>
    </button>
  );
}

function LangFlag({ lang }: { lang: Lang }) {
  if (lang === "id") {
    return (
      <svg viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[2px] border border-black/15 shadow-2xs" aria-hidden="true">
        <rect width="24" height="8" fill="#CE1126" />
        <rect y="8" width="24" height="8" fill="#FFFFFF" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[2px] border border-black/15 shadow-2xs" aria-hidden="true">
      <rect width="24" height="16" fill="#012169" />
      <path d="M0 0L24 16M24 0L0 16" stroke="#FFFFFF" strokeWidth="3" />
      <path d="M0 0L24 16M24 0L0 16" stroke="#C8102E" strokeWidth="1.5" />
      <path d="M12 0V16M0 8H24" stroke="#FFFFFF" strokeWidth="5" />
      <path d="M12 0V16M0 8H24" stroke="#C8102E" strokeWidth="3" />
    </svg>
  );
}

/** Compact Unified Glass Capsule for Dark Mode + ID/EN controls */
export function UtilityControls({
  dark,
  onToggleDark,
  lang,
  onToggleLang,
}: {
  dark: boolean;
  onToggleDark: () => void;
  lang: Lang;
  onToggleLang: () => void;
}) {
  return (
    <div className="inline-flex items-center rounded-full border border-current/15 bg-[var(--surface-elevated)]/85 p-0.5 backdrop-blur-md">
      <button
        type="button"
        onClick={onToggleLang}
        aria-label="Switch language ID/EN"
        className="inline-flex h-7 items-center gap-1.5 rounded-full px-2.5 font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-[var(--fg-main)] transition-all hover:bg-current/8 cursor-pointer"
      >
        <LangFlag lang={lang} />
        <span>{lang.toUpperCase()}</span>
      </button>
      <span className="h-3.5 w-px bg-current/15" aria-hidden="true" />
      <button
        type="button"
        onClick={onToggleDark}
        aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
        className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[var(--fg-main)] transition-all hover:bg-current/8 cursor-pointer"
      >
        {dark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
      </button>
    </div>
  );
}

/** Modern Architectural Floating Dock Navbar */
export function ModernNavbar({
  brandName,
  accent,
  modes,
  activeModeId,
  onSelectMode,
  onOpenMobileSheet,
  dark,
  onToggleDark,
  lang,
  onToggleLang,
  ctaLabel,
  ctaHref,
  onCtaClick,
  progressRef,
}: ModernNavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollPct(Math.min(100, Math.max(0, (y / max) * 100)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const jumpTo = (target: string) => {
    setMobileMenuOpen(false);
    if (target === "top") {
      window.dispatchEvent(new CustomEvent("lenis-scroll-to", { detail: 0 }));
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const candidates =
      target === "menu"
        ? ["#menu", "#layanan", "#services"]
        : target === "faq"
        ? ["#faq", "#panduan"]
        : ["#lokasi", "#location", "#maps", "#footer"];
    for (const sel of candidates) {
      const el = document.querySelector(sel);
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 92;
        window.dispatchEvent(new CustomEvent("lenis-scroll-to", { detail: y }));
        window.scrollTo({ top: y, behavior: "smooth" });
        return;
      }
    }
    if (target === "lokasi") {
      const footer = document.querySelector("footer");
      if (footer) {
        const y = footer.getBoundingClientRect().top + window.scrollY - 92;
        window.dispatchEvent(new CustomEvent("lenis-scroll-to", { detail: y }));
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    }
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      {/* CODEGORITMA.ID CLICKABLE DEMO WATERMARK HEADER RIBBON */}
      <a
        href="https://codegoritma.id"
        target="_blank"
        rel="noreferrer"
        className="pointer-events-auto group flex w-full items-center justify-center gap-2 border-b border-white/10 bg-[#0B0A10]/94 px-3 py-1.5 text-[11px] font-medium text-white/90 backdrop-blur-md transition-colors hover:bg-[#14121C]"
      >
        <span
          className="h-1.5 w-1.5 shrink-0 animate-pulse rounded-full"
          style={{ backgroundColor: accent }}
        />
        <span className="truncate">
          {lang === "id"
            ? "Website demo ini dibuat oleh "
            : "This demo website is crafted by "}
          <strong className="font-bold text-white underline decoration-white/40 underline-offset-2 group-hover:decoration-white">
            codegoritma.id
          </strong>
        </span>
        <span
          className="hidden items-center gap-0.5 rounded-full px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-white sm:inline-flex"
          style={{ backgroundColor: accent }}
        >
          <span>{lang === "id" ? "Kunjungi" : "Visit"}</span>
          <ArrowUpRight className="h-2.5 w-2.5" />
        </span>
        <ArrowUpRight className="h-3 w-3 shrink-0 text-white/75 sm:hidden" />
      </a>

      <div className="px-3 pt-2 sm:px-6 sm:pt-2.5">
        <div
          style={{
            boxShadow: scrolled
              ? "inset 0 1px 0 rgba(255,255,255,0.22), 0 18px 44px -16px rgba(0,0,0,0.32)"
              : "inset 0 1px 0 rgba(255,255,255,0.18), 0 10px 28px -14px rgba(0,0,0,0.16)",
          }}
          className={`pointer-events-auto relative mx-auto overflow-hidden rounded-[26px] border transition-all duration-500 ${
            scrolled
              ? "max-w-[1260px] border-current/16 bg-[var(--surface-card)]/92 backdrop-blur-2xl"
              : "max-w-[1420px] border-current/12 bg-[var(--surface-card)]/82 backdrop-blur-xl"
          }`}
        >
          <div className="flex h-14 items-center justify-between gap-2 px-4 sm:h-[62px] sm:px-6">
            {/* Clean Typographic Brand Wordmark + Live Status Accent Dot */}
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                jumpTo("top");
              }}
              className="group inline-flex shrink-0 items-center gap-2 text-lg font-extrabold leading-none tracking-[-0.045em] text-[var(--fg-main)] transition-opacity hover:opacity-80 sm:text-xl"
            >
              <span
                className="h-2 w-2 rounded-full transition-transform duration-300 group-hover:scale-125"
                style={{ backgroundColor: accent, boxShadow: `0 0 10px ${accent}88` }}
              />
              <span>{brandName}</span>
            </a>

            {/* Desktop Elevated Mode Dock + Quick Section Jump */}
            <div className="hidden items-center gap-2 lg:flex">
              <nav
                aria-label="Pilih mode layanan"
                className="flex items-center gap-1 rounded-full border border-current/10 bg-[var(--surface-elevated)]/90 p-1"
              >
                {modes.map((m) => {
                  const isActive = m.id === activeModeId;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => onSelectMode(m.id)}
                      style={
                        isActive
                          ? {
                              backgroundColor: m.accent,
                              color: "#FFFFFF",
                              boxShadow: `0 6px 18px -6px ${m.accent}aa`,
                            }
                          : undefined
                      }
                      className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-all duration-300 cursor-pointer ${
                        isActive
                          ? "scale-[1.02]"
                          : "text-[var(--fg-muted)] hover:bg-current/5 hover:text-[var(--fg-main)]"
                      }`}
                    >
                      {!isActive && (
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: m.accent }}
                        />
                      )}
                      <span>{m.label}</span>
                    </button>
                  );
                })}
              </nav>

              <div className="hidden items-center gap-0.5 pl-1 xl:flex">
                {[
                  { id: "menu", label: lang === "id" ? "Layanan" : "Menu" },
                  { id: "faq", label: "FAQ" },
                  { id: "lokasi", label: lang === "id" ? "Lokasi" : "Location" },
                ].map((link) => (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => jumpTo(link.id)}
                    className="rounded-full px-3 py-1.5 text-xs font-semibold text-[var(--fg-muted)] transition-colors hover:bg-current/6 hover:text-[var(--fg-main)] cursor-pointer"
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Mobile / Tablet Switch Mode Pill */}
            <div className="lg:hidden">
              <SwitchModePill
                accent={accent}
                label="Switch mode"
                onClick={onOpenMobileSheet}
              />
            </div>

            {/* Right Controls, Magnetic CTA & Mobile Quick Drawer Button */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              <UtilityControls
                dark={dark}
                onToggleDark={onToggleDark}
                lang={lang}
                onToggleLang={onToggleLang}
              />

              {ctaHref ? (
                <a
                  href={ctaHref}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    backgroundColor: accent,
                    boxShadow: `0 8px 22px -8px ${accent}bb`,
                  }}
                  className="group hidden items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold text-white transition-all hover:scale-[1.02] hover:brightness-110 sm:inline-flex"
                >
                  <span>{ctaLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onCtaClick}
                  style={{
                    backgroundColor: accent,
                    boxShadow: `0 8px 22px -8px ${accent}bb`,
                  }}
                  className="group hidden items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold text-white transition-all hover:scale-[1.02] hover:brightness-110 sm:inline-flex cursor-pointer"
                >
                  <span>{ctaLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              )}

              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                aria-label="Toggle quick navigation"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-current/15 bg-[var(--surface-elevated)]/85 text-[var(--fg-main)] transition-colors hover:bg-current/10 xl:hidden cursor-pointer"
              >
                {mobileMenuOpen ? <X className="h-4 w-4" /> : <Sparkles className="h-3.5 w-3.5" />}
              </button>
            </div>
          </div>

          {/* Sleek Expandable Quick-Nav Drawer (Mobile & Tablet) */}
          {mobileMenuOpen && (
            <div className="border-t border-current/10 bg-[var(--surface-card)]/96 px-4 py-3.5 backdrop-blur-2xl xl:hidden">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { id: "top", label: lang === "id" ? "Beranda" : "Home" },
                    { id: "menu", label: lang === "id" ? "Menu & Layanan" : "Services" },
                    { id: "faq", label: "FAQ" },
                    { id: "lokasi", label: lang === "id" ? "Lokasi & Maps" : "Location" },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => jumpTo(item.id)}
                      className="rounded-full border border-current/12 bg-[var(--surface-elevated)] px-3.5 py-1.5 text-xs font-semibold text-[var(--fg-main)] transition-colors hover:border-current/30 cursor-pointer"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
                {ctaHref ? (
                  <a
                    href={ctaHref}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setMobileMenuOpen(false)}
                    style={{ backgroundColor: accent }}
                    className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold text-white sm:hidden"
                  >
                    <span>{ctaLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onCtaClick?.();
                    }}
                    style={{ backgroundColor: accent }}
                    className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold text-white sm:hidden cursor-pointer"
                  >
                    <span>{ctaLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Hairline Glowing Scroll Progress inside Floating Dock */}
          <div className="h-[2px] w-full bg-current/8">
            <div
              ref={progressRef}
              className="h-full transition-[width,background-color] duration-150"
              style={{
                width: progressRef ? undefined : `${scrollPct}%`,
                backgroundColor: accent,
              }}
            />
          </div>
        </div>
      </div>
    </header>
  );
}

/** Modern Editorial Multi-Column Footer with Giant Wordmark & Ambient Glow */
export function ModernFooter({
  brandWordmark,
  fullName,
  tagline,
  address,
  hours,
  ratingBadge,
  accent,
  modes,
  onSelectMode,
  primaryCtaLabel,
  primaryCtaHref,
  mapsHref,
  contactLabel,
  lang,
}: ModernFooterProps) {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#0D0B0E] pt-16 pb-10 text-white">
      {/* Ambient Accent Glow */}
      <div
        className="pointer-events-none absolute -top-32 right-[-10%] h-80 w-80 rounded-full opacity-25 blur-[110px]"
        style={{ backgroundColor: accent }}
      />
      <div
        className="pointer-events-none absolute -bottom-24 left-[-8%] h-72 w-72 rounded-full opacity-20 blur-[100px]"
        style={{ backgroundColor: accent }}
      />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-10">
        {/* Top Action Banner */}
        <div className="flex flex-col justify-between gap-6 rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-md sm:p-8 lg:flex-row lg:items-center">
          <div>
            <div
              className="inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-white"
              style={{ backgroundColor: `${accent}33`, border: `1px solid ${accent}66` }}
            >
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              <span>{ratingBadge}</span>
            </div>
            <h3 className="mt-3 text-2xl font-extrabold tracking-[-0.03em] sm:text-3xl">
              {lang === "id"
                ? `Siap merasakan pengalaman terbaik di ${fullName}?`
                : `Ready to experience ${fullName}?`}
            </h3>
            <p className="mt-1.5 max-w-xl text-xs text-white/65 sm:text-sm">{tagline}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={primaryCtaHref}
              target="_blank"
              rel="noreferrer"
              style={{ backgroundColor: accent }}
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-bold text-white shadow-lg transition-transform hover:scale-[1.03] sm:text-sm"
            >
              <span>{primaryCtaLabel}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Kembali ke atas"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-all hover:border-white/40 hover:-translate-y-0.5 cursor-pointer"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* 3-Column Info Grid */}
        <div className="mt-12 grid gap-10 border-b border-white/10 pb-12 md:grid-cols-12">
          <div className="space-y-3 md:col-span-5">
            <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-white/50">
              {lang === "id" ? "LOKASI & JAM OPERASIONAL" : "LOCATION & HOURS"}
            </div>
            <div className="flex items-start gap-2.5 text-sm text-white/80">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" style={{ color: accent }} />
              <span>{address}</span>
            </div>
            <div className="flex items-start gap-2.5 text-sm text-white/75">
              <Clock className="mt-0.5 h-4 w-4 shrink-0" style={{ color: accent }} />
              <span>{hours}</span>
            </div>
            <div className="pt-2">
              <a
                href={mapsHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold underline underline-offset-4 transition-opacity hover:opacity-80"
                style={{ color: accent }}
              >
                <span>{lang === "id" ? "Petunjuk Arah Google Maps" : "Open in Google Maps"}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="md:col-span-4">
            <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-white/50">
              {lang === "id" ? "EKSPLORASI MODE LAYANAN" : "EXPLORE SERVICE MODES"}
            </div>
            <div className="mt-3 grid grid-cols-1 gap-2">
              {modes.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    onSelectMode(m.id);
                    window.dispatchEvent(new CustomEvent("lenis-scroll-to", { detail: 0 }));
    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="group flex items-center justify-between rounded-xl border border-white/8 bg-white/[0.03] px-3.5 py-2 text-left text-xs transition-all hover:border-white/25 hover:bg-white/[0.07] cursor-pointer"
                >
                  <span className="font-bold text-white group-hover:translate-x-0.5 transition-transform">
                    {m.name}
                  </span>
                  <span className="font-mono text-[10px] text-white/55">{m.badge}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-white/50">
              {lang === "id" ? "KONTAK LANGSUNG" : "DIRECT CONTACT"}
            </div>
            <div className="mt-3 space-y-2.5 text-sm">
              <a
                href={primaryCtaHref}
                target="_blank"
                rel="noreferrer"
                className="block font-bold text-white hover:underline"
              >
                {contactLabel}
              </a>
              <p className="text-xs leading-relaxed text-white/55">
                {lang === "id"
                  ? "Konfirmasi jadwal, ketersediaan slot, dan daftar harga terbaru langsung melalui admin resmi."
                  : "Confirm appointments, slot availability, and latest pricing directly via official admin."}
              </p>
            </div>
          </div>
        </div>

        {/* Oversized Editorial Wordmark */}
        <div className="mt-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="select-none text-[clamp(44px,9vw,118px)] font-extrabold leading-[0.86] tracking-[-0.055em] text-white/92">
            {brandWordmark}
          </div>
          <div className="flex flex-col items-start gap-1 text-left sm:items-end sm:text-right">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
              © {new Date().getFullYear()} {fullName}
            </span>
            <span className="font-mono text-[10px] text-white/35">
              Interactive Scroll Experience · Cikarang, Bekasi
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

/** Exact Bottom-Sheet Mode Switcher matching the user's uploaded screenshot */
export function ModeBottomSheet({
  open,
  onClose,
  title,
  items,
  activeId,
  onSelect,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  items: SwitcherItem[];
  activeId: string;
  onSelect: (id: string) => void;
}) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-black/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-t-[28px] bg-[var(--surface-card)] px-4 pt-5 pb-6 text-[var(--fg-main)] shadow-2xl sm:mb-6 sm:rounded-[28px]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3 flex items-center justify-between px-2">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--fg-muted)]">
            {title}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="grid h-8 w-8 place-items-center rounded-full text-[var(--fg-muted)] hover:bg-current/10 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-2">
          {items.map((item) => {
            const active = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelect(item.id);
                  onClose();
                }}
                className={`flex w-full items-center gap-3.5 rounded-2xl px-3.5 py-3 text-left transition-all cursor-pointer ${
                  active
                    ? "border-[1.5px] border-[var(--fg-main)] bg-[var(--surface-elevated)]"
                    : "border-[1.5px] border-transparent hover:bg-current/5"
                }`}
              >
                <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-current/10 bg-black/5">
                  <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="truncate text-[15px] font-bold text-[var(--fg-main)]">
                    {item.name}
                  </div>
                  <div className="truncate text-xs text-[var(--fg-muted)]">{item.subtitle}</div>
                </div>

                <div className="flex shrink-0 items-center gap-3">
                  <span className="font-mono text-xs font-semibold text-[var(--fg-main)]">
                    {item.badge}
                  </span>
                  <span
                    className={`relative inline-flex h-6 w-11 items-center rounded-full p-0.5 transition-colors ${
                      active ? "bg-[var(--fg-main)]" : "bg-current/15"
                    }`}
                    aria-hidden="true"
                  >
                    <span
                      className={`block h-5 w-5 rounded-full bg-[var(--surface-card)] shadow-xs transition-transform ${
                        active ? "translate-x-5" : "translate-x-0"
                      }`}
                    />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/** Modern Floating AI Mascot Concierge Chatbot with Kinetic 5-Second Proactive Teaser */
export function DummyChatbot({
  config,
  lang,
}: {
  config: ChatbotConfig;
  lang: Lang;
}) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [showTeaser, setShowTeaser] = useState(false);
  const [teaserKey, setTeaserKey] = useState(0);
  const [teaserDismissed, setTeaserDismissed] = useState(false);
  const [messages, setMessages] = useState<{ role: "bot" | "user"; text: string }[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages([
      {
        role: "bot",
        text:
          lang === "id"
            ? `Halo! Saya asisten AI ${config.studioName}. Mau konsultasi layanan terbaik, cek durasi, atau cari rute lokasi?`
            : `Hi! I'm the AI assistant for ${config.studioName}. Want treatment advice, duration info, or directions?`,
      },
    ]);
  }, [lang, config.studioName]);

  // Listen for external "open-ai-concierge" events (e.g., from FAQ section CTA)
  useEffect(() => {
    const handleOpen = () => {
      setShowTeaser(false);
      setOpen(true);
    };
    window.addEventListener("open-ai-concierge", handleOpen);
    return () => window.removeEventListener("open-ai-concierge", handleOpen);
  }, []);

  // Proactive kinetic 5-second teaser ("Ingin konsultasi dengan AI?")
  useEffect(() => {
    if (open || teaserDismissed) {
      setShowTeaser(false);
      return;
    }

    let hideTimer: ReturnType<typeof setTimeout>;
    const startCycle = () => {
      setTeaserKey((k) => k + 1);
      setShowTeaser(true);
      hideTimer = setTimeout(() => {
        setShowTeaser(false);
      }, 5200);
    };

    const initialDelay = setTimeout(startCycle, 1400);
    const repeatInterval = setInterval(startCycle, 22000);

    return () => {
      clearTimeout(initialDelay);
      clearTimeout(hideTimer);
      clearInterval(repeatInterval);
    };
  }, [open, teaserDismissed]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, typing]);

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages((prev) => [...prev, { role: "user", text: trimmed }]);
    setInput("");
    setTyping(true);

    setTimeout(() => {
      const reply = config.replyBuilder(trimmed, lang);
      setMessages((prev) => [...prev, { role: "bot", text: reply }]);
      setTyping(false);
    }, 480);
  };

  return (
    <>
      <style>{`
        @keyframes aiMascotBob {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-3.5px) rotate(-2deg); }
        }
        @keyframes aiMascotSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes aiMascotBlink {
          0%, 44%, 48%, 94%, 100% { transform: scaleY(1); }
          46%, 96% { transform: scaleY(0.12); }
        }
        @keyframes aiTeaserBrutalIn {
          0% { opacity: 0; transform: translate3d(28px, 18px, 0) scale(0.72) skewX(-6deg); filter: blur(6px); }
          55% { opacity: 1; transform: translate3d(-4px, -3px, 0) scale(1.04) skewX(1.5deg); filter: blur(0px); }
          78% { transform: translate3d(2px, 1px, 0) scale(0.99) skewX(-0.5deg); }
          100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1) skewX(0deg); }
        }
        @keyframes aiTeaserCountdown {
          from { transform: scaleX(1); }
          to { transform: scaleX(0); }
        }
        @keyframes aiPulseRing {
          0% { transform: scale(0.95); opacity: 0.7; }
          70% { transform: scale(1.32); opacity: 0; }
          100% { transform: scale(1.32); opacity: 0; }
        }
        .ai-mascot-bob { animation: aiMascotBob 3.2s ease-in-out infinite; }
        .ai-mascot-spin { animation: aiMascotSpin 14s linear infinite; }
        .ai-mascot-blink { animation: aiMascotBlink 4.8s ease-in-out infinite; }
        .ai-teaser-enter { animation: aiTeaserBrutalIn 0.68s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
        .ai-teaser-bar { animation: aiTeaserCountdown 5.2s linear forwards; transform-origin: left center; }
        .ai-pulse-ring { animation: aiPulseRing 2.6s cubic-bezier(0.22, 1, 0.36, 1) infinite; }
      `}</style>

      {/* FLOATING MASCOT LAUNCHER + 5-SECOND KINETIC TEASER */}
      <div className="fixed right-4 bottom-4 z-[60] flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
        {showTeaser && !open && (
          <div
            key={teaserKey}
            className="ai-teaser-enter relative w-[275px] overflow-hidden rounded-2xl border border-current/15 bg-[var(--surface-card)]/96 p-3.5 text-[var(--fg-main)] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:w-[300px]"
          >
            <div className="flex items-start justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  setShowTeaser(false);
                  setOpen(true);
                }}
                className="flex flex-1 items-start gap-2.5 text-left cursor-pointer"
              >
                <span
                  className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-xl text-white shadow-sm"
                  style={{ backgroundColor: config.accent }}
                >
                  <Sparkles className="h-3.5 w-3.5" />
                </span>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                    <span className="font-mono text-[9px] font-bold uppercase tracking-[0.16em]" style={{ color: config.accent }}>
                      {lang === "id" ? "AI Concierge Aktif" : "AI Concierge Live"}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[13px] font-extrabold leading-snug text-[var(--fg-main)]">
                    {lang === "id" ? "Ingin konsultasi dengan AI?" : "Want to consult with AI?"}
                  </p>
                  <p className="mt-0.5 text-[11px] leading-snug text-[var(--fg-muted)]">
                    {lang === "id"
                      ? "Tanya rekomendasi layanan, durasi & lokasi secara instan."
                      : "Ask for service recommendations, duration & location instantly."}
                  </p>
                </div>
              </button>
              <button
                type="button"
                aria-label="Tutup notifikasi"
                onClick={() => {
                  setShowTeaser(false);
                  setTeaserDismissed(true);
                }}
                className="grid h-6 w-6 shrink-0 place-items-center rounded-full text-[var(--fg-muted)] hover:bg-current/10 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* 5-second visual countdown bar */}
            <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-current/10">
              <div
                className="ai-teaser-bar h-full w-full rounded-full"
                style={{ backgroundColor: config.accent }}
              />
            </div>
          </div>
        )}

        {/* MASCOT FLOATING BUTTON (Compact orb on mobile so it never blocks text; pill on desktop) */}
        <button
          type="button"
          onClick={() => {
            setShowTeaser(false);
            setOpen((v) => !v);
          }}
          aria-label="Buka konsultasi AI"
          className="group relative flex items-center gap-2.5 rounded-full border border-white/20 bg-[var(--surface-card)]/95 p-1 text-[var(--fg-main)] shadow-[0_14px_34px_-10px_rgba(0,0,0,0.35)] backdrop-blur-xl transition-all duration-300 hover:scale-[1.05] sm:p-1.5 sm:pr-4 cursor-pointer"
        >
          {/* Ambient pulse ring */}
          {!open && (
            <span
              className="ai-pulse-ring pointer-events-none absolute inset-0 rounded-full border-2"
              style={{ borderColor: config.accent }}
            />
          )}

          <div
            className="relative grid h-11 w-11 place-items-center rounded-full shadow-inner"
            style={{ background: `radial-gradient(circle at 30% 30%, ${config.accent}30, ${config.accent}12)` }}
          >
            {open ? (
              <X className="h-5 w-5" style={{ color: config.accent }} />
            ) : (
              <AiMascotAvatar accent={config.accent} size={38} animated />
            )}
            <span className="absolute right-0.5 bottom-0.5 h-2.5 w-2.5 rounded-full border-2 border-[var(--surface-card)] bg-emerald-400" />
          </div>

          <div className="hidden text-left sm:block">
            <div className="text-xs font-extrabold leading-tight">
              {open
                ? lang === "id"
                  ? "Tutup AI"
                  : "Close AI"
                : lang === "id"
                ? "Konsultasi AI"
                : "Ask AI"}
            </div>
            <div className="font-mono text-[9px] font-semibold uppercase tracking-[0.14em]" style={{ color: config.accent }}>
              {lang === "id" ? "Online · Instan" : "Online · Instant"}
            </div>
          </div>
        </button>
      </div>

      {/* MODERN GLASS CHAT WINDOW */}
      {open && (
        <div className="fixed right-4 bottom-24 z-[60] flex h-[480px] w-[min(92vw,380px)] flex-col overflow-hidden rounded-[28px] border border-current/15 bg-[var(--surface-card)] text-[var(--fg-main)] shadow-[0_28px_70px_-16px_rgba(0,0,0,0.45)] sm:right-6">
          {/* Header with Mascot */}
          <div
            className="relative flex items-center justify-between px-4 py-3.5 text-white"
            style={{ background: `linear-gradient(135deg, ${config.accent}, #15141A)` }}
          >
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-2xl bg-white/15 backdrop-blur-sm">
                <AiMascotAvatar accent="#FFFFFF" size={34} animated={false} />
              </div>
              <div>
                <div className="text-sm font-extrabold">{config.studioName}</div>
                <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-white/85">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-300" />
                  <span>{lang === "id" ? "AI Assistant · Demo" : "AI Assistant · Demo"}</span>
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="grid h-8 w-8 place-items-center rounded-full bg-white/15 hover:bg-white/25 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto p-4 text-xs leading-relaxed">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex items-end gap-2 ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                {m.role === "bot" && (
                  <div className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[var(--surface-elevated)]">
                    <AiMascotAvatar accent={config.accent} size={24} animated={false} />
                  </div>
                )}
                <div
                  className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 ${
                    m.role === "user"
                      ? "rounded-br-sm text-white shadow-sm"
                      : "rounded-bl-sm border border-current/8 bg-[var(--surface-elevated)] text-[var(--fg-main)]"
                  }`}
                  style={m.role === "user" ? { backgroundColor: config.accent } : undefined}
                >
                  {m.text}
                </div>
              </div>
            ))}
            {typing && (
              <div className="flex items-center gap-2">
                <div className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[var(--surface-elevated)]">
                  <AiMascotAvatar accent={config.accent} size={24} animated={false} />
                </div>
                <div className="flex items-center gap-1 rounded-2xl bg-[var(--surface-elevated)] px-3.5 py-2.5">
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-current/60 [animation-delay:0ms]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-current/60 [animation-delay:150ms]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-current/60 [animation-delay:300ms]" />
                </div>
              </div>
            )}
          </div>

          {/* Quick Prompts */}
          <div className="flex flex-wrap gap-1.5 border-t border-current/10 px-3.5 py-2.5">
            {config.quickPrompts.map((qp) => {
              const label = lang === "id" ? qp.id : qp.en;
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => sendMessage(label)}
                  className="rounded-full border border-current/15 bg-[var(--surface-elevated)] px-2.5 py-1 text-[11px] font-semibold text-[var(--fg-main)] transition-all hover:border-current/45 cursor-pointer"
                >
                  {label}
                </button>
              );
            })}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="flex items-center gap-2 border-t border-current/10 p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={lang === "id" ? "Tulis pertanyaan Anda..." : "Type your question..."}
              className="flex-1 rounded-full bg-[var(--surface-elevated)] px-4 py-2.5 text-xs text-[var(--fg-main)] placeholder:text-[var(--fg-muted)] focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Send message"
              style={{ backgroundColor: config.accent }}
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-white shadow-sm transition-transform hover:scale-105 cursor-pointer"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
