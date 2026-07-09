"use client";

import { motion } from "framer-motion";
import { Wheat, Bean, Cherry, Carrot, Nut, Sun } from "lucide-react";

const INGREDIENTS = [
  { icon: Bean, name: "완두콩 단백질", desc: "고품질 식물성 단백질 공급원, 근육 형성에 필수 아미노산 제공" },
  { icon: Wheat, name: "현미 & 귀리", desc: "소화가 용이한 복합 탄수화물, 지속적인 에너지 공급" },
  { icon: Nut, name: "아마씨", desc: "오메가-3 지방산 풍부, 피부 건강과 윤기나는 모질에 도움" },
  { icon: Cherry, name: "블루베리 & 크랜베리", desc: "강력한 항산화 성분, 면역 체계 강화 및 노화 방지" },
  { icon: Carrot, name: "고구마 & 당근", desc: "식이섬유와 베타카로틴 풍부, 소화 건강과 눈 건강 지원" },
  { icon: Sun, name: "해바라기씨 오일", desc: "비타민 E와 필수 지방산 공급, 건강한 피부 장벽 유지" },
];

const GUARANTEED = [
  { label: "조단백질", value: "28% 이상" },
  { label: "조지방", value: "14% 이상" },
  { label: "조섬유", value: "5% 이하" },
  { label: "수분", value: "10% 이하" },
  { label: "칼슘", value: "1.2% 이상" },
  { label: "인", value: "0.8% 이상" },
];

export default function ProductIngredientsSection() {
  return (
    <section className="section-spacing bg-brand-beige">
      <div className="section-padding max-w-[1400px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16 md:mb-24"
        >
          <span className="text-brand-green text-sm font-semibold tracking-widest uppercase">
            Ingredients
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-brand-dark mt-4 mb-6 leading-[1.15]">
            자연이 만든<br />
            건강한 원료
          </h2>
          <p className="text-lg md:text-xl text-brand-gray max-w-2xl mx-auto leading-relaxed">
            사람이 먹을 수 있는 등급의 식물성 원료만을 엄선했습니다.
            인공 감미료, 착색료, 보존제는 일절 사용하지 않습니다.
          </p>
        </motion.div>

        {/* Ingredient cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-16 md:mb-20">
          {INGREDIENTS.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="bg-white rounded-3xl p-6 md:p-8 hover:shadow-lg transition-all duration-500 hover:-translate-y-1 group"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-green/8 flex items-center justify-center mb-4 group-hover:bg-brand-green/15 transition-colors duration-500">
                  <Icon className="w-6 h-6 text-brand-green" />
                </div>
                <h3 className="text-lg font-bold text-brand-dark mb-2">{item.name}</h3>
                <p className="text-sm text-brand-gray leading-relaxed">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Guaranteed Analysis */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-3xl p-8 md:p-12"
        >
          <h3 className="text-2xl font-extrabold text-brand-dark mb-8 text-center">
            성분 분석 보증치
          </h3>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
            {GUARANTEED.map((item) => (
              <div key={item.label} className="text-center p-4 rounded-2xl bg-brand-beige/50">
                <div className="text-xl md:text-2xl font-extrabold text-brand-green mb-1">{item.value}</div>
                <div className="text-xs md:text-sm text-brand-gray">{item.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
