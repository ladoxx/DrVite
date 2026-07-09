"use client";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { useTranslations } from "next-intl";

const REVIEWS_KO = [
  { rating:5, text:"알레르기가 심한 아이인데, 네이처독으로 바꾸고 피부가 정말 좋아졌어요.", author:"김지은", pet:"말티즈 · 3살" },
  { rating:5, text:"비건 사료라고 해서 영양이 부족하지 않을까 걱정했는데, 활동량도 늘고 변 상태도 아주 좋아요.", author:"박민수", pet:"골든 리트리버 · 5살" },
  { rating:5, text:"환경을 생각하는 마음으로 시작했는데 반려견 건강까지 좋아져서 1석 2조예요.", author:"이서연", pet:"푸들 · 2살" },
  { rating:4, text:"입자가 좀 더 작았으면 좋겠지만, 제품 자체는 정말 만족합니다. 배변 냄새도 확실히 줄었어요.", author:"최현우", pet:"시바견 · 4살" },
];
const REVIEWS_EN = [
  { rating:5, text:"My dog had severe allergies, but after switching to Dr.Vite, her skin improved dramatically.", author:"Jieun Kim", pet:"Maltese · 3yo" },
  { rating:5, text:"I was worried vegan food wouldn't have enough nutrition, but my dog's energy increased and stool quality is excellent.", author:"Minsu Park", pet:"Golden Retriever · 5yo" },
  { rating:5, text:"Started for environmental reasons, but my dog's health improved too — a win-win!", author:"Seoyeon Lee", pet:"Poodle · 2yo" },
  { rating:4, text:"Wish the kibble was slightly smaller, but very satisfied with the product. Noticeably less odor.", author:"Hyunwoo Choi", pet:"Shiba Inu · 4yo" },
];
export default function CustomerReviewsSection() {
  const t = useTranslations("reviews");
  return (
    <section className="section-spacing bg-brand-beige">
      <div className="section-padding max-w-[1400px] mx-auto">
        <motion.div initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:"-80px"}} transition={{duration:.7}} className="text-center mb-16 md:mb-24">
          <span className="text-brand-green text-sm font-semibold tracking-widest uppercase">{t("sectionTitle")}</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-brand-dark mt-4 mb-6 leading-[1.15]">{t("title")}</h2>
          <p className="text-lg md:text-xl text-brand-gray max-w-2xl mx-auto leading-relaxed">{t("description")}</p>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          <ReviewsList />
        </div>
      </div>
    </section>
  );
}
function ReviewsList() {
  const t = useTranslations();
  const locale = t("common.language") === "English" ? "en" : "ko";
  const reviews = locale === "en" ? REVIEWS_EN : REVIEWS_KO;
  return reviews.map((r,i)=>(
    <motion.div key={r.author} initial={{opacity:0,y:40}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:"-60px"}} transition={{duration:.5,delay:i*.1}} className="bg-white rounded-3xl p-6 md:p-8 flex flex-col">
      <div className="flex gap-0.5 mb-4">{Array.from({length:5}).map((_,j)=>(<Star key={j} className={`w-4 h-4 ${j<r.rating?"fill-brand-orange text-brand-orange":"text-brand-gray/20"}`} />))}</div>
      <p className="text-brand-dark/80 leading-relaxed text-sm md:text-base flex-1 mb-6">&ldquo;{r.text}&rdquo;</p>
      <div><div className="text-sm font-bold text-brand-dark">{r.author}</div><div className="text-xs text-brand-gray mt-0.5">{r.pet}</div></div>
    </motion.div>
  ));
}
