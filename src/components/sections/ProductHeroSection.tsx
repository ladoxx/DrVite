"use client";

import { motion } from "framer-motion";
import { ShoppingBag, Award, Shield, Leaf } from "lucide-react";
import { useTranslations } from "next-intl";

export default function ProductHeroSection() {
  const t = useTranslations("product");
  const tc = useTranslations("cta");
  return (
    <section className="relative min-h-[90vh] flex items-center bg-gradient-to-b from-white via-white to-brand-beige overflow-hidden">
      <div className="absolute top-1/3 right-0 w-[600px] h-[600px] bg-brand-green/4 rounded-full blur-3xl pointer-events-none" />
      <div className="section-padding max-w-[1400px] mx-auto w-full pt-24 md:pt-32 pb-16 md:pb-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div initial={{ opacity:0,scale:0.95 }} animate={{ opacity:1,scale:1 }} transition={{ duration:.8,ease:"easeOut" }} className="relative flex justify-center">
            <div className="relative w-[300px] h-[400px] sm:w-[380px] sm:h-[500px] bg-gradient-to-br from-brand-beige via-white to-brand-green/5 rounded-3xl shadow-2xl shadow-brand-dark/5 flex items-center justify-center overflow-hidden">
              <div className="text-center p-8"><div className="w-36 h-48 sm:w-44 sm:h-56 bg-brand-green/8 rounded-2xl mx-auto mb-6 flex items-center justify-center"><ShoppingBag className="w-16 h-16 text-brand-green/25" /></div><p className="text-sm text-brand-gray font-medium">{t("heroBadge")}</p></div>
            </div>
            <motion.div initial={{ opacity:0,x:20 }} animate={{ opacity:1,x:0 }} transition={{ delay:.6 }} className="absolute bottom-6 right-2 sm:bottom-10 sm:right-0 flex flex-col gap-2">
              {[{icon:Award,label:"HACCP",color:"bg-brand-green/10 text-brand-green"},{icon:Shield,label:"ISO 22000",color:"bg-brand-orange/10 text-brand-orange"},{icon:Leaf,label:"Vegan",color:"bg-brand-dark-green/10 text-brand-dark-green"}].map(b=>(
                <div key={b.label} className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold backdrop-blur-sm ${b.color}`}><b.icon className="w-3.5 h-3.5" />{b.label}</div>
              ))}
            </motion.div>
          </motion.div>
          <motion.div initial={{ opacity:0,y:40 }} animate={{ opacity:1,y:0 }} transition={{ duration:.8,delay:.2 }} className="text-center lg:text-left">
            <span className="inline-block text-brand-green text-sm font-semibold tracking-widest uppercase mb-6">{t("heroBadge")}</span>
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold leading-[1.05] tracking-tight text-brand-dark mb-6">{t("heroTitle")}</h1>
            <p className="text-lg md:text-xl text-brand-gray max-w-lg mx-auto lg:mx-0 leading-relaxed mb-4">2kg / 5kg / 10kg</p>
            <div className="flex flex-wrap gap-2 justify-center lg:justify-start mb-8">
              {t("tags").split(",").map((tag:string)=>(<span key={tag} className="px-4 py-1.5 bg-brand-beige text-brand-dark-green text-sm font-medium rounded-full">{tag.trim()}</span>))}
            </div>
            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <a href="#" target="_blank" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl text-base font-semibold bg-brand-green text-white hover:bg-brand-dark-green shadow-lg shadow-brand-green/25 hover:shadow-xl transition-all duration-500 hover:-translate-y-0.5"><ShoppingBag className="w-5 h-5" />{tc("buyOnCoupang")}</a>
              <a href="#" target="_blank" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl text-base font-semibold bg-brand-beige text-brand-dark-green hover:bg-brand-beige/80 transition-all duration-500 hover:-translate-y-0.5"><ShoppingBag className="w-5 h-5" />{tc("buyOnNaver")}</a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
