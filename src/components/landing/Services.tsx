import Link from "next/link";
import { ArrowRight, Check, Radio, RefreshCw, Zap } from "lucide-react";

const SERVICES = [
  {
    pillar: "PILAR 01",
    title: "Instalasi Rectifier & Battery BTS",
    description:
      "Pengadaan, instalasi, commissioning, dan maintenance sistem catu daya DC & baterai cadangan untuk menara telekomunikasi/BTS dengan standar keandalan tinggi.",
    scopes: [
      "Survey & Perencanaan Beban Daya",
      "Instalasi Rak Rectifier & Wiring DC",
      "Testing, Load Test & Commissioning",
      "Maintenance & Support Berkala",
    ],
    waMessage:
      "Halo PT. Harsa Kala Solusindo, saya ingin berkonsultasi mengenai layanan Instalasi Rectifier & Battery BTS.",
    icon: Radio,
    featured: false,
    darkIcon: false,
  },
  {
    pillar: "PILAR 02",
    title: "Pembangunan SPKLU Mobil Listrik",
    description:
      "Pembangunan infrastruktur Stasiun Pengisian Kendaraan Listrik Umum (AC/DC Fast Charging), termasuk kelistrikan, pekerjaan sipil, integrasi panel, hingga commissioning.",
    scopes: [
      "Survey Daya & Desain Layout Area",
      "Pekerjaan Sipil, Pondasi & Kanopi",
      "Instalasi Panel, Grounding & Charger",
      "Testing, Commissioning & Support",
    ],
    waMessage:
      "Halo PT. Harsa Kala Solusindo, saya ingin berkonsultasi mengenai layanan Pembangunan SPKLU Mobil Listrik.",
    icon: Zap,
    featured: true,
    darkIcon: false,
  },
  {
    pillar: "PILAR 03",
    title: "Pembangunan BSS Motor Listrik",
    description:
      "Pembangunan dan integrasi Battery Swap Station untuk ekosistem motor listrik di titik-titik strategis perkotaan, area komersial, dan hub operasional.",
    scopes: [
      "Survey Lokasi & Kesiapan Sumber Daya",
      "Instalasi Kabinet Swap & Wiring",
      "Testing, Integrasi & Commissioning",
      "Maintenance & Support Operasional",
    ],
    waMessage:
      "Halo PT. Harsa Kala Solusindo, saya ingin berkonsultasi mengenai layanan Pembangunan BSS Motor Listrik.",
    icon: RefreshCw,
    featured: false,
    darkIcon: true,
  },
] as const;

const METHODOLOGY_STEPS = [
  {
    step: "01",
    title: "Survey & Assessment",
    description:
      "Peninjauan lokasi, pengukuran kapasitas daya eksisting, jalur kabel, serta identifikasi kebutuhan sipil & K3.",
  },
  {
    step: "02",
    title: "Engineering & Desain",
    description:
      "Penyusunan gambar kerja teknis, single-line diagram, spesifikasi material, dan jadwal pelaksanaan.",
  },
  {
    step: "03",
    title: "Instalasi & Integrasi",
    description:
      "Pemasangan perangkat rectifier/baterai, panel distribusi, charger SPKLU, atau kabinet BSS oleh tim teknis berpengalaman.",
  },
  {
    step: "04",
    title: "Commissioning & Handover",
    description:
      "Pengujian fungsi & beban penuh, dokumentasi laporan akhir, serta serah terima siap operasi beserta dukungan teknis.",
  },
] as const;

