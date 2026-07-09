import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CompanyHeroSection from "@/components/sections/CompanyHeroSection";
import CompanyMissionVisionSection from "@/components/sections/CompanyMissionVisionSection";
import CompanyValuesSection from "@/components/sections/CompanyValuesSection";
import CompanyStatisticsSection from "@/components/sections/CompanyStatisticsSection";
import CompanyFactorySection from "@/components/sections/CompanyFactorySection";
import CompanyQualitySection from "@/components/sections/CompanyQualitySection";
import CompanyTimelineSection from "@/components/sections/CompanyTimelineSection";
import CompanyGallerySection from "@/components/sections/CompanyGallerySection";

export const metadata: Metadata = {
  title: "브랜드 | 네이처독 - 반려견과 지구를 함께 생각합니다",
  description:
    "네이처독의 미션, 비전, 핵심 가치, 연혁을 소개합니다. HACCP 인증 생산 시설과 6단계 품질 관리 시스템으로 신뢰를 만듭니다.",
};

export default function CompanyPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <CompanyHeroSection />
        <CompanyMissionVisionSection />
        <CompanyValuesSection />
        <CompanyStatisticsSection />
        <CompanyFactorySection />
        <CompanyQualitySection />
        <CompanyTimelineSection />
        <CompanyGallerySection />
      </main>
      <Footer />
    </>
  );
}
