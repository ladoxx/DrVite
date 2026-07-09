"use client";
import { motion } from "framer-motion";
import { Factory, Shield, Thermometer, Users } from "lucide-react";
import { useTranslations, useLocale } from "next-intl";

const ICONS = [Factory, Thermometer, Shield, Users];
const DATA = {
  ko: [
    { title:"HACCP 인증 생산 라인", desc:"연간 500톤 규모의 최신 생산 설비를 갖추고 있습니다." },
    { title:"저온 압출 시스템", desc:"영양소 파괴를 최소화하는 저온 압출 공법을 적용했습니다." },
    { title:"클린룸 포장 시설", desc:"ISO Class 8 수준의 클린룸에서 포장이 이루어집니다." },
    { title:"숙련된 생산 인력", desc:"평균 경력 8년 이상의 생산 전문 인력이 3교대 근무합니다." },
  ],
  en: [
    { title:"HACCP-Certified Line", desc:"State-of-the-art facility with 500-ton annual production capacity." },
    { title:"Low-Temp Extrusion", desc:"Proprietary low-temperature process preserves 40% more vitamins." },
    { title:"Cleanroom Packaging", desc:"ISO Class 8 cleanroom with nitrogen-flushed packaging." },
    { title:"Expert Production Team", desc:"Average 8+ years experience, operating 3 shifts for stable supply." },
  ]
};
export default function CompanyFactorySection() {
  const t = useTranslations("company");
  const locale = useLocale();
  const features = (DATA as any)[locale] || DATA.ko;
  return (
    <section className="section-spacing bg-brand-beige">
      <div className="section-padding max-w-[1400px] mx-auto">
        <motion.div initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:"-80px"}} transition={{duration:.7}} className="text-center mb-16 md:mb-20">
          <span className="text-brand-green text-sm font-semibold tracking-widest uppercase">Factory</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-brand-dark mt-4 mb-6 leading-[1.15]">{t("factoryTitle")}</h2>
          <p className="text-lg text-brand-gray max-w-2xl mx-auto leading-relaxed">{t("factoryDesc")}</p>
        </motion.div>
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <motion.div initial={{opacity:0,x:-30}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{duration:.7}} className="aspect-[4/3] bg-gradient-to-br from-brand-beige via-white to-brand-green/5 rounded-3xl flex items-center justify-center shadow-lg"><Factory className="w-24 h-24 text-brand-green/15" /></motion.div>
          <div className="space-y-4">
            {features.map((f:any,i:number)=>{const Icon=ICONS[i];return(
              <motion.div key={f.title} initial={{opacity:0,x:30}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{duration:.5,delay:i*.1}} className="bg-white rounded-2xl p-5 flex gap-4 hover:shadow-md transition-all duration-500">
                <div className="w-12 h-12 rounded-xl bg-brand-green/8 flex items-center justify-center flex-shrink-0"><Icon className="w-6 h-6 text-brand-green" /></div>
                <div><h3 className="text-base font-bold text-brand-dark mb-1">{f.title}</h3><p className="text-sm text-brand-gray leading-relaxed">{f.desc}</p></div>
              </motion.div>
            );})}
          </div>
        </div>
      </div>
    </section>
  );
}
