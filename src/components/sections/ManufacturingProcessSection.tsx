"use client";

import { motion } from "framer-motion";
import { ClipboardCheck, Factory, Microscope, Package } from "lucide-react";
import { useTranslations } from "next-intl";

const ICONS = [ClipboardCheck, Factory, Microscope, Package];

export default function ManufacturingProcessSection() {
  const t = useTranslations("manufacturing");

  const steps = [
    { step: "01", title: t("step1Title"), desc: t("step1Desc") },
    { step: "02", title: t("step2Title"), desc: t("step2Desc") },
    { step: "03", title: t("step3Title"), desc: t("step3Desc") },
    { step: "04", title: t("step4Title"), desc: t("step4Desc") },
  ];

  return (
    <section className="section-spacing bg-white">
      <div className="section-padding max-w-[1400px] mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.7 }} className="text-center mb-16 md:mb-24">
          <span className="text-brand-green text-sm font-semibold tracking-widest uppercase">{t("sectionTitle")}</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-brand-dark mt-4 mb-6 leading-[1.15]">{t("title")}</h2>
          <p className="text-lg md:text-xl text-brand-gray max-w-2xl mx-auto leading-relaxed">{t("description")}</p>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((s, i) => {
            const Icon = ICONS[i];
            return (
              <motion.div key={s.step} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.6, delay: i * 0.15 }} className="relative">
                <div className="text-7xl md:text-8xl font-extrabold text-brand-green/8 mb-4 leading-none">{s.step}</div>
                <Icon className="w-8 h-8 text-brand-green mb-4" />
                <h3 className="text-xl font-bold text-brand-dark mb-3">{s.title}</h3>
                <p className="text-brand-gray leading-relaxed text-sm md:text-base">{s.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
