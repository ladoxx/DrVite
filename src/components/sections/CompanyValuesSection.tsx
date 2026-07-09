"use client";

import { motion } from "framer-motion";
import { Heart, Leaf, Shield, Users, Lightbulb, Globe } from "lucide-react";
import { useTranslations } from "next-intl";

const ICONS = [Heart, Leaf, Shield, Users, Lightbulb, Globe];

export default function CompanyValuesSection() {
  const t = useTranslations("company");
  const values = [
    { title: t("v1Title"), desc: t("v1Desc") }, { title: t("v2Title"), desc: t("v2Desc") },
    { title: t("v3Title"), desc: t("v3Desc") }, { title: t("v4Title"), desc: t("v4Desc") },
    { title: t("v5Title"), desc: t("v5Desc") }, { title: t("v6Title"), desc: t("v6Desc") },
  ];
  return (
    <section className="section-spacing bg-brand-beige">
      <div className="section-padding max-w-[1400px] mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.7 }} className="text-center mb-16 md:mb-20">
          <span className="text-brand-green text-sm font-semibold tracking-widest uppercase">Values</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-brand-dark mt-4 mb-6 leading-[1.15]">{t("valuesTitle")}</h2>
          <p className="text-lg text-brand-gray max-w-2xl mx-auto leading-relaxed">{t("valuesDesc")}</p>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {values.map((v, i) => { const Icon = ICONS[i]; return (
            <motion.div key={v.title} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.5, delay: i * 0.08 }} className="bg-white rounded-3xl p-6 md:p-8 text-center hover:shadow-lg transition-all duration-500 hover:-translate-y-1 group">
              <div className="w-14 h-14 rounded-2xl bg-brand-green/8 flex items-center justify-center mx-auto mb-5 group-hover:bg-brand-green/15 transition-colors"><Icon className="w-7 h-7 text-brand-green" /></div>
              <h3 className="text-lg font-bold text-brand-dark mb-3">{v.title}</h3>
              <p className="text-sm text-brand-gray leading-relaxed">{v.desc}</p>
            </motion.div>
          );})}
        </div>
      </div>
    </section>
  );
}
