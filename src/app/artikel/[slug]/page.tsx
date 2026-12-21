import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, Clock } from "lucide-react";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { ARTICLES, getArticleBySlug } from "@/lib/articles";
import {
  JsonLd,
  SITE_URL,
  buildFaqJsonLd,
  buildOrganizationJsonLd,
} from "@/components/seo/JsonLd";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    return { title: "Artikel Tidak Ditemukan" };
  }

  return {
    title: article.title,
    description: article.description,
    keywords: [...article.keywords],
    alternates: {
      canonical: `/artikel/${article.slug}`,
    },
    openGraph: {
      type: "article",
      locale: "id_ID",
      url: `/artikel/${article.slug}`,
      title: article.title,
      description: article.description,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      authors: ["PT. Harsa Kala Solusindo"],
    },
  };
}

export default async function ArticleDetailPage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = ARTICLES.filter((item) => item.slug !== article.slug);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    inLanguage: "id-ID",
    mainEntityOfPage: `${SITE_URL}/artikel/${article.slug}`,
    author: {
      "@id": `${SITE_URL}/#organization`,
    },
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Beranda", item: `${SITE_URL}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: "Artikel",
        item: `${SITE_URL}/artikel`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: article.title,
        item: `${SITE_URL}/artikel/${article.slug}`,
      },
    ],
  };

  const waUrl = `https://wa.me/6287778790064?text=${encodeURIComponent(
    `Halo PT. Harsa Kala Solusindo, saya membaca artikel "${article.title}" dan ingin berkonsultasi mengenai proyek kami.`
  )}`;

  return (
    <div className="flex min-h-screen flex-1 flex-col bg-white text-harsa-ink">
      <JsonLd data={buildOrganizationJsonLd()} />
      <JsonLd data={articleJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      {article.faqs.length > 0 && <JsonLd data={buildFaqJsonLd(article.faqs)} />}

      <Navbar />

      <main className="flex-1">
        <article>
          {/* Header */}
          <header className="bg-white bg-blueprint border-b border-harsa-line py-14 sm:py-20">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
              <Link
                href="/artikel"
                className="inline-flex items-center gap-2 text-xs font-semibold text-harsa-slate hover:text-harsa-blue transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                Semua Artikel
              </Link>

              <div className="flex flex-wrap items-center gap-3 text-xs text-harsa-muted">
                <span className="font-bold uppercase tracking-wider text-harsa-blue bg-harsa-blue-soft px-2.5 py-1 rounded-md">
                  {article.category}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                  {article.publishedAt}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  {article.readingTime}
                </span>
              </div>

              <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-harsa-ink leading-tight tracking-tight">
                {article.title}
              </h1>

              <p className="text-base sm:text-lg text-harsa-slate leading-relaxed">
                {article.summary}
              </p>
            </div>
          </header>

          {/* Body */}
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
            {article.sections.map((section) => (
              <section key={section.id} id={section.id} className="space-y-4">
                <h2 className="font-display font-bold text-2xl text-harsa-ink">
                  {section.heading}
                </h2>

                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-sm sm:text-base text-harsa-slate leading-relaxed"
                  >
                    {paragraph}
                  </p>
                ))}

                {section.bullets && (
                  <ul className="space-y-3 rounded-2xl border border-harsa-line bg-harsa-surface p-5 sm:p-6">
                    {section.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 text-sm text-harsa-slate leading-relaxed"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-harsa-blue" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.table && (
                  <div className="overflow-x-auto rounded-xl border border-harsa-line">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-harsa-surface text-xs font-display font-bold uppercase tracking-wider text-harsa-ink">
                        <tr>
                          {section.table.headers.map((header) => (
                            <th key={header} className="px-4 py-3">
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-harsa-line bg-white">
                        {section.table.rows.map((row) => (
                          <tr key={row[0]}>
                            {row.map((cell, cellIdx) => (
                              <td
                                key={`${row[0]}-${cellIdx}`}
                                className={`px-4 py-3 ${
                                  cellIdx === 0
                                    ? "font-semibold text-harsa-ink"
                                    : "text-harsa-slate"
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ))}

            {/* Article FAQs */}
            {article.faqs.length > 0 && (
              <section className="pt-8 border-t border-harsa-line space-y-4">
                <h2 className="font-display font-bold text-2xl text-harsa-ink">
                  Pertanyaan Terkait
                </h2>
                <div className="space-y-3">
                  {article.faqs.map((faq) => (
                    <div
                      key={faq.question}
                      className="rounded-xl border border-harsa-line bg-harsa-surface p-5"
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
              </section>
            )}

            {/* CTA Card */}
            <div className="rounded-2xl bg-harsa-ink text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <h2 className="font-display font-bold text-xl">
                  Butuh Kontraktor SPKLU, BTS Power, atau BSS?
                </h2>
                <p className="text-sm text-slate-300 mt-1">
                  Konsultasikan kebutuhan survei dan penawaran teknis bersama
                  PT. Harsa Kala Solusindo (+62 877-7879-0064).
                </p>
              </div>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center gap-2 px-5 py-3 rounded-lg bg-harsa-blue hover:bg-harsa-blue-dark text-white text-sm font-semibold transition-colors"
              >
                Konsultasi WhatsApp
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </article>

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <section className="py-14 bg-harsa-surface border-t border-harsa-line">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="font-display font-bold text-xl text-harsa-ink mb-6">
                Artikel Lainnya
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {relatedArticles.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/artikel/${item.slug}`}
                    className="bg-white border border-harsa-line hover:border-harsa-blue/40 rounded-2xl p-6 shadow-card transition-all block"
                  >
                    <span className="text-[11px] font-bold uppercase tracking-wider text-harsa-blue">
                      {item.category}
                    </span>
                    <h3 className="font-display font-bold text-base text-harsa-ink mt-2">
                      {item.title}
                    </h3>
                    <p className="text-xs text-harsa-slate mt-2 line-clamp-2">
                      {item.summary}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
