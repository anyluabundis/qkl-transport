import { useTranslations } from "next-intl";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TrustBar from "@/components/TrustBar";
import GallerySection from "@/components/GallerySection";
import ServicesSection from "@/components/ServicesSection";
import WhySection from "@/components/WhySection";
import AreasSection from "@/components/AreasSection";
import CtaSection from "@/components/CtaSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <TrustBar />
        <ServicesSection />
        <GallerySection />
        <WhySection />
        <AreasSection />
        <CtaSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
