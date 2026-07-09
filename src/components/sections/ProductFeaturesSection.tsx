"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { useTranslations } from "next-intl";

export default function ProductFeaturesSection() {
  const t = useTranslations("features");

  return (
    <section className="section-spacing bg-brand-beige">
      <div className="section-padding max-w-[1400px] mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.8 }} className="relative">
            <div className="aspect-[4/3] bg-white rounded-3xl shadow-xl flex items-center justify-center overflow-hidden">
              <div className="text-center p-12">
                <div className="w-24 h-32 bg-brand-green/8 rounded-2xl mx-auto mb-4" />
                <p className="text-sm text-brand-gray/50">{t("sectionTitle")}</p>
              </div>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.8 }}>
            <span className="text-brand-green text-sm font-semibold tracking-widest uppercase">{t("sectionTitle")}</span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-brand-dark mt-4 mb-8 leading-[1.15]">{t("title")}</h2>
            <p className="text-lg text-brand-gray leading-relaxed mb-10">{t("description")}</p>
            <ul className="space-y-4">
              {[t("f1"), t("f2"), t("f3"), t("f4"), t("f5"), t("f6")].map((feat, i) => (
                <motion.li key={i} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08, duration: 0.5 }} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-brand-green/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 text-brand-green" />
                  </div>
                  <span className="text-base md:text-lg font-medium text-brand-dark/80">{feat}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
