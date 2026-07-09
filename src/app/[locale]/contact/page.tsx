import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ContactHeroSection from "@/components/sections/ContactHeroSection";
import ContactInfoSection from "@/components/sections/ContactInfoSection";
import ContactFormSection from "@/components/sections/ContactFormSection";

export const metadata: Metadata = {
  title: "문의하기 | 네이처독 - 언제든 문의하세요",
  description:
    "네이처독에 대한 모든 문의를 환영합니다. 이메일, 전화, 방문 상담. 영업일 기준 24시간 이내 답변. hello@naturedog.kr",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <ContactHeroSection />
        <ContactInfoSection />
        <ContactFormSection />
      </main>
      <Footer />
    </>
  );
}
