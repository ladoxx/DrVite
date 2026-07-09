"use client";

import { motion } from "framer-motion";
import { Factory, Paintbrush, Truck, ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

const ICONS = [Factory, Paintbrush, Truck];

export default function OEMPreviewSection() {
  const t = useTranslations("oem");
  const features = [
    { title:t("why1Title"), desc:t("why1Desc") },
    { title:t("why4Title"), desc:t("why4Desc") },
    { title:"맞춤형 패키징", desc:"5톤 이상 주문 시 무료 패키지 디자인." },
  ];
  return (
    <section className="section-spacing bg-white">
      <div className="section-padding max-w-[1400px] mx-auto">
        <motion.div initial={{ opacity:0,y:30 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true,margin:"-80px" }} transition={{ duration:.7 }} className="text-center mb-16 md:mb-24">
          <span className="inline-block bg-brand-orange/10 text-brand-orange text-sm font-semibold tracking-widest uppercase px-4 py-2 rounded-full mb-6">{t("sectionTitle")}</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-brand-dark mt-4 mb-6 leading-[1.15]">{t("heroTitle")}</h2>
          <p className="text-lg md:text-xl text-brand-gray max-w-2xl mx-auto leading-relaxed">{t("heroDescription")}</p>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {features.map((f,i)=>{ const Icon=ICONS[i]; return (
            <motion.div key={f.title} initial={{ opacity:0,y:40 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true,margin:"-60px" }} transition={{ duration:.5,delay:i*.15 }} className="text-center p-8 rounded-3xl hover:bg-brand-beige/50 transition-colors duration-500">
              <div className="w-16 h-16 rounded-2xl bg-brand-orange/10 flex items-center justify-center mx-auto mb-5"><Icon className="w-8 h-8 text-brand-orange" /></div>
              <h3 className="text-xl font-bold text-brand-dark mb-3">{f.title}</h3>
              <p className="text-brand-gray leading-relaxed">{f.desc}</p>
            </motion.div>
          );})}
        </div>
        <motion.div initial={{ opacity:0,y:30 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true,margin:"-60px" }} transition={{ duration:.6,delay:.3 }} className="bg-gradient-to-r from-brand-dark-green to-brand-green rounded-3xl p-8 md:p-12 text-center text-white">
          <h3 className="text-2xl md:text-3xl font-extrabold mb-4">5{t("moqValue").replace("5 ","").replace("Tons","톤")} 이상 주문 시<br /><span className="text-brand-orange">패키지 디자인 {t("freeDesign")}</span></h3>
          <p className="text-white/80 text-base md:text-lg max-w-xl mx-auto leading-relaxed mb-8">브랜드만의 아이덴티티를 담은 맞춤형 패키지 디자인을 무료로 제공해 드립니다.</p>
          <Link href="/b2b" className="inline-flex items-center gap-2 bg-white text-brand-dark-green px-8 py-4 rounded-2xl font-bold hover:bg-brand-beige transition-colors duration-300 group">
            {t("ctaInquiry")} <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
