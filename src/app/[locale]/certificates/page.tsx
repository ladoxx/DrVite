import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import StickyBuyButton from "@/components/layout/StickyBuyButton";
import CertificatesHeroSection from "@/components/sections/CertificatesHeroSection";
import CertificatesGallerySection from "@/components/sections/CertificatesGallerySection";

export const metadata: Metadata = {
  title: "인증서 | 네이처독 - 신뢰의 증거",
  description:
    "네이처독이 획득한 국내외 공인 인증서를 확인하세요. HACCP, ISO 22000, Vegan Certified, Non-GMO, USDA Organic 등 투명한 품질 인증.",
};

export default function CertificatesPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <CertificatesHeroSection />
        <CertificatesGallerySection />
      </main>
      <Footer />
      <StickyBuyButton />
    </>
  );
}
