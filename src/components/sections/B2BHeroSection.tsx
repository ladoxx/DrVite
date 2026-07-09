"use client";

import { motion } from "framer-motion";
import { Factory, ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";

export default function B2BHeroSection() {
  const t = useTranslations("oem");

  return (
    <section className="relative min-h-[80vh] flex items-center bg-gradient-to-b from-white via-white to-brand-beige overflow-hidden">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-orange/4 rounded-full blur-3xl pointer-events-none translate-x-1/3 -translate-y-1/3" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand-green/3 rounded-full blur-3xl pointer-events-none -translate-x-1/4 translate-y-1/4" />
      <div className="section-padding max-w-[1400px] mx-auto w-full pt-24 md:pt-32 pb-16 md:pb-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-center lg:text-left">
            <span className="inline-flex items-center gap-2 bg-brand-orange/10 text-brand-orange text-sm font-semibold tracking-widest uppercase px-4 py-2 rounded-full mb-6">
              <Factory className="w-4 h-4" />{t("sectionTitle")}
            </span>
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold leading-[1.05] tracking-tight text-brand-dark mb-8">
              {t("heroTitle").split(" ").slice(0, 3).join(" ")}<br />
              <span className="text-brand-orange">{t("heroTitle").split(" ").slice(3).join(" ")}</span>
            </h1>
            <p className="text-lg md:text-xl text-brand-gray max-w-lg mx-auto lg:mx-0 leading-relaxed mb-10">{t("heroDescription")}</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <a href="#inquiry" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl text-base font-bold bg-brand-orange text-white hover:bg-brand-orange/90 shadow-lg shadow-brand-orange/25 hover:shadow-xl transition-all duration-500 hover:-translate-y-0.5 group">
                {t("ctaInquiry")} <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </a>
              <a href="#process" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl text-base font-semibold bg-brand-beige text-brand-dark-green hover:bg-brand-beige/80 transition-all duration-500 hover:-translate-y-0.5">
                {t("ctaProcess")}
              </a>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }} className="flex justify-center">
            <div className="relative w-[320px] h-[400px] sm:w-[380px] sm:h-[480px] bg-gradient-to-br from-brand-orange/5 via-white to-brand-green/5 rounded-3xl shadow-2xl shadow-brand-dark/5 flex items-center justify-center">
              <div className="text-center p-8">
                <Factory className="w-20 h-20 text-brand-orange/20 mx-auto mb-6" />
                <p className="text-lg font-bold text-brand-dark">Your Brand</p>
                <p className="text-sm text-brand-gray mt-1">+ Dr.Vite</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
