import {
  ArrowRight,
  ChevronDown,
  CheckCircle2,
  Eye,
  Radio,
  RefreshCw,
  Zap,
} from "lucide-react";

const WHATSAPP_HERO_URL =
  "https://wa.me/6287778790064?text=" +
  encodeURIComponent(
    "Halo PT. Harsa Kala Solusindo, saya ingin berkonsultasi mengenai kebutuhan proyek infrastruktur energi & telekomunikasi."
  );

const CAPABILITIES = [
  {
    number: "01",
    title: "Rectifier & Battery BTS",
    description:
      "Sistem catu daya DC & baterai cadangan menara telekomunikasi dengan standar keandalan tinggi.",
    icon: Radio,
    darkIcon: false,
  },
  {
    number: "02",
    title: "Pembangunan SPKLU",
    description:
      "Infrastruktur AC/DC Fast Charging mobil listrik mulai dari kelistrikan, sipil, hingga commissioning.",
    icon: Zap,
    darkIcon: true,
  },
  {
    number: "03",
    title: "Battery Swap Station (BSS)",
    description:
      "Pembangunan & integrasi stasiun tukar baterai motor listrik di titik strategis perkotaan.",
    icon: RefreshCw,
    darkIcon: false,
  },
] as const;

const METRICS = [
  { title: "3 Lini Utama", subtitle: "BTS Power, SPKLU & BSS" },
  { title: "Standar K3 & QC", subtitle: "Pengujian & Commissioning" },
  { title: "SCBD Jakarta", subtitle: "Gedung Office 8, Level 18-A" },
  { title: "Respon Cepat", subtitle: "Dukungan Teknis & Survei" },
] as const;

const SPECIALTIES = [
  "Power Systems Engineering",
  "Telecom Infrastructure",
  "EV Charging & Swapping",
] as const;

const MISSIONS = [
  "Menghadirkan instalasi rectifier BTS, SPKLU, dan BSS dengan standar teknis, kualitas material, dan keselamatan kerja (K3) yang disiplin.",
  "Menyediakan eksekusi proyek yang tepat waktu, transparan, dan terukur dari tahap survei hingga handover.",
  "Membangun kemitraan jangka panjang berbasis layanan pemeliharaan dan dukungan teknis yang responsif.",
] as const;

