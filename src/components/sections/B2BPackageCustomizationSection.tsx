"use client";

import { motion } from "framer-motion";
import { Palette, Type, Globe, PenTool, CheckCircle2, BadgeCheck } from "lucide-react";
import { useTranslations } from "next-intl";

const CUSTOM_ICONS = [PenTool, Type, Globe, Palette];

export default function B2BPackageCustomizationSection() {
  const t = useTranslations("oem");

  const items = [
    { title: t("logo"), desc: t("logoDesc"), features: ["풀컬러 로고 인쇄", "엠보싱 / 금박 옵션", "패키지 전면·후면·측면 선택 가능" ], color: "from-violet-500 to-purple-600" },
    { title: t("brandName"), desc: t("brandNameDesc"), features: ["브랜드명 폰트·크기·색상 커스텀", "카피 문구 자유 삽입", "로고 + 브랜드명 조화 배치"], color: "from-blue-500 to-indigo-600" },
    { title: t("language"), desc: t("languageDesc"), features: ["다국어 라벨 동시 인쇄", "수출국 규격 자동 반영", "원산지·영양성분 번역 제공"], color: "from-emerald-500 to-teal-600" },
    { title: t("design"), desc: t("designDesc"), features: ["전용 디자이너 배정", "3종 시안 제공 (수정 무제한)", "인쇄소 데이터 시안까지 전달"], color: "from-rose-500 to-pink-600" },
  ];

  return (
    <section className="section-spacing bg-brand-beige">
      <div className="section-padding max-w-[1400px] mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.7 }} className="text-center mb-16 md:mb-20">
          <span className="text-brand-orange text-sm font-semibold tracking-widest uppercase">Customization</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-brand-dark mt-4 mb-6 leading-[1.15]">{t("customTitle")}</h2>
          <p className="text-lg md:text-xl text-brand-gray max-w-2xl mx-auto leading-relaxed">{t("customDesc")}</p>
        </motion.div>
        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {items.map((item, i) => {
            const Icon = CUSTOM_ICONS[i];
            return (
              <motion.div key={item.title} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.5, delay: i * 0.1 }} className="bg-white rounded-3xl p-6 md:p-8 hover:shadow-xl transition-all duration-500 group">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-5 shadow-lg`}><Icon className="w-7 h-7 text-white" /></div>
                <h3 className="text-xl font-bold text-brand-dark mb-3">{item.title}</h3>
                <p className="text-sm text-brand-gray leading-relaxed mb-5">{item.desc}</p>
                <ul className="space-y-2">
                  {item.features.map((feat, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm text-brand-dark/70"><CheckCircle2 className="w-4 h-4 text-brand-green flex-shrink-0" />{feat}</li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.6, delay: 0.3 }} className="mt-12 md:mt-16 grid md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-brand-dark-green to-brand-green rounded-3xl p-8 md:p-10 text-white text-center">
            <BadgeCheck className="w-10 h-10 text-brand-orange mx-auto mb-4" />
            <h3 className="text-xl md:text-2xl font-extrabold mb-2">{t("freeDesignTitle")}</h3>
            <div className="text-4xl md:text-5xl font-extrabold text-brand-orange mb-3">{t("freeDesign")}</div>
            <p className="text-white/70 text-sm md:text-base">{t("freeDesignDesc")}</p>
          </div>
          <div className="bg-white rounded-3xl p-8 md:p-10 text-center border-2 border-dashed border-brand-gray/20">
            <PenTool className="w-10 h-10 text-brand-gray/30 mx-auto mb-4" />
            <h3 className="text-xl md:text-2xl font-extrabold text-brand-dark mb-2">{t("paidDesignTitle")}</h3>
            <div className="text-4xl md:text-5xl font-extrabold text-brand-gray/30 mb-3">{t("paidDesign")}</div>
            <p className="text-brand-gray/50 text-sm md:text-base">{t("paidDesignDesc")}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
