"use client";

import { motion } from "framer-motion";
import { Leaf, Heart, Shield, Sparkles } from "lucide-react";
import { useTranslations } from "next-intl";

const ICONS = [Leaf, Heart, Shield, Sparkles];

function FeatureCard({ icon: Icon, title, description, index }: {
  icon: React.ElementType; title: string; description: string; index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative bg-white rounded-3xl p-8 md:p-10 shadow-lg shadow-brand-dark/[0.02] hover:shadow-xl hover:shadow-brand-dark/[0.04] transition-all duration-500 hover:-translate-y-1"
    >
      <div className="w-14 h-14 rounded-2xl bg-brand-green/10 flex items-center justify-center mb-6 group-hover:bg-brand-green/20 transition-colors duration-500">
        <Icon className="w-7 h-7 text-brand-green" />
      </div>
      <h3 className="text-xl font-bold text-brand-dark mb-3">{title}</h3>
      <p className="text-brand-gray leading-relaxed">{description}</p>
    </motion.div>
  );
}

export default function AboutProductSection() {
  const t = useTranslations("about");

  const features = [
    { title: t("feature1Title"), desc: t("feature1Desc") },
    { title: t("feature2Title"), desc: t("feature2Desc") },
    { title: t("feature3Title"), desc: t("feature3Desc") },
    { title: t("feature4Title"), desc: t("feature4Desc") },
  ];

  return (
    <section className="section-spacing bg-white">
      <div className="section-padding max-w-[1400px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16 md:mb-24"
        >
          <span className="text-brand-green text-sm font-semibold tracking-widest uppercase">{t("sectionTitle")}</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-brand-dark mt-4 mb-6 leading-[1.15]">{t("title")}</h2>
          <p className="text-lg md:text-xl text-brand-gray max-w-2xl mx-auto leading-relaxed">{t("description")}</p>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {features.map((f, i) => (
            <FeatureCard key={f.title} icon={ICONS[i]} title={f.title} description={f.desc} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
