import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import StickyBuyButton from "@/components/layout/StickyBuyButton";
import HeroSection from "@/components/sections/HeroSection";
import AboutProductSection from "@/components/sections/AboutProductSection";
import ProductFeaturesSection from "@/components/sections/ProductFeaturesSection";
import IngredientsPreviewSection from "@/components/sections/IngredientsPreviewSection";
import WhyVeganSection from "@/components/sections/WhyVeganSection";
import ManufacturingProcessSection from "@/components/sections/ManufacturingProcessSection";
import CertificatesPreviewSection from "@/components/sections/CertificatesPreviewSection";
import OEMPreviewSection from "@/components/sections/OEMPreviewSection";
import CustomerReviewsSection from "@/components/sections/CustomerReviewsSection";
import FAQSection from "@/components/sections/FAQSection";
import ContactSection from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutProductSection />
        <ProductFeaturesSection />
        <IngredientsPreviewSection />
        <WhyVeganSection />
        <ManufacturingProcessSection />
        <CertificatesPreviewSection />
        <OEMPreviewSection />
        <CustomerReviewsSection />
        <FAQSection />
        <ContactSection />
      </main>
      <Footer />
      <StickyBuyButton />
    </>
  );
}
