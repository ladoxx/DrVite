import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import StickyBuyButton from "@/components/layout/StickyBuyButton";
import IngredientsHeroSection from "@/components/sections/IngredientsHeroSection";
import IngredientExpandableCards from "@/components/sections/IngredientExpandableCards";
import IngredientsTimelineSection from "@/components/sections/IngredientsTimelineSection";
import ProductCTASection from "@/components/sections/ProductCTASection";

export const metadata: Metadata = {
  title: "원료 | 네이처독 - 자연이 선물한 최고의 원료",
  description:
    "네이처독의 6가지 핵심 원료를 과학적으로 분석합니다. 완두콩 단백질, 현미 & 귀리, 아마씨, 블루베리 & 크랜베리, 고구마 & 당근, 해바라기씨 오일.",
};

export default function IngredientsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <IngredientsHeroSection />
        <IngredientExpandableCards />
        <IngredientsTimelineSection />
        <ProductCTASection />
      </main>
      <Footer />
      <StickyBuyButton />
    </>
  );
}
