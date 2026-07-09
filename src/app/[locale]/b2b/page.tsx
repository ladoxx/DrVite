import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import B2BHeroSection from "@/components/sections/B2BHeroSection";
import B2BWhyChooseUsSection from "@/components/sections/B2BWhyChooseUsSection";
import B2BTimelineSection from "@/components/sections/B2BTimelineSection";
import B2BMOQSection from "@/components/sections/B2BMOQSection";
import B2BPackageCustomizationSection from "@/components/sections/B2BPackageCustomizationSection";
import B2BInquirySection from "@/components/sections/B2BInquirySection";

export const metadata: Metadata = {
  title: "OEM · Private Label | 네이처독 - 당신의 브랜드로 다시 태어납니다",
  description:
    "프리미엄 비건 도그푸드를 자체 브랜드로 런칭하세요. 패키지 디자인부터 생산, 물류까지 원스톱 OEM 솔루션. 5톤 이상 주문 시 디자인 무료.",
};

export default function B2BPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <B2BHeroSection />
        <B2BWhyChooseUsSection />
        <B2BTimelineSection />
        <B2BMOQSection />
        <B2BPackageCustomizationSection />
        <B2BInquirySection />
      </main>
      <Footer />
    </>
  );
}
