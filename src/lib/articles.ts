import type { FaqEntry } from "@/components/seo/JsonLd";

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: readonly string[];
  bullets?: readonly string[];
  table?: {
    headers: readonly string[];
    rows: readonly (readonly string[])[];
  };
}

export interface Article {
  slug: string;
  title: string;
  description: string;
  category: "SPKLU" | "BTS Power" | "Engineering & K3";
  publishedAt: string;
  updatedAt: string;
  readingTime: string;
  keywords: readonly string[];
  summary: string;
  sections: readonly ArticleSection[];
  faqs: readonly FaqEntry[];
}

export const ARTICLES: readonly Article[] = [
  {
    slug: "panduan-instalasi-pembangunan-spklu-indonesia",
    title:
      "Panduan Lengkap Instalasi & Pembangunan SPKLU Mobil Listrik di Indonesia: Daya, Sipil, hingga Commissioning",
    description:
      "Pelajari tahapan lengkap pembangunan SPKLU mobil listrik di Indonesia: syarat kapasitas daya listrik, pekerjaan sipil & kanopi, panel proteksi, grounding, hingga testing dan commissioning oleh kontraktor berpengalaman.",
    category: "SPKLU",
    publishedAt: "2026-12-21",
    updatedAt: "2026-12-21",
    readingTime: "6 menit baca",
    keywords: [
      "jasa instalasi SPKLU",
      "cara bangun SPKLU",
      "pembangunan SPKLU mobil listrik",
      "syarat daya listrik SPKLU",
      "kontraktor SPKLU Indonesia",
    ],
    summary:
      "Pembangunan Stasiun Pengisian Kendaraan Listrik Umum (SPKLU) membutuhkan perencanaan kelistrikan, konstruksi sipil, sistem proteksi arus, dan pengujian beban yang terintegrasi agar aman beroperasi jangka panjang.",
    sections: [
      {
        id: "mengapa-perencanaan-spklu-penting",
        heading: "1. Mengapa Perencanaan Teknis SPKLU Tidak Boleh Asal Pasang",
        paragraphs: [
          "Pertumbuhan kendaraan listrik (EV) di Indonesia mendorong gedung perkantoran, pusat perbelanjaan, hotel, rest area, dan operator armada untuk menghadirkan fasilitas SPKLU. Namun, instalasi EV Charger berdaya besar—terutama DC Fast Charging 60 kW hingga 240 kW—memiliki karakteristik beban kontinu yang berbeda dari instalasi listrik gedung biasa.",
          "Kesalahan perhitungan kapasitas trafo, penampang kabel, atau sistem grounding dapat menyebabkan trip berulang, panas berlebih pada panel, hingga risiko keselamatan pengguna. Karena itu, proyek SPKLU perlu ditangani oleh kontraktor rekayasa daya yang menguasai aspek kelistrikan (MEP) sekaligus pekerjaan sipil.",
        ],
      },
      {
        id: "tahapan-pembangunan-spklu",
        heading: "2. Empat Tahapan Pembangunan SPKLU End-to-End",
        paragraphs: [
          "Di PT. Harsa Kala Solusindo, setiap proyek instalasi SPKLU dijalankan dalam empat tahap terukur dari survei awal hingga siap beroperasi:",
        ],
        bullets: [
          "Survey & Assessment Lokasi: pengukuran kapasitas daya listrik eksisting (MDP/trafo), jarak penarikan kabel, kondisi tanah untuk pondasi serta grounding, dan alur manuver parkir kendaraan listrik.",
          "Engineering & Desain Teknis: penyusunan Single-Line Diagram (SLD), perhitungan ukuran kabel daya (NYY/NYFGbY), desain panel proteksi (MCCB/RCCB/SPD), serta layout sipil pondasi, bollard, dan kanopi.",
          "Instalasi Sipil, Kelistrikan & Unit Charger: pengecoran pondasi pedestal, pemasangan pipa/tray kabel, instalasi panel distribusi khusus SPKLU, penanaman sistem pembumian (grounding), dan pemasangan unit AC/DC Charger.",
          "Testing, Commissioning & Handover: pengujian tahanan isolasi (megger), uji grounding, pengecekan proteksi arus bocor, simulasi pengisian langsung dengan mobil listrik, serta serah terima dokumen as-built drawing.",
        ],
      },
      {
        id: "estimasi-kebutuhan-daya",
        heading: "3. Estimasi Kebutuhan Daya Berdasarkan Tipe SPKLU",
        paragraphs: [
          "Pemilihan kapasitas charger harus disesuaikan dengan durasi parkir (dwell time) pengguna di lokasi Anda. Berikut acuan umum yang digunakan saat tahap assessment:",
        ],
        table: {
          headers: ["Kategori SPKLU", "Kapasitas Charger", "Kebutuhan Suplai", "Lokasi Ideal"],
          rows: [
            ["AC Standard / Medium", "7 kW – 22 kW", "1-Phase / 3-Phase 380V", "Perkantoran, hotel, apartemen"],
            ["DC Fast Charging", "60 kW – 120 kW", "3-Phase 380V (panel MDP khusus)", "Mall, area komersial, depot fleet"],
            ["DC Ultra-Fast", "180 kW – 240 kW+", "3-Phase 380V / upgrade trafo", "Rest area tol, hub SPKLU publik"],
          ],
        },
      },
      {
        id: "memilih-kontraktor-spklu",
        heading: "4. Kriteria Memilih Kontraktor Jasa Instalasi SPKLU",
        paragraphs: [
          "Pastikan mitra instalasi Anda tidak hanya menjual unit charger, melainkan mampu menangani pekerjaan sipil, panel proteksi, grounding sesuai standar K3, serta menyediakan dukungan pemeliharaan berkala (SLA) setelah serah terima.",
          "PT. Harsa Kala Solusindo yang berbasis di kawasan SCBD Jakarta Selatan siap membantu survei lokasi, perencanaan teknis, hingga commissioning proyek SPKLU Anda di Jabodetabek maupun seluruh Indonesia.",
        ],
      },
    ],
    faqs: [
      {
        question: "Berapa lama waktu pengerjaan instalasi SPKLU?",
        answer:
          "Untuk instalasi AC Charger (7–22 kW) umumnya memakan waktu beberapa hari kerja setelah material siap, sedangkan pembangunan DC Fast Charging (60–240 kW) yang mencakup pekerjaan sipil pondasi, kanopi, dan panel distribusi biasanya membutuhkan 2–6 minggu tergantung kesiapan daya lokasi.",
      },
      {
        question:
          "Apakah PT. Harsa Kala Solusindo bisa melakukan survei daya sebelum pemasangan SPKLU?",
        answer:
          "Ya. Tahap pertama kami selalu berupa Survey & Assessment lokasi untuk memastikan kapasitas daya eksisting, jalur kabel, dan spesifikasi proteksi yang aman sebelum instalasi dimulai.",
      },
    ],
  },
  {
    slug: "perbedaan-ac-charger-dan-dc-fast-charging-spklu",
    title:
      "Perbedaan AC Charger vs DC Fast Charging untuk SPKLU: Mana yang Tepat untuk Gedung, Mall, dan Rest Area?",
    description:
      "Bandingkan AC Charger (7–22 kW) dan DC Fast Charging (60–240 kW+) untuk pembangunan SPKLU: kecepatan pengisian, kebutuhan daya, biaya infrastruktur, dan rekomendasi lokasi terbaik.",
    category: "SPKLU",
    publishedAt: "2026-12-21",
    updatedAt: "2026-12-21",
    readingTime: "5 menit baca",
    keywords: [
      "perbedaan AC charger dan DC fast charging",
      "SPKLU AC vs DC",
      "instalasi DC fast charging",
      "EV charger gedung perkantoran",
      "PT Harsa Kala Solusindo",
    ],
    summary:
      "Memilih antara AC Charger dan DC Fast Charging menentukan efisiensi investasi SPKLU. Kuncinya adalah mencocokkan daya charger dengan lama waktu parkir kendaraan di lokasi Anda.",
    sections: [
      {
        id: "cara-kerja-ac-vs-dc",
        heading: "1. Perbedaan Teknis AC Charger dan DC Fast Charging",
        paragraphs: [
          "Baterai mobil listrik selalu menyimpan daya dalam bentuk arus searah (DC). Pada AC Charger (7 kW – 22 kW), listrik arus bolak-balik (AC) disalurkan ke mobil lalu dikonversi menjadi DC oleh onboard charger di dalam kendaraan, sehingga kecepatan pengisian dibatasi oleh kapasitas onboard charger mobil (umumnya 7–11 kW).",
          "Sebaliknya, pada DC Fast Charging (60 kW – 240 kW+), proses konversi AC ke DC dilakukan langsung di dalam unit kabinet SPKLU. Daya DC berkapasitas besar masuk langsung ke sistem baterai kendaraan, sehingga pengisian dari 20% ke 80% dapat diselesaikan dalam 20–45 menit.",
        ],
      },
      {
        id: "tabel-perbandingan",
        heading: "2. Tabel Perbandingan AC Charger vs DC Fast Charging",
        paragraphs: [
          "Berikut ringkasan perbedaan utama kedua teknologi charger untuk membantu tim properti dan operasional mengambil keputusan:",
        ],
        table: {
          headers: ["Aspek", "AC Charger (7–22 kW)", "DC Fast Charging (60–240 kW+)"],
          rows: [
            ["Estimasi waktu isi (20–80%)", "3 – 6 jam", "20 – 45 menit"],
            ["Kompleksitas instalasi", "Ringkas (wallbox / pedestal)", "Panel MDP khusus, pondasi sipil, grounding ketat"],
            ["Investasi infrastruktur", "Lebih ekonomis", "Lebih tinggi, turnover kendaraan jauh lebih cepat"],
            ["Rekomendasi lokasi", "Kantor, hotel, apartemen", "Mall, rest area tol, showroom, hub taksi/fleet EV"],
          ],
        },
      },
      {
        id: "strategi-kombinasi",
        heading: "3. Strategi Kombinasi untuk Area Komersial",
        paragraphs: [
          "Banyak pengelola gedung komersial dan pusat perbelanjaan menggabungkan keduanya: beberapa unit AC Charger 7–22 kW untuk tenant atau karyawan yang parkir lama, ditambah 1–2 unit DC Fast Charging 60–120 kW untuk pengunjung singkat.",
          "Tim engineering PT. Harsa Kala Solusindo dapat membantu menghitung simulasi beban puncak dan merancang panel distribusi yang siap ekspansi (scalable) di masa depan.",
        ],
      },
    ],
    faqs: [
      {
        question: "Apakah gedung perkantoran wajib memasang DC Fast Charging?",
        answer:
          "Tidak wajib. Untuk gedung perkantoran dengan durasi parkir 6–8 jam, AC Charger 7 kW hingga 22 kW sudah sangat efektif dan hemat daya. DC Fast Charging lebih disarankan jika ada kebutuhan pengisian cepat bagi tamu atau armada operasional.",
      },
    ],
  },
  {
    slug: "standar-k3-grounding-instalasi-spklu-dan-rectifier-bts",
    title:
      "Standar K3, Panel Proteksi, dan Grounding pada Instalasi SPKLU serta Rectifier Battery BTS",
    description:
      "Mengapa sistem grounding, proteksi arus bocor, wiring DC yang rapi, dan prosedur K3 sangat krusial pada proyek instalasi SPKLU mobil listrik maupun Rectifier & Battery BTS telekomunikasi.",
    category: "Engineering & K3",
    publishedAt: "2026-12-21",
    updatedAt: "2026-12-21",
    readingTime: "5 menit baca",
    keywords: [
      "standar K3 instalasi SPKLU",
      "grounding SPKLU",
      "instalasi rectifier battery BTS",
      "wiring DC -48V BTS",
      "commissioning SPKLU",
    ],
    summary:
      "Keandalan infrastruktur daya—baik pada SPKLU kendaraan listrik maupun sistem Rectifier & Battery BTS—ditentukan oleh disiplin proteksi kelistrikan, kualitas grounding, dan pengujian commissioning yang terdokumentasi.",
    sections: [
      {
        id: "pentingnya-proteksi-dan-grounding",
        heading: "1. Proteksi Kelistrikan & Grounding pada SPKLU",
        paragraphs: [
          "Unit SPKLU dipasang di ruang publik atau semi-terbuka yang terpapar cuaca, kelembapan, dan interaksi langsung pengguna umum. Oleh karena itu, sistem proteksi tidak boleh berkompromi.",
        ],
        bullets: [
          "Sistem Grounding (Pembumian): nilai resistansi tanah diuji menggunakan earth tester agar memenuhi standar keselamatan kelistrikan untuk membuang arus gangguan dan lonjakan petir.",
          "Proteksi Arus Bocor & Lonjakan (RCD/RCBO & SPD): melindungi pengguna dari sengatan listrik serta menjaga modul elektronik charger dari surge tegangan jaringan.",
          "Proteksi Fisik Area: pemasangan bollard baja, pondasi elevasi anti-genangan, dan penandaan jalur kabel bawah tanah.",
        ],
      },
      {
        id: "standar-instalasi-rectifier-bts",
        heading: "2. Disiplin Instalasi Rectifier & Battery Bank BTS (-48V DC)",
        paragraphs: [
          "Pada site menara telekomunikasi (BTS), gangguan catu daya beberapa menit saja dapat memutus layanan jaringan. Instalasi rectifier dan battery bank (VRLA maupun Lithium) memerlukan ketelitian tinggi pada manajemen beban DC:",
        ],
        bullets: [
          "Terminasi & Labeling Kabel DC: ukuran kabel daya disesuaikan dengan arus beban maksimum untuk mencegah voltage drop dan hotspot pada busbar.",
          "Integrasi Battery Backup & Load Test: setiap bank baterai diuji kapasitas dan tegangan float/boost-nya agar siap mengambil alih beban seketika saat suplai PLN padam.",
          "Prosedur K3 Kelistrikan: penggunaan APD isolasi, lockout/tagout (LOTO) saat pengerjaan panel aktif, dan dokumentasi checklist commissioning sebelum handover.",
        ],
      },
      {
        id: "komitmen-harsa",
        heading: "3. Komitmen Kualitas PT. Harsa Kala Solusindo",
        paragraphs: [
          "Baik pada proyek pembangunan SPKLU, instalasi Rectifier & Battery BTS, maupun Battery Swap Station (BSS) motor listrik, PT. Harsa Kala Solusindo menerapkan standar QC dan laporan commissioning tertulis agar setiap aset klien beroperasi aman, stabil, dan mudah diaudit.",
        ],
      },
    ],
    faqs: [
      {
        question:
          "Apa saja pengujian yang dilakukan saat commissioning SPKLU dan Rectifier BTS?",
        answer:
          "Pengujian mencakup pengecekan kontinuitas & tahanan isolasi kabel, pengukuran nilai grounding, verifikasi proteksi MCB/RCD/SPD, uji beban (load test), serta pengujian fungsi operasional langsung bersama perangkat akhir sebelum serah terima.",
      },
    ],
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((article) => article.slug === slug);
}
