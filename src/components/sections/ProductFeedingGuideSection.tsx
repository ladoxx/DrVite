"use client";

import { motion } from "framer-motion";

const GUIDE = [
  { weight: "1 - 5kg", daily: "20 - 45g", icon: "🐶" },
  { weight: "5 - 10kg", daily: "45 - 80g", icon: "🐕" },
  { weight: "10 - 20kg", daily: "80 - 130g", icon: "🦮" },
  { weight: "20 - 30kg", daily: "130 - 180g", icon: "🐕‍🦺" },
  { weight: "30kg 이상", daily: "180g +", icon: "🐾" },
];

const TIPS = [
  "처음 급여 시 7일간 기존 사료와 섞어서 급여량을 서서히 늘려주세요.",
  "반려견의 활동량, 나이, 건강 상태에 따라 급여량을 조절하세요.",
  "항상 신선한 물을 함께 제공해 주세요.",
  "개봉 후에는 밀봉하여 서늘하고 건조한 곳에 보관하고 6주 이내에 급여하세요.",
];

export default function ProductFeedingGuideSection() {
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
            Feeding Guide
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-brand-dark mt-4 mb-6 leading-[1.15]">
            급여 가이드
          </h2>
          <p className="text-lg md:text-xl text-brand-gray max-w-2xl mx-auto leading-relaxed">
            반려견의 체중에 맞춰 하루 1-2회 급여해 주세요.
            아래 권장량은 일반적인 기준이며 개체별로 조절이 필요할 수 있습니다.
          </p>
        </motion.div>

        {/* Weight-based table */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6 mb-16">
          {GUIDE.map((row, i) => (
            <motion.div
              key={row.weight}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="bg-white rounded-2xl p-6 text-center hover:shadow-lg transition-all duration-500 hover:-translate-y-1"
            >
              <div className="text-3xl mb-3">{row.icon}</div>
              <div className="text-sm text-brand-gray mb-1">체중</div>
              <div className="text-base font-bold text-brand-dark mb-3">{row.weight}</div>
              <div className="text-sm text-brand-gray mb-1">1일 권장량</div>
              <div className="text-xl font-extrabold text-brand-green">{row.daily}</div>
            </motion.div>
          ))}
        </div>

        {/* Tips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-3xl p-8 md:p-10"
        >
          <h3 className="text-xl font-bold text-brand-dark mb-6">💡 급여 팁</h3>
          <ul className="space-y-3">
            {TIPS.map((tip, i) => (
              <li key={i} className="flex items-start gap-3 text-brand-gray">
                <span className="w-6 h-6 rounded-full bg-brand-green/10 text-brand-green flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-bold">
                  {i + 1}
                </span>
                <span className="text-sm md:text-base leading-relaxed">{tip}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
