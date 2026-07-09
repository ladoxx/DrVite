"use client";

import { motion } from "framer-motion";
import { ExternalLink, Rocket, Sparkles, Store, Moon, Plus } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

const ICONS = [Rocket, Sparkles, Store, Moon];

export default function WhereToBuyMarketplaceSection() {
  const t = useTranslations("buy");

  const marketplaces = [
    { id: "coupang", name: t("coupang"), desc: t("coupangDesc"), tag: "Fastest", primary: true },
    { id: "naver", name: t("naver"), desc: t("naverDesc"), tag: "Points", primary: false },
    { id: "11st", name: t("elevenst"), desc: t("elevenstDesc"), tag: "T Discount", primary: false },
    { id: "kurly", name: t("kurly"), desc: t("kurlyDesc"), tag: "Dawn", primary: false },
  ];

  return (
    <section className="section-spacing bg-brand-beige">
      <div className="section-padding max-w-[1100px] mx-auto">
        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {marketplaces.map((mp, i) => {
            const Icon = ICONS[i];
            return (
              <motion.a key={mp.id} href="#" target="_blank" rel="noopener noreferrer" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`group relative rounded-3xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl ${mp.primary ? "md:col-span-2 bg-gradient-to-r from-brand-dark-green to-brand-green text-white" : "bg-white"}`}>
                <div className={`p-8 md:p-10 ${mp.primary ? "md:flex items-center gap-10" : ""}`}>
                  <div className={`w-16 h-16 md:w-20 md:h-20 rounded-2xl flex items-center justify-center flex-shrink-0 mb-6 md:mb-0 ${mp.primary ? "bg-white/15 text-white" : "bg-gradient-to-br from-brand-green to-brand-dark-green text-white"} shadow-lg`}>
                    <Icon className="w-8 h-8 md:w-10 md:h-10" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <h3 className={`text-xl md:text-2xl font-extrabold ${mp.primary ? "text-white" : "text-brand-dark"}`}>{mp.name}</h3>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${mp.primary ? "bg-brand-orange/30 text-white" : "bg-brand-orange/10 text-brand-orange"}`}>{mp.tag}</span>
                    </div>
                    <p className={`text-sm leading-relaxed ${mp.primary ? "text-white/70 md:max-w-lg" : "text-brand-gray"}`}>{mp.desc}</p>
                  </div>
                  <div className={`mt-6 md:mt-0 flex items-center gap-2 text-sm font-semibold ${mp.primary ? "text-brand-orange group-hover:text-white" : "text-brand-green group-hover:text-brand-dark-green"} transition-colors`}>
                    {t("buyNow")} <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              </motion.a>
            );
          })}
        </div>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.4 }} className="mt-12 text-center">
          <div className="inline-flex items-center gap-3 bg-white rounded-2xl px-6 py-4 border-2 border-dashed border-brand-beige">
            <Plus className="w-5 h-5 text-brand-gray/30" />
            <span className="text-sm text-brand-gray/50 font-medium">{t("moreComing")}</span>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.5 }} className="mt-8 text-center">
          <p className="text-sm text-brand-gray mb-2">{t("b2bLink")}</p>
          <Link href="/b2b" className="text-brand-orange hover:text-brand-orange/80 font-semibold text-sm underline underline-offset-2">{t("b2bLinkText")}</Link>
        </motion.div>
      </div>
    </section>
  );
}
