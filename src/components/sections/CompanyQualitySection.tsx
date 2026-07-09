"use client";
import { motion } from "framer-motion";
import { Microscope, ClipboardCheck, RotateCcw, AlertTriangle, Shield, BadgeCheck } from "lucide-react";
import { useTranslations, useLocale } from "next-intl";

const ICONS = [ClipboardCheck, Microscope, RotateCcw, Shield, AlertTriangle, BadgeCheck];
const DATA = {
  ko: [
    { title:"원료 입고 검사", desc:"27가지 잔류 농약, 중금속, 곰팡이 독소 검사." },
    { title:"공정 중 샘플링", desc:"생산 중 30분마다 샘플을 채취해 실시간 분석." },
    { title:"완제품 전수 검사", desc:"출하 전 모든 배치의 영양 성분, 미생물 검사." },
    { title:"보존 샘플 관리", desc:"모든 생산 배치의 샘플을 2년간 보관." },
    { title:"HACCP 모니터링", desc:"CCP 24시간 센서 모니터링." },
    { title:"외부 기관 검증", desc:"연 2회 이상 외부 공인 검사 기관 교차 검증." },
  ],
  en: [
    { title:"Incoming Inspection", desc:"27 pesticide residue, heavy metal, and mycotoxin tests." },
    { title:"In-Process Sampling", desc:"Samples taken every 30 minutes for real-time analysis." },
    { title:"Final Product Testing", desc:"Every batch tested for nutrition, microbiology before release." },
    { title:"Retention Samples", desc:"Samples from every batch retained for 2 years." },
    { title:"HACCP Monitoring", desc:"24/7 sensor monitoring of all Critical Control Points." },
    { title:"External Verification", desc:"Cross-verified by accredited labs at least twice annually." },
  ]
};
export default function CompanyQualitySection() {
  const t = useTranslations("company");
  const locale = useLocale();
  const steps = (DATA as any)[locale] || DATA.ko;
  return (
    <section className="section-spacing bg-white">
      <div className="section-padding max-w-[1400px] mx-auto">
        <motion.div initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:"-80px"}} transition={{duration:.7}} className="text-center mb-16 md:mb-20">
          <span className="text-brand-green text-sm font-semibold tracking-widest uppercase">Quality</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-brand-dark mt-4 mb-6 leading-[1.15]">{t("qualityTitle")}</h2>
          <p className="text-lg text-brand-gray max-w-2xl mx-auto leading-relaxed">{t("qualityDesc")}</p>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {steps.map((s:any,i:number)=>{const Icon=ICONS[i];return(
            <motion.div key={s.title} initial={{opacity:0,y:40}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:"-60px"}} transition={{duration:.5,delay:i*.08}} className="group bg-brand-beige/30 rounded-3xl p-6 md:p-8 hover:bg-brand-beige hover:shadow-lg transition-all duration-500">
              <div className="flex items-center gap-3 mb-4"><span className="text-3xl font-extrabold text-brand-green/15 group-hover:text-brand-green/30 transition-colors">{String(i+1).padStart(2,"0")}</span><Icon className="w-6 h-6 text-brand-green" /></div>
              <h3 className="text-lg font-bold text-brand-dark mb-3">{s.title}</h3>
              <p className="text-sm text-brand-gray leading-relaxed">{s.desc}</p>
            </motion.div>
          );})}
        </div>
      </div>
    </section>
  );
}
