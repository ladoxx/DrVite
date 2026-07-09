"use client";

import { motion } from "framer-motion";
import { Thermometer, Sun, Clock, Package, AlertCircle } from "lucide-react";

const STORAGE_RULES = [
  {
    icon: Thermometer,
    title: "서늘한 곳에 보관",
    desc: "직사광선을 피하고 15-25°C의 서늘하고 건조한 곳에 보관하세요. 냉장 보관은 필요하지 않습니다.",
  },
  {
    icon: Package,
    title: "밀봉 보관",
    desc: "개봉 후에는 지퍼백을 밀봉하거나 밀폐 용기에 옮겨 담아 보관하세요. 공기 접촉을 최소화하면 신선도가 오래 유지됩니다.",
  },
  {
    icon: Clock,
    title: "6주 이내 급여",
    desc: "개봉 후 6주 이내에 급여하는 것을 권장합니다. 소분 포장되어 있어 소형견 가정에서도 신선하게 사용할 수 있습니다.",
  },
  {
    icon: AlertCircle,
    title: "유통기한 확인",
    desc: "포장 하단에 제조일자와 유통기한이 표시되어 있습니다. 유통기한이 지난 제품은 급여하지 마세요.",
  },
];

export default function ProductStorageSection() {
  return (
    <section className="section-spacing bg-brand-beige">
      <div className="section-padding max-w-[1400px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16 md:mb-20"
        >
          <span className="text-brand-green text-sm font-semibold tracking-widest uppercase">
            Storage
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-brand-dark mt-4 mb-6 leading-[1.15]">
            올바른 보관법
          </h2>
          <p className="text-lg md:text-xl text-brand-gray max-w-2xl mx-auto leading-relaxed">
            신선한 제품을 오래 유지하는 간단한 보관 수칙을 알려드립니다.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {STORAGE_RULES.map((rule, i) => {
            const Icon = rule.icon;
            return (
              <motion.div
                key={rule.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white rounded-3xl p-6 md:p-8 text-center hover:shadow-lg transition-all duration-500 hover:-translate-y-1 group"
              >
                <div className="w-14 h-14 rounded-2xl bg-brand-green/8 flex items-center justify-center mx-auto mb-5 group-hover:bg-brand-green/15 transition-colors duration-500">
                  <Icon className="w-7 h-7 text-brand-green" />
                </div>
                <h3 className="text-lg font-bold text-brand-dark mb-3">{rule.title}</h3>
                <p className="text-sm text-brand-gray leading-relaxed">{rule.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
