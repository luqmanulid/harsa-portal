import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { SPKLU_FAQS } from "@/components/seo/JsonLd";

export function Faq() {
  return (
    <section
      id="faq"
      className="py-20 sm:py-24 bg-white border-t border-harsa-line"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-display font-bold uppercase tracking-[0.18em] text-harsa-blue">
            Pertanyaan Umum
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-harsa-ink mt-2">
            FAQ Instalasi SPKLU, BTS Power &amp; BSS
          </h2>
          <p className="text-harsa-slate mt-3 leading-relaxed">
            Informasi ringkas mengenai ruang lingkup, spesifikasi charger, dan
            alur kerja pembangunan infrastruktur bersama PT. Harsa Kala
            Solusindo.
          </p>
        </div>

        <div className="space-y-3">
          {SPKLU_FAQS.map((item, idx) => (
            <details
              key={item.question}
              open={idx === 0}
              className="group rounded-2xl border border-harsa-line bg-harsa-surface p-5 sm:p-6 open:bg-white open:border-harsa-blue/40 transition-colors"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display font-bold text-base text-harsa-ink">
                <span>{item.question}</span>
                <ChevronDown
                  className="h-5 w-5 shrink-0 text-harsa-slate transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="mt-3 text-sm text-harsa-slate leading-relaxed">
                {item.answer}
              </p>
            </details>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/layanan/instalasi-spklu"
            className="inline-flex items-center gap-2 text-sm font-semibold text-harsa-blue hover:text-harsa-blue-dark transition-colors"
          >
            Pelajari detail lengkap Jasa Instalasi &amp; Pembangunan SPKLU
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
