import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ShieldCheck,
  Zap,
  Building2,
  MapPin,
} from "lucide-react";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import {
  JsonLd,
  SITE_URL,
  SPKLU_FAQS,
  buildFaqJsonLd,
  buildOrganizationJsonLd,
  buildSpkluServiceJsonLd,
} from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Jasa Instalasi & Pembangunan SPKLU Mobil Listrik Indonesia",
  description:
    "Kontraktor jasa instalasi dan pembangunan SPKLU mobil listrik (AC Charger 7–22 kW & DC Fast Charging 60–240 kW+) oleh PT. Harsa Kala Solusindo. Survey daya, sipil, panel, grounding, hingga commissioning di seluruh Indonesia.",
  alternates: {
    canonical: "/layanan/instalasi-spklu",
  },
  openGraph: {
    title:
      "Jasa Instalasi & Pembangunan SPKLU Mobil Listrik — PT. Harsa Kala Solusindo",
    description:
      "Solusi kontraktor end-to-end pembangunan SPKLU AC/DC Fast Charging untuk perkantoran, mall, hotel, rest area, dan armada EV di Indonesia.",
    url: "/layanan/instalasi-spklu",
    type: "website",
    locale: "id_ID",
  },
};

const WA_SPKLU_URL =
  "https://wa.me/6287778790064?text=" +
  encodeURIComponent(
    "Halo PT. Harsa Kala Solusindo, saya ingin konsultasi & penawaran Jasa Instalasi / Pembangunan SPKLU Mobil Listrik."
  );

const CHARGER_TIERS = [
  {
    type: "AC Charging",
    power: "7 kW – 22 kW",
    idealFor: "Gedung perkantoran, hotel, apartemen, area parkir durasi panjang",
    scope: "Panel proteksi MCB/RCBO, penarikan kabel daya, pedestal/wallbox, grounding",
  },
  {
    type: "DC Fast Charging",
    power: "60 kW – 120 kW",
    idealFor: "Pusat perbelanjaan (mall), area komersial, showroom, depot fleet",
    scope: "Pondasi sipil, panel MDP/SDP, kabel power NYFGbY/NYY, kanopi, commissioning",
  },
  {
    type: "DC Ultra-Fast Charging",
    power: "180 kW – 240 kW+",
    idealFor: "Rest area jalan tol, hub logistik EV, SPKLU publik trafik tinggi",
    scope: "Integrasi trafo/kubikel, proteksi arus penuh, liquid/air-cooled dispenser, uji beban",
  },
] as const;

const SCOPES = [
  "Survey kapasitas daya listrik eksisting & desain layout area parkir SPKLU",
  "Pekerjaan sipil: pondasi charger, bollard pelindung, marka parkir EV, dan kanopi",
  "Instalasi panel distribusi MDP/SDP, proteksi arus bocor, dan sistem grounding",
  "Pemasangan unit EV Charger AC maupun DC Fast Charging sesuai standar K3",
  "Integrasi kelistrikan, pengujian keamanan arus, dan commissioning bersama kendaraan uji",
  "Dokumentasi as-built drawing, serah terima siap operasi, serta dukungan maintenance berkala",
] as const;

