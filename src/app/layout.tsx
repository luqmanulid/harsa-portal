import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans, Geist_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_APP_URL ?? "https://harsa-portal.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  title: {
    default:
      "PT. Harsa Kala Solusindo — Jasa Instalasi SPKLU, Rectifier BTS & BSS",
    template: "%s | PT. Harsa Kala Solusindo",
  },
  description:
    "Kontraktor jasa instalasi & pembangunan SPKLU mobil listrik (AC/DC Fast Charging), instalasi Rectifier & Battery BTS, dan BSS motor listrik di Indonesia. PT. Harsa Kala Solusindo — SCBD Jakarta Selatan.",
  keywords: [
    "Jasa Instalasi SPKLU",
    "Kontraktor Pembangunan SPKLU",
    "Pembangunan SPKLU Mobil Listrik",
    "Instalasi EV Charger Indonesia",
    "PT. Harsa Kala Solusindo",
    "Instalasi Rectifier BTS",
    "Battery BTS",
    "Battery Swap Station",
    "BSS Motor Listrik",
    "Infrastruktur Energi dan Telekomunikasi",
    "SCBD Jakarta Selatan",
  ],
  authors: [{ name: "PT. Harsa Kala Solusindo" }],
  creator: "PT. Harsa Kala Solusindo",
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "/",
    siteName: "PT. Harsa Kala Solusindo",
    title: "PT. Harsa Kala Solusindo — Infrastruktur Energi & Telekomunikasi",
    description:
      "Solusi rekayasa, instalasi, hingga commissioning untuk Rectifier & Battery BTS, Pembangunan SPKLU Mobil Listrik, dan BSS Motor Listrik.",
  },
  twitter: {
    card: "summary_large_image",
    title: "PT. Harsa Kala Solusindo — Infrastruktur Energi & Telekomunikasi",
    description:
      "Mitra strategis rekayasa daya telekomunikasi (Rectifier & Battery BTS) dan ekosistem kendaraan listrik (SPKLU & BSS).",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${inter.variable} ${plusJakartaSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-harsa-ink selection:bg-harsa-blue-soft selection:text-harsa-blue">
        {children}
      </body>
    </html>
  );
}
