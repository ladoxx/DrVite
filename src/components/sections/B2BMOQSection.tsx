"use client";

import { motion } from "framer-motion";
import { Package, BadgeCheck, Truck, TrendingUp } from "lucide-react";
import { useTranslations } from "next-intl";

const BENEFIT_ICONS = [Package, BadgeCheck, Truck, TrendingUp];

export default function B2BMOQSection() {
  const t = useTranslations("oem");
  const benefits = [
    { title: t("moqBenefit1Title"), desc: t("moqBenefit1Desc") },
    { title: t("moqBenefit2Title"), desc: t("moqBenefit2Desc") },
    { title: t("moqBenefit3Title"), desc: t("moqBenefit3Desc") },
    { title: t("moqBenefit4Title"), desc: t("moqBenefit4Desc") },
  ];

  return (
    <section className="section-spacing bg-brand-beige">
      <div className="section-padding max-w-[1400px] mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.7 }} className="text-center mb-16 md:mb-20">
          <span className="text-brand-orange text-sm font-semibold tracking-widest uppercase">MOQ</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-brand-dark mt-4 mb-6 leading-[1.15]">{t("moqTitle")}</h2>
          <p className="text-lg md:text-xl text-brand-gray max-w-2xl mx-auto leading-relaxed">{t("moqDesc")}</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.7 }} className="max-w-xl mx-auto mb-16 text-center">
          <div className="bg-white rounded-3xl p-10 md:p-14 shadow-xl shadow-brand-dark/[0.03]">
            <div className="text-sm text-brand-gray mb-2">MOQ</div>
            <div className="text-7xl md:text-8xl lg:text-9xl font-extrabold text-brand-dark-green leading-none mb-4">{t("moqValue")}</div>
            <div className="text-lg md:text-xl text-brand-gray font-medium">{t("moqSub")}</div>
          </div>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {benefits.map((item, i) => {
            const Icon = BENEFIT_ICONS[i];
            return (
              <motion.div key={item.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.4, delay: i * 0.1 }} className="bg-white rounded-2xl p-6 text-center hover:shadow-lg transition-all duration-500 hover:-translate-y-1">
                <Icon className="w-8 h-8 text-brand-orange mx-auto mb-4" />
                <h3 className="text-base font-bold text-brand-dark mb-2">{item.title}</h3>
                <p className="text-sm text-brand-gray">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
