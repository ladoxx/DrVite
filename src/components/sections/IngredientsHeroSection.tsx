"use client";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";

export default function IngredientsHeroSection() {
  const t = useTranslations("ingredients");
  return (
    <section className="relative min-h-[70vh] flex items-center bg-gradient-to-b from-white via-white to-brand-beige overflow-hidden">
      <div className="section-padding max-w-[1400px] mx-auto w-full pt-24 md:pt-32 pb-16 md:pb-24">
        <div className="max-w-3xl mx-auto text-center">
          <motion.span initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{duration:.5}} className="inline-block text-brand-green text-sm font-semibold tracking-widest uppercase mb-6">{t("scienceSection")}</motion.span>
          <motion.h1 initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:.15,duration:.7}} className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold leading-[1.05] tracking-tight text-brand-dark mb-8">{t("scienceTitle")}</motion.h1>
          <motion.p initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:.3,duration:.7}} className="text-lg md:text-xl text-brand-gray max-w-xl mx-auto leading-relaxed">{t("scienceDesc")}</motion.p>
        </div>
      </div>
    </section>
  );
}
