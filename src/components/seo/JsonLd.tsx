export const SITE_URL =
  process.env.NEXT_PUBLIC_APP_URL ?? "https://harsa-portal.vercel.app";

export interface FaqEntry {
  question: string;
  answer: string;
}

export const SPKLU_FAQS: readonly FaqEntry[] = [
  {
    question:
      "Apa saja lingkup pekerjaan jasa instalasi dan pembangunan SPKLU di PT. Harsa Kala Solusindo?",
    answer:
      "PT. Harsa Kala Solusindo menangani pembangunan SPKLU secara end-to-end: survey daya listrik eksisting dan desain layout area, pekerjaan sipil (pondasi charger, pelindung bollard, kanopi), instalasi panel distribusi dan sistem grounding, pemasangan unit EV Charger AC maupun DC Fast Charging, hingga testing, commissioning, dan dukungan maintenance berkala.",
  },
  {
    question:
      "Jenis charger SPKLU apa saja yang dapat dipasang oleh PT. Harsa Kala Solusindo?",
    answer:
      "Kami melayani instalasi AC Charger (7 kW – 22 kW) untuk perkantoran, hotel, dan hunian komersial, serta DC Fast Charging hingga Ultra-Fast Charging (60 kW – 240 kW+) untuk area komersial, mall, rest area, dan hub armada kendaraan listrik.",
  },
  {
    question:
      "Apakah PT. Harsa Kala Solusindo melayani instalasi SPKLU di luar Jakarta?",
    answer:
      "Ya. Meskipun kantor pusat kami berada di Gedung Office 8, Level 18-A, SCBD Jakarta Selatan, tim rekayasa kami melayani survei, instalasi, dan commissioning proyek SPKLU, Rectifier & Battery BTS, serta BSS Motor Listrik di Jabodetabek maupun berbagai kota di seluruh Indonesia.",
  },
  {
    question:
      "Bagaimana tahapan memulai proyek pembangunan SPKLU, BTS Power, atau BSS?",
    answer:
      "Proses dimulai dari konsultasi kebutuhan melalui WhatsApp (+62 877-7879-0064), dilanjutkan Survey & Assessment lokasi, penyusunan desain teknis (single-line diagram & RAB), instalasi kelistrikan serta sipil sesuai standar K3, dan diakhiri Commissioning & Handover siap operasi.",
  },
];

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness"],
    "@id": `${SITE_URL}/#organization`,
    name: "PT. Harsa Kala Solusindo",
    alternateName: "Harsa Kala Solusindo",
    url: SITE_URL,
    telephone: "+62-877-7879-0064",
    description:
      "Perusahaan rekayasa dan kontraktor infrastruktur energi dan telekomunikasi di Indonesia: Jasa Instalasi & Pembangunan SPKLU Mobil Listrik, Instalasi Rectifier & Battery BTS, dan Battery Swap Station (BSS) Motor Listrik.",
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Gedung Office 8, Level 18-A, Jalan Senopati No. 8B, Kawasan SCBD",
      addressLocality: "Jakarta Selatan",
      addressRegion: "DKI Jakarta",
      addressCountry: "ID",
    },
    areaServed: {
      "@type": "Country",
      name: "Indonesia",
    },
    knowsAbout: [
      "Instalasi SPKLU Mobil Listrik",
      "Pembangunan Stasiun Pengisian Kendaraan Listrik Umum",
      "EV Fast Charging Infrastructure",
      "Instalasi Rectifier dan Battery BTS",
      "Battery Swap Station Motor Listrik",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Layanan Infrastruktur Energi & Telekomunikasi",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Jasa Instalasi & Pembangunan SPKLU Mobil Listrik",
            url: `${SITE_URL}/layanan/instalasi-spklu`,
            serviceType: "EV Charging Station Installation",
            areaServed: "Indonesia",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Instalasi Rectifier & Battery BTS Telekomunikasi",
            serviceType: "Telecom DC Power System Installation",
            areaServed: "Indonesia",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Pembangunan Battery Swap Station (BSS) Motor Listrik",
            serviceType: "Battery Swap Station Deployment",
            areaServed: "Indonesia",
          },
        },
      ],
    },
  };
}

export function buildFaqJsonLd(faqs: readonly FaqEntry[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildSpkluServiceJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Jasa Instalasi & Pembangunan SPKLU Mobil Listrik",
    serviceType: "Pembangunan Stasiun Pengisian Kendaraan Listrik Umum (SPKLU)",
    url: `${SITE_URL}/layanan/instalasi-spklu`,
    provider: {
      "@id": `${SITE_URL}/#organization`,
    },
    areaServed: {
      "@type": "Country",
      name: "Indonesia",
    },
    description:
      "Layanan kontraktor pembangunan dan instalasi SPKLU mobil listrik (AC Charger & DC Fast Charging) mulai dari survei daya, pekerjaan sipil & kanopi, panel kelistrikan & grounding, hingga testing dan commissioning.",
  };
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
