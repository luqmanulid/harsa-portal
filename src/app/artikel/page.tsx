import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { ARTICLES } from "@/lib/articles";
import {
  JsonLd,
  SITE_URL,
  buildOrganizationJsonLd,
} from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Artikel & Panduan Teknis SPKLU, BTS Power & BSS",
  description:
    "Kumpulan artikel panduan teknis dari PT. Harsa Kala Solusindo mengenai jasa instalasi SPKLU mobil listrik, perbandingan AC vs DC Fast Charging, standar K3 grounding, serta Rectifier & Battery BTS.",
  alternates: {
    canonical: "/artikel",
  },
  openGraph: {
    title: "Artikel & Panduan Teknis — PT. Harsa Kala Solusindo",
    description:
      "Panduan rekayasa infrastruktur energi dan telekomunikasi: pembangunan SPKLU, Rectifier & Battery BTS, dan BSS Motor Listrik.",
    url: "/artikel",
    type: "website",
    locale: "id_ID",
  },
};

export default function ArtikelIndexPage() {
  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Artikel & Panduan Teknis PT. Harsa Kala Solusindo",
    url: `${SITE_URL}/artikel`,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: ARTICLES.map((article, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `${SITE_URL}/artikel/${article.slug}`,
        name: article.title,
      })),
    },
  };

  return (
    <div className="flex min-h-screen flex-1 flex-col bg-white text-harsa-ink">
      <JsonLd data={buildOrganizationJsonLd()} />
      <JsonLd data={collectionJsonLd} />
      <Navbar />

      <main className="flex-1">
        <section className="bg-white bg-blueprint border-b border-harsa-line py-16 sm:py-20">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-harsa-blue-soft border border-harsa-blue-border text-harsa-blue text-xs font-semibold uppercase tracking-wide">
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              Wawasan &amp; Panduan Teknis
            </div>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-harsa-ink tracking-tight">
              Artikel Infrastruktur{" "}
              <span className="text-harsa-blue">SPKLU, BTS &amp; BSS</span>
            </h1>
            <p className="text-base sm:text-lg text-harsa-slate max-w-2xl leading-relaxed">
              Panduan praktis dari tim rekayasa PT. Harsa Kala Solusindo seputar
              pembangunan SPKLU mobil listrik, standar K3 kelistrikan, dan
              sistem catu daya telekomunikasi.
            </p>
          </div>
        </section>

        <section className="py-16 sm:py-20 bg-harsa-surface">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ARTICLES.map((article) => (
              <article
                key={article.slug}
                className="bg-white border border-harsa-line rounded-2xl p-6 shadow-card hover:shadow-card-hover hover:border-harsa-blue/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-harsa-blue bg-harsa-blue-soft px-2.5 py-1 rounded-md">
                      {article.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-harsa-muted">
                      <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                      {article.readingTime}
                    </span>
                  </div>

                  <h2 className="font-display font-bold text-lg text-harsa-ink leading-snug">
                    <Link
                      href={`/artikel/${article.slug}`}
                      className="hover:text-harsa-blue transition-colors"
                    >
                      {article.title}
                    </Link>
                  </h2>

                  <p className="text-sm text-harsa-slate mt-3 leading-relaxed">
                    {article.summary}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-harsa-line">
                  <Link
                    href={`/artikel/${article.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-harsa-blue hover:text-harsa-blue-dark transition-colors"
                  >
                    Baca selengkapnya
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
