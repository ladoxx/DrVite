"use client";
import { motion } from "framer-motion";
import { Sparkles, Heart, Brain, Bone, Eye, Zap } from "lucide-react";
import { useTranslations, useLocale } from "next-intl";

const ICONS = [Sparkles, Heart, Brain, Bone, Zap, Eye];
const BENEFITS = {
  ko: [
    { title:"피부 & 모질 개선", desc:"오메가-3와 오메가-6의 최적 배합으로 건강한 피부 장벽과 윤기나는 털을 유지합니다." },
    { title:"심장 건강", desc:"식물성 단백질과 타우린 보충으로 심장 기능을 지원합니다." },
    { title:"인지 기능 지원", desc:"블루베리와 크랜베리의 항산화 성분이 뇌 건강을 지원합니다." },
    { title:"관절 & 뼈 건강", desc:"칼슘과 인의 균형 잡힌 비율로 튼튼한 뼈와 관절을 유지합니다." },
    { title:"소화 & 에너지", desc:"소화율 95% 이상의 고품질 탄수화물이 지속적인 에너지를 공급합니다." },
    { title:"눈 건강", desc:"당근의 베타카로틴과 블루베리의 안토시아닌이 시력 보호에 도움을 줍니다." },
  ],
  en: [
    { title:"Skin & Coat", desc:"Optimal Omega-3 to Omega-6 ratio for healthy skin barrier and a shiny coat." },
    { title:"Heart Health", desc:"Plant-based protein with taurine supplementation supports cardiac function." },
    { title:"Cognitive Support", desc:"Antioxidants from blueberries and cranberries support brain health." },
    { title:"Joint & Bone", desc:"Balanced calcium-to-phosphorus ratio maintains strong bones and joints." },
    { title:"Digestion & Energy", desc:"95%+ digestibility premium carbohydrates provide sustained energy." },
    { title:"Eye Health", desc:"Beta-carotene from carrots and anthocyanins from blueberries support vision." },
  ]
};

export default function ProductBenefitsSection() {
  const t = useTranslations("product");
  const locale = useLocale();
  const benefits = (BENEFITS as any)[locale] || BENEFITS.ko;
  return (
    <section className="section-spacing bg-white">
      <div className="section-padding max-w-[1400px] mx-auto">
        <motion.div initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:"-80px"}} transition={{duration:.7}} className="text-center mb-16 md:mb-24">
          <span className="text-brand-green text-sm font-semibold tracking-widest uppercase">Benefits</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-brand-dark mt-4 mb-6 leading-[1.15]">{t("benefitsTitle")}</h2>
          <p className="text-lg md:text-xl text-brand-gray max-w-2xl mx-auto leading-relaxed">{t("benefitsDesc")}</p>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {benefits.map((b:any,i:number)=>{const Icon=ICONS[i];return(
            <motion.div key={b.title} initial={{opacity:0,y:40}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:"-60px"}} transition={{duration:.5,delay:i*.08}} className="group bg-brand-beige/40 rounded-3xl p-6 md:p-8 hover:bg-brand-beige hover:shadow-lg transition-all duration-500 hover:-translate-y-1">
              <div className="w-12 h-12 rounded-xl bg-brand-green/10 flex items-center justify-center mb-5 group-hover:bg-brand-green/20 transition-colors"><Icon className="w-6 h-6 text-brand-green" /></div>
              <h3 className="text-lg font-bold text-brand-dark mb-3">{b.title}</h3>
              <p className="text-sm text-brand-gray leading-relaxed">{b.desc}</p>
            </motion.div>
          );})}
        </div>
      </div>
    </section>
  );
}
