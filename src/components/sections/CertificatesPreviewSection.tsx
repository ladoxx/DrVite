"use client";

import { motion } from "framer-motion";
import { Award, ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

const CERTS = [
  { name: "HACCP 인증", issuer: "한국식품안전관리인증원" },
  { name: "ISO 22000", issuer: "국제표준화기구" },
  { name: "Vegan Certified", issuer: "비건 소사이어티" },
  { name: "Non-GMO", issuer: "Non-GMO Project" },
];

export default function CertificatesPreviewSection() {
  const t = useTranslations("certificates");

  return (
    <section className="section-spacing bg-brand-beige">
      <div className="section-padding max-w-[1400px] mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.7 }} className="text-center mb-16 md:mb-24">
          <span className="text-brand-green text-sm font-semibold tracking-widest uppercase">{t("sectionTitle")}</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-brand-dark mt-4 mb-6 leading-[1.15]">{t("title")}</h2>
          <p className="text-lg md:text-xl text-brand-gray max-w-2xl mx-auto leading-relaxed">{t("description")}</p>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-16">
          {CERTS.map((cert, i) => (
            <motion.div key={cert.name} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.5, delay: i * 0.1 }} className="bg-white rounded-3xl p-8 text-center hover:shadow-lg transition-all duration-500 hover:-translate-y-1 group">
              <div className="w-16 h-16 rounded-2xl bg-brand-green/8 flex items-center justify-center mx-auto mb-5 group-hover:bg-brand-green/15 transition-colors duration-500">
                <Award className="w-8 h-8 text-brand-green" />
              </div>
              <h3 className="text-lg font-bold text-brand-dark mb-1">{cert.name}</h3>
              <p className="text-sm text-brand-gray">{cert.issuer}</p>
            </motion.div>
          ))}
        </div>
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.5 }} className="text-center">
          <Link href="/certificates" className="inline-flex items-center gap-2 text-brand-green hover:text-brand-dark-green font-semibold transition-colors duration-300 group">
            {t("viewAll")} <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
