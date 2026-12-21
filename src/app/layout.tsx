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

const siteUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "PT. Harsa Kala Solusindo — Infrastruktur Energi & Telekomunikasi",
    template: "%s | PT. Harsa Kala Solusindo",
  },
  description:
    "PT. Harsa Kala Solusindo menyediakan solusi rekayasa infrastruktur energi dan telekomunikasi: Instalasi Rectifier & Battery BTS, Pembangunan SPKLU Mobil Listrik, dan BSS Motor Listrik.",
  keywords: [
    "PT. Harsa Kala Solusindo",
    "Instalasi Rectifier BTS",
    "Battery BTS",
    "Pembangunan SPKLU",
    "SPKLU Mobil Listrik",
    "Battery Swap Station",
    "BSS Motor Listrik",
    "Infrastruktur Energi",
    "Infrastruktur Telekomunikasi",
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
