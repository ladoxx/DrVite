"use client";

import { motion } from "framer-motion";
import { Globe, Droplets, Wind, Users } from "lucide-react";
import { useTranslations } from "next-intl";

const BENEFIT_ICONS = [Globe, Droplets, Wind, Users];

export default function WhyVeganSection() {
  const t = useTranslations("whyVegan");

  const stats = [
    { value: t("stat1Value"), label: t("stat1Label"), sub: t("stat1Sub") },
    { value: t("stat2Value"), label: t("stat2Label"), sub: t("stat2Sub") },
    { value: t("stat3Value"), label: t("stat3Label"), sub: t("stat3Sub") },
    { value: t("stat4Value"), label: t("stat4Label"), sub: t("stat4Sub") },
  ];

  const benefits = [
    { title: t("benefit1Title"), desc: t("benefit1Desc") },
    { title: t("benefit2Title"), desc: t("benefit2Desc") },
    { title: t("benefit3Title"), desc: t("benefit3Desc") },
    { title: t("benefit4Title"), desc: t("benefit4Desc") },
  ];

  return (
    <section className="section-spacing bg-brand-beige">
      <div className="section-padding max-w-[1400px] mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mb-24 md:mb-32">
          {stats.map((stat, i) => (
            <motion.div key={stat.label} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.5, delay: i * 0.1 }} className="text-center">
              <div className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-brand-green mb-2">{stat.value}</div>
              <div className="text-sm md:text-base font-semibold text-brand-dark mb-1">{stat.label}</div>
              <div className="text-xs md:text-sm text-brand-gray">{stat.sub}</div>
            </motion.div>
          ))}
        </div>
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.7 }} className="text-center mb-16">
          <span className="text-brand-green text-sm font-semibold tracking-widest uppercase">{t("sectionTitle")}</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-brand-dark mt-4 mb-6 leading-[1.15]">{t("title")}</h2>
          <p className="text-lg md:text-xl text-brand-gray max-w-2xl mx-auto leading-relaxed">{t("description")}</p>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {benefits.map((b, i) => {
            const Icon = BENEFIT_ICONS[i];
            return (
              <motion.div key={b.title} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.5, delay: i * 0.1 }} className="bg-white rounded-3xl p-8 text-center hover:shadow-lg transition-all duration-500 hover:-translate-y-1">
                <Icon className="w-8 h-8 text-brand-green mx-auto mb-4" />
                <h3 className="text-lg font-bold text-brand-dark mb-3">{b.title}</h3>
                <p className="text-sm text-brand-gray leading-relaxed">{b.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
