import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhereToBuyHeroSection from "@/components/sections/WhereToBuyHeroSection";
import WhereToBuyMarketplaceSection from "@/components/sections/WhereToBuyMarketplaceSection";

export const metadata: Metadata = {
  title: "구매처 | 네이처독 - 어디서 구매하나요?",
  description:
    "쿠팡, 네이버 스마트스토어, 11번가, 컬리에서 네이처독을 만나보세요. 로켓배송, 네이버페이 적립, T멤버십 할인, 샛별배송.",
};

export default function WhereToBuyPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <WhereToBuyHeroSection />
        <WhereToBuyMarketplaceSection />
      </main>
      <Footer />
    </>
  );
}
