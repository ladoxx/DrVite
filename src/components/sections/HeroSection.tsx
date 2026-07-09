"use client";

import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import { useTranslations } from "next-intl";

export default function HeroSection() {
  const t = useTranslations("hero");
  const tc = useTranslations("cta");

  return (
    <section className="relative min-h-screen flex items-center bg-gradient-to-b from-white via-white to-brand-beige overflow-hidden">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-green/5 rounded-full blur-3xl pointer-events-none" />
      <div className="section-padding max-w-[1400px] mx-auto w-full pt-24 md:pt-32 pb-16 md:pb-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center lg:text-left"
          >
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-block text-brand-green text-sm md:text-base font-semibold tracking-widest uppercase mb-6"
            >
              {t("badge")}
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold leading-[1.05] tracking-tight text-brand-dark mb-8"
            >
              {t("title1")}<br />
              <span className="text-brand-green">{t("title2")}</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="text-lg md:text-xl text-brand-gray max-w-lg mx-auto lg:mx-0 leading-relaxed mb-10"
            >
              {t("description")}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start"
            >
              <a href="#" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl text-base font-semibold bg-brand-green text-white hover:bg-brand-dark-green shadow-lg shadow-brand-green/25 hover:shadow-xl transition-all duration-500 hover:-translate-y-0.5"
              >
                <ShoppingBag className="w-5 h-5" />{tc("buyOnCoupang")}
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl text-base font-semibold bg-brand-beige text-brand-dark-green hover:bg-brand-beige/80 transition-all duration-500 hover:-translate-y-0.5"
              >
                <ShoppingBag className="w-5 h-5" />{tc("buyOnNaver")}
              </a>
            </motion.div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 1, ease: "easeOut" }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative w-[280px] h-[380px] sm:w-[360px] sm:h-[480px] md:w-[420px] md:h-[540px] bg-gradient-to-br from-brand-beige via-white to-brand-green/10 rounded-3xl shadow-2xl shadow-brand-dark/5 flex items-center justify-center overflow-hidden">
              <div className="text-center p-8">
                <div className="w-32 h-40 sm:w-40 sm:h-52 md:w-48 md:h-60 bg-brand-green/10 rounded-2xl mx-auto mb-6 flex items-center justify-center">
                  <ShoppingBag className="w-16 h-16 text-brand-green/30" />
                </div>
                <p className="text-sm text-brand-gray font-medium">{t("badge")}</p>
              </div>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.6 }}
              className="absolute bottom-4 right-0 sm:bottom-8 sm:-right-4 bg-white rounded-2xl shadow-xl px-5 py-3 flex items-center gap-3"
            >
              <div className="w-3 h-3 rounded-full bg-brand-green animate-pulse" />
              <span className="text-sm font-semibold text-brand-dark-green">{t("veganBadge")}</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
