"use client";

import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import { useTranslations } from "next-intl";

export default function WhereToBuyHeroSection() {
  const t = useTranslations("buy");
  return (
    <section className="relative min-h-[50vh] flex items-center bg-gradient-to-b from-white via-white to-brand-beige overflow-hidden">
      <div className="section-padding max-w-[1400px] mx-auto w-full pt-24 md:pt-32 pb-12 md:pb-16">
        <div className="max-w-3xl mx-auto text-center">
          <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="inline-flex items-center gap-2 text-brand-green text-sm font-semibold tracking-widest uppercase mb-6">
            <ShoppingBag className="w-4 h-4" />Where to Buy
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.7 }} className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold leading-[1.05] tracking-tight text-brand-dark mb-8">
            {t("heroTitle").split(" ").slice(0, 2).join(" ")}<br /><span className="text-brand-green">{t("heroTitle").split(" ").slice(2).join(" ")}</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.7 }} className="text-lg md:text-xl text-brand-gray max-w-xl mx-auto leading-relaxed">{t("heroDesc")}</motion.p>
        </div>
      </div>
    </section>
  );
}
