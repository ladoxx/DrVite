"use client";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { useTranslations } from "next-intl";

export default function ProductMarketplaceSection() {
  const t = useTranslations("buy");
  const marketplaces = [
    { name:t("coupang"), desc:t("coupangDesc"), primary:true, emoji:"🚀" },
    { name:t("naver"), desc:t("naverDesc"), primary:false, emoji:"💚" },
    { name:t("elevenst"), desc:t("elevenstDesc"), primary:false, emoji:"🏪" },
    { name:t("kurly"), desc:t("kurlyDesc"), primary:false, emoji:"🌙" },
  ];
  return (
    <section className="section-spacing bg-brand-beige">
      <div className="section-padding max-w-[1000px] mx-auto">
        <motion.div initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:"-80px"}} transition={{duration:.7}} className="text-center mb-16">
          <span className="text-brand-green text-sm font-semibold tracking-widest uppercase">Buy Now</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-brand-dark mt-4 mb-6 leading-[1.15]">{t("buyNow")}</h2>
          <p className="text-lg md:text-xl text-brand-gray max-w-xl mx-auto leading-relaxed">{t("heroDesc")}</p>
        </motion.div>
        <div className="grid sm:grid-cols-2 gap-4 md:gap-6">
          {marketplaces.map((mp,i)=>(
            <motion.a key={mp.name} href="#" target="_blank" rel="noopener noreferrer" initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:"-60px"}} transition={{duration:.4,delay:i*.1}} className={`group flex items-center gap-4 p-5 md:p-6 rounded-2xl transition-all duration-500 hover:-translate-y-1 ${mp.primary?"bg-brand-green text-white shadow-lg shadow-brand-green/25":"bg-white text-brand-dark hover:shadow-lg"}`}>
              <span className="text-2xl">{mp.emoji}</span>
              <div className="flex-1"><div className={`text-base font-bold ${mp.primary?"text-white":"text-brand-dark"}`}>{mp.name}</div><div className={`text-sm ${mp.primary?"text-white/70":"text-brand-gray"}`}>{mp.desc}</div></div>
              <ExternalLink className={`w-4 h-4 ${mp.primary?"text-white/50":"text-brand-gray/30"} group-hover:translate-x-0.5 transition-transform`} />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
