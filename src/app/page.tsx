import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { Services } from "@/components/landing/Services";
import { Projects } from "@/components/landing/Projects";
import { Faq } from "@/components/landing/Faq";
import { Contact } from "@/components/landing/Contact";
import { Footer } from "@/components/landing/Footer";
import {
  JsonLd,
  SPKLU_FAQS,
  buildFaqJsonLd,
  buildOrganizationJsonLd,
} from "@/components/seo/JsonLd";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-1 flex-col bg-white text-harsa-ink">
      <JsonLd data={buildOrganizationJsonLd()} />
      <JsonLd data={buildFaqJsonLd(SPKLU_FAQS)} />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Services />
        <Projects />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
