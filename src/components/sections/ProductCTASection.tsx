"use client";

import { motion } from "framer-motion";
import { ShoppingBag, ArrowRight, Sparkles } from "lucide-react";
import { useTranslations } from "next-intl";

export default function ProductCTASection() {
  const t = useTranslations("product");
  return (
    <section className="section-spacing bg-white overflow-hidden">
      <div className="section-padding max-w-[1400px] mx-auto">
        <motion.div initial={{ opacity:0,scale:.97 }} whileInView={{ opacity:1,scale:1 }} viewport={{ once:true,margin:"-80px" }} transition={{ duration:.8,ease:"easeOut" }} className="relative bg-gradient-to-br from-brand-dark-green via-brand-dark-green to-brand-green rounded-[2.5rem] p-10 md:p-16 lg:p-20 text-center overflow-hidden">
          <div className="absolute top-10 left-10 grid grid-cols-6 gap-3 opacity-10">{Array.from({length:36}).map((_,i)=>(<div key={i} className="w-2 h-2 rounded-full bg-white" />))}</div>
          <div className="relative z-10">
            <motion.div initial={{ opacity:0,y:20 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true }} transition={{ delay:.2,duration:.6 }} className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white/90 text-sm font-semibold px-5 py-2 rounded-full mb-8"><Sparkles className="w-4 h-4" />{t("ctaBadge")}</motion.div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-[1.08] mb-6">{t("ctaTitle")}</h2>
            <p className="text-white/60 text-lg md:text-xl max-w-xl mx-auto leading-relaxed mb-10">{t("ctaDesc")}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#" target="_blank" className="inline-flex items-center justify-center gap-2 bg-brand-orange text-white px-10 py-5 rounded-2xl text-lg font-bold hover:bg-brand-orange/90 shadow-xl shadow-brand-orange/30 hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 group"><ShoppingBag className="w-5 h-5" />{t("ctaCoupang")}<ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" /></a>
              <a href="#" target="_blank" className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm text-white border border-white/20 px-10 py-5 rounded-2xl text-lg font-bold hover:bg-white/20 transition-all duration-500 hover:-translate-y-1">{t("ctaNaver")}</a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
