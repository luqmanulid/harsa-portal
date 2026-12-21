"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Menu, X } from "lucide-react";
import { HarsaLogo } from "./Logo";

const NAV_LINKS = [
  { href: "/#tentang", id: "tentang", label: "Tentang" },
  { href: "/#layanan", id: "layanan", label: "Layanan" },
  { href: "/#proyek", id: "proyek", label: "Proyek" },
  { href: "/artikel", id: "artikel", label: "Artikel" },
  { href: "/#kontak", id: "kontak", label: "Kontak" },
] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 12);

      const sections = document.querySelectorAll<HTMLElement>("section[id]");
      let current = "";
      sections.forEach((sec) => {
        const top = sec.offsetTop - 120;
        if (window.scrollY >= top) {
          current = sec.id;
        }
      });
      setActiveId(current);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  return (
    <header
      id="navbar"
      className={`sticky top-0 z-50 w-full bg-white/90 backdrop-blur-md border-b border-harsa-line transition-shadow duration-300 ${
        scrolled ? "shadow-sm" : ""
      }`}
    >
      <a
        href="#beranda"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-harsa-blue focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Langsung ke konten utama
      </a>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link
            href="/"
            className="flex items-center group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-harsa-blue rounded-md"
            aria-label="PT. Harsa Kala Solusindo Beranda"
          >
            <HarsaLogo variant="light" size="md" />
          </Link>

          <nav
            className="hidden md:flex items-center gap-8 text-sm font-medium text-harsa-slate"
            aria-label="Navigasi Utama"
          >
            {NAV_LINKS.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className={`nav-link hover:text-harsa-ink transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-harsa-blue rounded-sm ${
                  activeId === item.id ? "active" : ""
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/login"
              className="px-3.5 py-2 rounded-lg text-sm font-medium text-harsa-slate hover:text-harsa-ink hover:bg-harsa-surface transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-harsa-blue"
            >
              Portal
            </Link>
            <Link
              href="/#kontak"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-harsa-blue hover:bg-harsa-blue-dark text-white text-sm font-semibold transition-all shadow-sm hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-harsa-blue"
            >
              Konsultasi Proyek
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center p-2.5 rounded-lg text-harsa-ink hover:bg-harsa-surface border border-transparent hover:border-harsa-line transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-harsa-blue"
            aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
          >
            {mobileOpen ? (
              <X className="w-6 h-6" aria-hidden="true" />
            ) : (
              <Menu className="w-6 h-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-menu"
          className="md:hidden border-t border-harsa-line bg-white"
        >
          <div className="px-4 pt-3 pb-5 space-y-1">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2.5 rounded-lg text-sm font-medium text-harsa-slate hover:bg-harsa-surface hover:text-harsa-ink"
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-3 mt-2 border-t border-harsa-line flex flex-col gap-2">
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center w-full px-4 py-2.5 rounded-lg border border-harsa-line text-harsa-ink hover:bg-harsa-surface text-sm font-semibold"
              >
                Masuk Portal
              </Link>
              <Link
                href="/#kontak"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-lg bg-harsa-blue hover:bg-harsa-blue-dark text-white text-sm font-semibold"
              >
                Konsultasi Proyek
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