export function Hero() {
  return (
    <>
      {/* Hero Section */}
      <section
        id="beranda"
        className="relative overflow-hidden bg-white bg-blueprint border-b border-harsa-line"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(59,91,165,0.08),transparent_55%)]"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-7 space-y-7">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-harsa-blue-soft border border-harsa-blue-border text-harsa-blue text-xs font-semibold tracking-wide uppercase">
                <span className="w-2 h-2 rounded-full bg-harsa-blue motion-safe:animate-pulse" />
                Engineering &amp; Infrastructure Partner
              </div>

              <h1 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-[52px] text-harsa-ink leading-[1.12] tracking-tight">
                Infrastruktur{" "}
                <span className="text-harsa-blue">
                  Energi &amp; Telekomunikasi
                </span>{" "}
                yang Andal untuk Masa Depan Indonesia
              </h1>

              <p className="text-base sm:text-lg text-harsa-slate leading-relaxed max-w-2xl">
                PT. Harsa Kala Solusindo menghadirkan layanan rekayasa,
                instalasi, hingga <em>commissioning</em> terintegrasi untuk
                sistem catu daya BTS, pembangunan SPKLU mobil listrik, dan
                Battery Swap Station (BSS) motor listrik.
              </p>

              <div className="flex flex-col sm:flex-row flex-wrap gap-3.5 pt-2">
                <a
                  href={WHATSAPP_HERO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-harsa-blue hover:bg-harsa-blue-dark text-white text-sm font-semibold transition-all shadow-sm hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-harsa-blue"
                >
                  Konsultasi via WhatsApp
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="#layanan"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-white hover:bg-harsa-surface text-harsa-ink border border-harsa-line text-sm font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-harsa-blue"
                >
                  Lihat Layanan
                  <ChevronDown
                    className="w-4 h-4 text-harsa-slate"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>

            {/* Right Bento Stack Visual */}
            <div className="lg:col-span-5">
              <div className="bg-harsa-surface/90 border border-harsa-line rounded-2xl p-5 sm:p-6 shadow-card space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-harsa-line">
                  <span className="font-display font-bold text-xs uppercase tracking-widest text-harsa-slate">
                    Kapabilitas Inti
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    Siap Eksekusi
                  </span>
                </div>

                {CAPABILITIES.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.number}
                      className="bg-white border border-harsa-line hover:border-harsa-blue/50 rounded-xl p-4 transition-all group"
                    >
                      <div className="flex items-start gap-4">
                        <div
                          className={`w-11 h-11 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                            item.darkIcon
                              ? "bg-harsa-ink text-white group-hover:bg-harsa-blue"
                              : "bg-harsa-blue-soft text-harsa-blue group-hover:bg-harsa-blue group-hover:text-white"
                          }`}
                        >
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <h2 className="font-display font-bold text-sm text-harsa-ink">
                              {item.title}
                            </h2>
                            <span className="text-[11px] font-mono text-harsa-blue bg-harsa-blue-soft px-2 py-0.5 rounded">
                              {item.number}
                            </span>
                          </div>
                          <p className="text-xs text-harsa-slate mt-1 leading-relaxed">
                            {item.description}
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

      {/* Trust / Metrics Strip */}
      <section
        aria-label="Ringkasan Kapabilitas"
        className="bg-harsa-ink text-white border-b border-harsa-ink-soft"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
            {METRICS.map((metric, idx) => (
              <div
                key={metric.title}
                className={
                  idx === 0
                    ? "pt-0 lg:px-4 lg:pl-0"
                    : "pt-4 lg:pt-0 lg:px-6"
                }
              >
                <p className="font-display font-bold text-lg sm:text-xl text-white">
                  {metric.title}
                </p>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  {metric.subtitle}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tentang Kami (About & Vision/Mission) */}
      <section id="tentang" className="py-20 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs font-display font-bold uppercase tracking-[0.18em] text-harsa-blue">
                Tentang Kami
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-harsa-ink leading-tight">
                Mitra Strategis Rekayasa Daya &amp; Ekosistem Kendaraan Listrik
              </h2>
              <p className="text-harsa-slate leading-relaxed">
                <strong className="text-harsa-ink">
                  PT. Harsa Kala Solusindo
                </strong>{" "}
                adalah perusahaan rekayasa dan infrastruktur teknis yang
                berpusat di kawasan SCBD, Jakarta Selatan. Kami berfokus pada
                pembangunan sistem catu daya telekomunikasi serta infrastruktur
                pengisian dan penukaran baterai kendaraan listrik di Indonesia.
              </p>
              <p className="text-harsa-slate leading-relaxed">
                Dengan pendekatan kerja terstruktur mulai dari survei teknis,
                perencanaan sistem, instalasi sesuai standar keselamatan (K3),
                hingga <em>commissioning</em>, kami memastikan setiap aset
                infrastruktur beroperasi stabil, aman, dan siap mendukung
                pertumbuhan jangka panjang.
              </p>

              <div className="pt-3 flex flex-wrap gap-3">
                {SPECIALTIES.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-harsa-ink bg-harsa-surface border border-harsa-line px-3.5 py-2 rounded-lg"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-harsa-blue" />
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 gap-5">
              <div className="bg-harsa-surface border border-harsa-line rounded-2xl p-6 sm:p-7 hover:border-harsa-blue/40 transition-colors">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 rounded-lg bg-harsa-blue text-white flex items-center justify-center">
                    <Eye className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-harsa-ink">
                    Visi
                  </h3>
                </div>
                <p className="text-sm text-harsa-slate leading-relaxed">
                  Menjadi perusahaan infrastruktur energi dan telekomunikasi
                  terpercaya di Indonesia yang mendorong keandalan jaringan
                  serta percepatan transisi menuju ekosistem energi bersih.
                </p>
              </div>

              <div className="bg-harsa-surface border border-harsa-line rounded-2xl p-6 sm:p-7 hover:border-harsa-blue/40 transition-colors">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 rounded-lg bg-harsa-ink text-white flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-harsa-ink">
                    Misi
                  </h3>
                </div>
                <ul className="space-y-2.5 text-sm text-harsa-slate leading-relaxed">
                  {MISSIONS.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-harsa-blue mt-2 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
