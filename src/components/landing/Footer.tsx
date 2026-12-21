import Link from "next/link";
import { HarsaLogo } from "./Logo";

const FOOTER_LINKS = [
  { href: "/#tentang", label: "Tentang" },
  { href: "/#layanan", label: "Layanan" },
  { href: "/layanan/instalasi-spklu", label: "Instalasi SPKLU" },
  { href: "/#proyek", label: "Proyek" },
  { href: "/artikel", label: "Artikel" },
  { href: "/#kontak", label: "Kontak" },
] as const;

export function Footer() {
  return (
    <footer className="bg-[#111317] text-slate-400 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-white/10">
          <Link
            href="/"
            aria-label="Kembali ke beranda — PT. Harsa Kala Solusindo"
            className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400 rounded-md"
          >
            <HarsaLogo variant="dark" size="sm" />
          </Link>

          <nav
            className="flex flex-wrap items-center gap-6 text-sm"
            aria-label="Navigasi Footer"
          >
            {FOOTER_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="hover:text-white transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/login"
              className="text-slate-300 hover:text-white transition-colors font-medium"
            >
              Portal
            </Link>
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            &copy; 2026 PT. Harsa Kala Solusindo. Seluruh hak cipta dilindungi.
          </p>
          <p>SCBD, Jakarta Selatan &bull; +62 877-7879-0064</p>
        </div>
      </div>
    </footer>
  );
}