export function Services() {
  return (
    <>
      {/* Layanan Utama */}
      <section
        id="layanan"
        className="py-20 sm:py-24 bg-harsa-surface border-y border-harsa-line"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-display font-bold uppercase tracking-[0.18em] text-harsa-blue">
              Layanan Utama
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-harsa-ink mt-2">
              Tiga Pilar Infrastruktur yang Kami Tangani
            </h2>
            <p className="text-harsa-slate mt-3 leading-relaxed">
              Solusi end-to-end mulai dari pengadaan, instalasi kelistrikan,
              integrasi perangkat, hingga pengujian dan pemeliharaan berkala.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {SERVICES.map((service) => {
              const Icon = service.icon;
              const waUrl = `https://wa.me/6287778790064?text=${encodeURIComponent(
                service.waMessage
              )}`;

              return (
                <article
                  key={service.pillar}
                  className={`bg-white rounded-2xl p-7 flex flex-col justify-between shadow-card hover:shadow-card-hover transition-all relative overflow-hidden ${
                    service.featured
                      ? "border-2 border-harsa-blue/30 hover:border-harsa-blue"
                      : "border border-harsa-line hover:border-harsa-blue/40"
                  }`}
                >
                  {service.featured && (
                    <div
                      aria-hidden="true"
                      className="absolute top-0 inset-x-0 h-1 bg-harsa-blue"
                    />
                  )}

                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div
                        className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                          service.featured
                            ? "bg-harsa-blue text-white"
                            : service.darkIcon
                              ? "bg-harsa-ink text-white"
                              : "bg-harsa-blue-soft text-harsa-blue"
                        }`}
                      >
                        <Icon className="w-6 h-6" aria-hidden="true" />
                      </div>
                      <span
                        className={`text-xs font-mono font-semibold ${
                          service.featured
                            ? "text-harsa-blue bg-harsa-blue-soft px-2.5 py-1 rounded"
                            : "text-harsa-muted"
                        }`}
                      >
                        {service.pillar}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-xl text-harsa-ink">
                      {service.title}
                    </h3>
                    <p className="text-sm text-harsa-slate mt-2.5 leading-relaxed">
                      {service.description}
                    </p>

                    <div className="mt-6 pt-5 border-t border-harsa-line">
                      <p className="text-[11px] font-display font-bold uppercase tracking-wider text-harsa-muted mb-3">
                        Lingkup Pekerjaan
                      </p>
                      <ul className="space-y-2.5 text-sm text-harsa-slate">
                        {service.scopes.map((scope) => (
                          <li key={scope} className="flex items-center gap-2.5">
                            <Check
                              className="w-4 h-4 text-harsa-blue shrink-0"
                              aria-hidden="true"
                            />
                            {scope}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-7 space-y-2.5">
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center justify-center gap-2 w-full px-4 py-3 rounded-lg text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-harsa-blue ${
                        service.featured
                          ? "bg-harsa-blue hover:bg-harsa-blue-dark text-white shadow-sm"
                          : "bg-harsa-blue-soft hover:bg-harsa-blue text-harsa-blue hover:text-white"
                      }`}
                    >
                      Diskusikan via WhatsApp
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                    {service.featured && (
                      <Link
                        href="/layanan/instalasi-spklu"
                        className="inline-flex items-center justify-center gap-1.5 w-full px-4 py-2 rounded-lg text-xs font-semibold text-harsa-blue hover:bg-harsa-blue-soft transition-colors"
                      >
                        Lihat detail layanan SPKLU
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Metodologi / Alur Kerja */}
      <section id="metodologi" className="py-20 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-display font-bold uppercase tracking-[0.18em] text-harsa-blue">
              Alur Kerja &amp; Keunggulan
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-harsa-ink mt-2">
              Metodologi Rekayasa yang Terukur
            </h2>
            <p className="text-harsa-slate mt-3 leading-relaxed">
              Empat tahapan terstandar untuk menjamin kualitas instalasi,
              keamanan kelistrikan, dan kelancaran serah terima proyek.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {METHODOLOGY_STEPS.map((item) => (
              <div
                key={item.step}
                className="bg-harsa-surface border border-harsa-line rounded-2xl p-6"
              >
                <span className="font-display font-extrabold text-3xl text-harsa-blue/25">
                  {item.step}
                </span>
                <h3 className="font-display font-bold text-lg text-harsa-ink mt-2">
                  {item.title}
                </h3>
                <p className="text-sm text-harsa-slate mt-2 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
