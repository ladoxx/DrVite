"use client";
import { motion } from "framer-motion";
import { Factory, Microscope, Truck, Headphones, Leaf, BadgeCheck } from "lucide-react";
import { useTranslations } from "next-intl";

const ICONS = [Factory, Microscope, Leaf, Truck, BadgeCheck, Headphones];

export default function B2BWhyChooseUsSection() {
  const t = useTranslations("oem");
  const reasons = [
    { title:t("why1Title"), desc:t("why1Desc") }, { title:t("why2Title"), desc:t("why2Desc") },
    { title:t("why3Title"), desc:t("why3Desc") }, { title:t("why4Title"), desc:t("why4Desc") },
    { title:t("why5Title"), desc:t("why5Desc") }, { title:t("why6Title"), desc:t("why6Desc") },
  ];
  return (
    <section className="section-spacing bg-white">
      <div className="section-padding max-w-[1400px] mx-auto">
        <motion.div initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:"-80px"}} transition={{duration:.7}} className="text-center mb-16 md:mb-24">
          <span className="text-brand-orange text-sm font-semibold tracking-widest uppercase">Why Choose Us</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-brand-dark mt-4 mb-6 leading-[1.15]">{t("whyTitle")}</h2>
          <p className="text-lg md:text-xl text-brand-gray max-w-2xl mx-auto leading-relaxed">{t("whyDesc")}</p>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {reasons.map((r,i)=>{const Icon=ICONS[i]; return (
            <motion.div key={r.title} initial={{opacity:0,y:40}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:"-60px"}} transition={{duration:.5,delay:i*.08}} className="group bg-brand-beige/30 rounded-3xl p-6 md:p-8 hover:bg-brand-beige hover:shadow-lg transition-all duration-500 hover:-translate-y-1">
              <div className="w-14 h-14 rounded-2xl bg-brand-orange/10 flex items-center justify-center mb-5 group-hover:bg-brand-orange/20 transition-colors duration-500"><Icon className="w-7 h-7 text-brand-orange" /></div>
              <h3 className="text-lg font-bold text-brand-dark mb-3">{r.title}</h3>
              <p className="text-sm text-brand-gray leading-relaxed">{r.desc}</p>
            </motion.div>
          );})}
        </div>
      </div>
    </section>
  );
}