export default function InstalasiSpkluPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Beranda",
        item: `${SITE_URL}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Jasa Instalasi & Pembangunan SPKLU",
        item: `${SITE_URL}/layanan/instalasi-spklu`,
      },
    ],
  };

  return (
    <div className="flex min-h-screen flex-1 flex-col bg-white text-harsa-ink">
      <JsonLd data={buildOrganizationJsonLd()} />
      <JsonLd data={buildSpkluServiceJsonLd()} />
      <JsonLd data={buildFaqJsonLd(SPKLU_FAQS)} />
      <JsonLd data={breadcrumbJsonLd} />

      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-white bg-blueprint border-b border-harsa-line py-16 sm:py-24">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-semibold text-harsa-slate hover:text-harsa-blue transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              Kembali ke Beranda
            </Link>

            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-harsa-blue-soft border border-harsa-blue-border text-harsa-blue text-xs font-semibold uppercase tracking-wide">
              <Zap className="w-3.5 h-3.5" aria-hidden="true" />
              Kontraktor SPKLU Indonesia
            </div>

            <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-harsa-ink leading-tight tracking-tight">
              Jasa Instalasi &amp; Pembangunan{" "}
              <span className="text-harsa-blue">SPKLU Mobil Listrik</span>{" "}
              Terintegrasi
            </h1>

            <p className="text-base sm:text-lg text-harsa-slate leading-relaxed max-w-3xl">
              <strong className="text-harsa-ink">
                PT. Harsa Kala Solusindo
              </strong>{" "}
              menyediakan layanan kontraktor <em>end-to-end</em> untuk
              pembangunan Stasiun Pengisian Kendaraan Listrik Umum (SPKLU) AC
              maupun DC Fast Charging—mencakup survei daya, konstruksi sipil,
              instalasi panel &amp; grounding, hingga pengujian dan{" "}
              <em>commissioning</em> sesuai standar keselamatan K3.
            </p>

            <div className="flex flex-wrap gap-3.5 pt-2">
              <a
                href={WA_SPKLU_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-harsa-blue hover:bg-harsa-blue-dark text-white text-sm font-semibold transition-all shadow-sm hover:shadow-md"
              >
                Konsultasi &amp; Minta Penawaran via WhatsApp
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <Link
                href="/#kontak"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-white hover:bg-harsa-surface text-harsa-ink border border-harsa-line text-sm font-semibold transition-all"
              >
                Isi Formulir Proyek
              </Link>
            </div>
          </div>
        </section>

        {/* Pilihan Kapasitas Charger */}
        <section className="py-16 sm:py-20 bg-harsa-surface border-b border-harsa-line">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <span className="text-xs font-display font-bold uppercase tracking-[0.18em] text-harsa-blue">
                Kategori Infrastruktur
              </span>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-harsa-ink mt-2">
                Pilihan Sistem Charger SPKLU yang Kami Tangani
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {CHARGER_TIERS.map((tier) => (
                <article
                  key={tier.type}
                  className="bg-white border border-harsa-line rounded-2xl p-6 shadow-card space-y-3"
                >
                  <span className="inline-block text-xs font-mono font-semibold text-harsa-blue bg-harsa-blue-soft px-2.5 py-1 rounded">
                    {tier.power}
                  </span>
                  <h3 className="font-display font-bold text-lg text-harsa-ink">
                    {tier.type}
                  </h3>
                  <p className="text-xs font-semibold uppercase tracking-wider text-harsa-muted pt-1">
                    Cocok untuk
                  </p>
                  <p className="text-sm text-harsa-slate leading-relaxed">
                    {tier.idealFor}
                  </p>
                  <p className="text-xs font-semibold uppercase tracking-wider text-harsa-muted pt-2 border-t border-harsa-line">
                    Lingkup Utama
                  </p>
                  <p className="text-sm text-harsa-slate leading-relaxed">
                    {tier.scope}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Lingkup Pekerjaan */}
        <section className="py-16 sm:py-20 bg-white border-b border-harsa-line">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-display font-bold uppercase tracking-[0.18em] text-harsa-blue">
                Lingkup Pekerjaan
              </span>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-harsa-ink">
                Standar Rekayasa dari Survei hingga Siap Operasi
              </h2>
              <p className="text-sm text-harsa-slate leading-relaxed">
                Setiap instalasi SPKLU dirancang untuk keamanan kelistrikan
                jangka panjang, kemudahan pemeliharaan, dan kepatuhan standar
                K3.
              </p>

              <div className="pt-2 space-y-2.5 text-xs text-harsa-slate">
                <p className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-harsa-blue shrink-0" />
                  Tim teknis berpengalaman di infrastruktur daya &amp; EV
                </p>
                <p className="flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-harsa-blue shrink-0" />
                  Melayani perkantoran, mall, hotel, rest area &amp; fleet EV
                </p>
                <p className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-harsa-blue shrink-0" />
                  Kantor Pusat SCBD Jakarta Selatan • Layanan seluruh Indonesia
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 bg-harsa-surface border border-harsa-line rounded-2xl p-6 sm:p-8">
              <ul className="space-y-4 text-sm text-harsa-ink">
                {SCOPES.map((scope) => (
                  <li key={scope} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-harsa-blue-soft text-harsa-blue">
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <span className="leading-relaxed text-harsa-slate">
                      {scope}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* FAQ SPKLU */}
        <section className="py-16 sm:py-20 bg-harsa-surface">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-harsa-ink mb-8">
              Pertanyaan Umum tentang Instalasi SPKLU
            </h2>
            <div className="space-y-4">
              {SPKLU_FAQS.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-harsa-line bg-white p-6"
                >
                  <h3 className="font-display font-bold text-base text-harsa-ink">
                    {faq.question}
                  </h3>
                  <p className="mt-2 text-sm text-harsa-slate leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10 rounded-2xl bg-harsa-ink text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <h3 className="font-display font-bold text-xl">
                  Siap Memulai Proyek SPKLU Anda?
                </h3>
                <p className="text-sm text-slate-300 mt-1">
                  Hubungi tim PT. Harsa Kala Solusindo di +62 877-7879-0064
                  untuk jadwal survei lokasi dan estimasi teknis.
                </p>
              </div>
              <a
                href={WA_SPKLU_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center gap-2 px-5 py-3 rounded-lg bg-harsa-blue hover:bg-harsa-blue-dark text-white text-sm font-semibold transition-colors"
              >
                Hubungi WhatsApp
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
