"use client";

import { useState } from "react";

type ProjectCategory = "all" | "bts" | "spklu" | "bss";

interface ProjectItem {
  id: string;
  category: Exclude<ProjectCategory, "all">;
  badge: string;
  badgeStyle: string;
  spec: string;
  title: string;
  description: string;
  tags: readonly string[];
}

const FILTER_TABS: readonly { value: ProjectCategory; label: string }[] = [
  { value: "all", label: "Semua" },
  { value: "bts", label: "BTS Power" },
  { value: "spklu", label: "SPKLU" },
  { value: "bss", label: "BSS" },
];

const PROJECTS: readonly ProjectItem[] = [
  {
    id: "bts-rectifier",
    category: "bts",
    badge: "BTS Power",
    badgeStyle: "text-harsa-blue bg-harsa-blue-soft",
    spec: "DC -48V",
    title: "Instalasi & Upgrade Rectifier BTS",
    description:
      "Pemasangan modul rectifier berkapasitas tinggi, penataan kabinet daya, serta integrasi sistem proteksi pada site menara telekomunikasi.",
    tags: ["Wiring DC", "Commissioning"],
  },
  {
    id: "bts-battery",
    category: "bts",
    badge: "BTS Power",
    badgeStyle: "text-harsa-blue bg-harsa-blue-soft",
    spec: "Backup",
    title: "Pengadaan & Penggantian Battery Bank",
    description:
      "Instalasi baterai cadangan (VRLA / Lithium) untuk menjaga uptime jaringan tetap aktif saat terjadi gangguan pasokan listrik utama.",
    tags: ["Load Test", "Maintenance"],
  },
  {
    id: "spklu-commercial",
    category: "spklu",
    badge: "SPKLU",
    badgeStyle: "text-white bg-harsa-blue",
    spec: "DC Fast",
    title: "Pembangunan SPKLU Area Komersial",
    description:
      "Konstruksi sipil pondasi charger, penarikan kabel daya utama, pemasangan panel proteksi, dan instalasi unit pengisian cepat mobil listrik.",
    tags: ["Sipil & MEP", "Grounding"],
  },
  {
    id: "spklu-commissioning",
    category: "spklu",
    badge: "SPKLU",
    badgeStyle: "text-white bg-harsa-blue",
    spec: "AC / DC",
    title: "Integrasi Panel & Commissioning Charger",
    description:
      "Pengujian keamanan arus, kalibrasi proteksi, serta uji pengisian langsung bersama perangkat kendaraan listrik sebelum beroperasi penuh.",
    tags: ["Safety Check", "Handover"],
  },
  {
    id: "bss-urban",
    category: "bss",
    badge: "BSS",
    badgeStyle: "text-white bg-harsa-ink",
    spec: "EV 2W",
    title: "Deployment Battery Swap Station Perkotaan",
    description:
      "Penyiapan titik lokasi strategis, instalasi sumber daya listrik, perakitan kabinet tukar baterai, dan pengamanan fisik area stasiun.",
    tags: ["Site Readiness", "Integrasi"],
  },
  {
    id: "bss-maintenance",
    category: "bss",
    badge: "BSS",
    badgeStyle: "text-white bg-harsa-ink",
    spec: "SLA",
    title: "Pemeliharaan & Dukungan Operasional BSS",
    description:
      "Inspeksi kelistrikan berkala, pembersihan komponen pendingin kabinet, dan penanganan cepat untuk menjaga ketersediaan baterai.",
    tags: ["Preventive", "Support"],
  },
];

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>("all");

  const filteredProjects =
    activeFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <section
      id="proyek"
      className="py-20 sm:py-24 bg-harsa-surface border-t border-harsa-line"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <span className="text-xs font-display font-bold uppercase tracking-[0.18em] text-harsa-blue">
              Proyek &amp; Lingkup Kapabilitas
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-harsa-ink mt-2">
              Portofolio Ruang Lingkup Pekerjaan
            </h2>
          </div>

          <div
            className="inline-flex flex-wrap gap-2 bg-white p-1.5 rounded-xl border border-harsa-line"
            role="tablist"
            aria-label="Filter Kategori Proyek"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeFilter === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(tab.value)}
                  className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-harsa-blue ${
                    isSelected
                      ? "bg-harsa-blue text-white shadow-xs"
                      : "text-harsa-slate hover:text-harsa-ink hover:bg-harsa-surface"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          id="project-grid"
          role="tabpanel"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="bg-white border border-harsa-line rounded-2xl p-6 shadow-card hover:shadow-card-hover hover:border-harsa-blue/40 transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <span
                  className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md ${project.badgeStyle}`}
                >
                  {project.badge}
                </span>
                <span className="text-xs font-mono text-harsa-muted">
                  {project.spec}
                </span>
              </div>

              <h3 className="font-display font-bold text-lg text-harsa-ink">
                {project.title}
              </h3>
              <p className="text-sm text-harsa-slate mt-2 leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-5 pt-4 border-t border-harsa-line">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] font-medium text-harsa-slate bg-harsa-surface px-2.5 py-1 rounded border border-harsa-line"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
