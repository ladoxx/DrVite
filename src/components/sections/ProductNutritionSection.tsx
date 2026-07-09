"use client";

import { motion } from "framer-motion";

const NUTRITION_ROWS = [
  { nutrient: "칼로리 (Calories)", per100g: "365 kcal", perServing: "292 kcal" },
  { nutrient: "조단백질 (Crude Protein)", per100g: "28.0%", perServing: "22.4g" },
  { nutrient: "조지방 (Crude Fat)", per100g: "14.0%", perServing: "11.2g" },
  { nutrient: "조섬유 (Crude Fiber)", per100g: "4.5%", perServing: "3.6g" },
  { nutrient: "수분 (Moisture)", per100g: "9.0%", perServing: "7.2g" },
  { nutrient: "칼슘 (Calcium)", per100g: "1.2%", perServing: "0.96g" },
  { nutrient: "인 (Phosphorus)", per100g: "0.85%", perServing: "0.68g" },
  { nutrient: "오메가-3 (Omega-3)", per100g: "0.6%", perServing: "0.48g" },
  { nutrient: "오메가-6 (Omega-6)", per100g: "2.8%", perServing: "2.24g" },
  { nutrient: "비타민 E (Vitamin E)", per100g: "150 IU", perServing: "120 IU" },
];

export default function ProductNutritionSection() {
  return (
    <section className="section-spacing bg-white">
      <div className="section-padding max-w-[1000px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-brand-green text-sm font-semibold tracking-widest uppercase">
            Nutrition
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-brand-dark mt-4 mb-6 leading-[1.15]">
            영양 성분표
          </h2>
          <p className="text-lg text-brand-gray max-w-xl mx-auto leading-relaxed">
            1일 급여량 80g 기준 (체중 10kg 성견 기준)
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="bg-brand-beige/40 rounded-3xl overflow-hidden"
        >
          {/* Table header */}
          <div className="grid grid-cols-3 bg-brand-dark-green text-white">
            <div className="p-4 md:p-5 text-sm md:text-base font-bold">영양 성분</div>
            <div className="p-4 md:p-5 text-sm md:text-base font-bold text-center">100g 당</div>
            <div className="p-4 md:p-5 text-sm md:text-base font-bold text-center">1일 급여량 (80g)</div>
          </div>

          {/* Table body */}
          {NUTRITION_ROWS.map((row, i) => (
            <motion.div
              key={row.nutrient}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.03 }}
              className={`grid grid-cols-3 ${
                i % 2 === 0 ? "bg-white" : "bg-brand-beige/30"
              } hover:bg-brand-green/5 transition-colors`}
            >
              <div className="p-4 md:p-5 text-sm md:text-base font-medium text-brand-dark">
                {row.nutrient}
              </div>
              <div className="p-4 md:p-5 text-sm md:text-base text-brand-gray text-center font-medium">
                {row.per100g}
              </div>
              <div className="p-4 md:p-5 text-sm md:text-base text-brand-dark-green text-center font-bold">
                {row.perServing}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
