"use client";

import { motion } from "framer-motion";
import { Link } from "@/i18n/navigation";
import { ArrowRight, Wheat, Cherry, Carrot, Bean } from "lucide-react";
import { useTranslations } from "next-intl";

const ICONS = [Wheat, Bean, Cherry, Carrot];

export default function IngredientsPreviewSection() {
  const t = useTranslations("ingredients");

  const items = [
    { name: t("i1Name"), desc: t("i1Desc") },
    { name: t("i2Name"), desc: t("i2Desc") },
    { name: t("i3Name"), desc: t("i3Desc") },
    { name: t("i4Name"), desc: t("i4Desc") },
  ];

  return (
    <section className="section-spacing bg-white">
      <div className="section-padding max-w-[1400px] mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.7 }} className="text-center mb-16 md:mb-24">
          <span className="text-brand-green text-sm font-semibold tracking-widest uppercase">{t("sectionTitle")}</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-brand-dark mt-4 mb-6 leading-[1.15]">{t("title")}</h2>
          <p className="text-lg md:text-xl text-brand-gray max-w-2xl mx-auto leading-relaxed">{t("description")}</p>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-16">
          {items.map((item, i) => {
            const Icon = ICONS[i];
            return (
              <motion.div key={item.name} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.5, delay: i * 0.1 }} className="group text-center p-8 rounded-3xl hover:bg-brand-beige/50 transition-colors duration-500">
                <div className="w-20 h-20 rounded-2xl bg-brand-green/8 flex items-center justify-center mx-auto mb-5 group-hover:bg-brand-green/15 transition-colors duration-500">
                  <Icon className="w-9 h-9 text-brand-green" />
                </div>
                <h3 className="text-lg font-bold text-brand-dark mb-2">{item.name}</h3>
                <p className="text-sm text-brand-gray leading-relaxed">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.5 }} className="text-center">
          <Link href="/ingredients" className="inline-flex items-center gap-2 text-brand-green hover:text-brand-dark-green font-semibold transition-colors duration-300 group">
            {t("viewAll")} <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
