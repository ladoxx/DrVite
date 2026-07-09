"use client";
import { motion } from "framer-motion";
import { Target, Eye, Heart, Leaf } from "lucide-react";
import { useTranslations, useLocale } from "next-intl";

const DATA = {
  ko: {
    missionItems: ["식물성 단백질로 완전균형영양 실현","모든 원료의 투명한 공개와 이력 추적","반려동물 식품의 윤리적 기준 제시"],
    visionItems: ["글로벌 50개국 수출 네트워크 구축","자체 탄소 중립 생산 시설 확보","유기농 원료 공급망 100% 달성"],
  },
  en: {
    missionItems: ["Achieve complete balanced nutrition with plant-based protein","Full transparency and traceability of all ingredients","Set ethical standards for companion animal food"],
    visionItems: ["Build export networks across 50 countries","Achieve carbon-neutral production facilities","Reach 100% organic ingredient supply chain"],
  }
};

export default function CompanyMissionVisionSection() {
  const t = useTranslations("company");
  const locale = useLocale();
  const d = (DATA as any)[locale] || DATA.ko;
  return (
    <section className="section-spacing bg-white">
      <div className="section-padding max-w-[1400px] mx-auto">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          <motion.div initial={{opacity:0,x:-30}} whileInView={{opacity:1,x:0}} viewport={{once:true,margin:"-80px"}} transition={{duration:.7}} className="bg-gradient-to-br from-brand-beige to-brand-beige/50 rounded-3xl p-8 md:p-12">
            <div className="w-14 h-14 rounded-2xl bg-brand-green/10 flex items-center justify-center mb-6"><Target className="w-7 h-7 text-brand-green" /></div>
            <span className="text-brand-green text-sm font-semibold tracking-widest uppercase">Mission</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-brand-dark mt-4 mb-6 leading-[1.15]">{t("mission")}</h2>
            <p className="text-lg text-brand-gray leading-relaxed mb-6">{t("missionDesc")}</p>
            <ul className="space-y-3">
              {d.missionItems.map((item:string,i:number)=>(<li key={i} className="flex items-start gap-3 text-sm text-brand-dark/70"><Heart className="w-4 h-4 text-brand-green flex-shrink-0 mt-0.5" />{item}</li>))}
            </ul>
          </motion.div>
          <motion.div initial={{opacity:0,x:30}} whileInView={{opacity:1,x:0}} viewport={{once:true,margin:"-80px"}} transition={{duration:.7}} className="bg-gradient-to-br from-brand-dark-green/5 to-brand-green/5 rounded-3xl p-8 md:p-12">
            <div className="w-14 h-14 rounded-2xl bg-brand-dark-green/10 flex items-center justify-center mb-6"><Eye className="w-7 h-7 text-brand-dark-green" /></div>
            <span className="text-brand-dark-green text-sm font-semibold tracking-widest uppercase">Vision</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-brand-dark mt-4 mb-6 leading-[1.15]">{t("vision")}</h2>
            <p className="text-lg text-brand-gray leading-relaxed mb-6">{t("visionDesc")}</p>
            <ul className="space-y-3">
              {d.visionItems.map((item:string,i:number)=>(<li key={i} className="flex items-start gap-3 text-sm text-brand-dark/70"><Leaf className="w-4 h-4 text-brand-dark-green flex-shrink-0 mt-0.5" />{item}</li>))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
