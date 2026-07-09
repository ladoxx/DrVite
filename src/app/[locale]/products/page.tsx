import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import StickyBuyButton from "@/components/layout/StickyBuyButton";
import ProductHeroSection from "@/components/sections/ProductHeroSection";
import ProductImageGallery from "@/components/sections/ProductImageGallery";
import ProductIngredientsSection from "@/components/sections/ProductIngredientsSection";
import ProductNutritionSection from "@/components/sections/ProductNutritionSection";
import ProductFeedingGuideSection from "@/components/sections/ProductFeedingGuideSection";
import ProductBenefitsSection from "@/components/sections/ProductBenefitsSection";
import ProductStorageSection from "@/components/sections/ProductStorageSection";
import ProductFAQSection from "@/components/sections/ProductFAQSection";
import ProductMarketplaceSection from "@/components/sections/ProductMarketplaceSection";
import ProductCTASection from "@/components/sections/ProductCTASection";

export const metadata: Metadata = {
  title: "제품 | 네이처독 - 식물성 프리미엄 도그푸드",
  description:
    "100% 식물성 원료로 만든 프리미엄 비건 도그푸드. 완두콩 단백질 28% 이상, 글루텐 프리, 저온 압출 공법. 반려견의 건강을 위한 최선의 선택.",
};

export default function ProductsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <ProductHeroSection />
        <ProductImageGallery />
        <ProductBenefitsSection />
        <ProductIngredientsSection />
        <ProductNutritionSection />
        <ProductFeedingGuideSection />
        <ProductStorageSection />
        <ProductMarketplaceSection />
        <ProductFAQSection />
        <ProductCTASection />
      </main>
      <Footer />
      <StickyBuyButton />
    </>
  );
}
