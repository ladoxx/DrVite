"use client";

import { motion } from "framer-motion";
import { Search, Truck, FlaskConical, Factory, Package, Shield } from "lucide-react";

const STEPS = [
  {
    step: "01",
    icon: Search,
    title: "원산지 선정",
    desc: "전 세계 최적의 재배 환경을 가진 농장을 직접 방문하여 선정합니다. 토양, 기후, 재배 방식을 검증하고 Non-GMO 인증을 확인합니다.",
    time: "1-3개월",
  },
  {
    step: "02",
    icon: Truck,
    title: "수확 & 운송",
    desc: "수확 시즌에 맞춰 최상의 상태로 수확한 원료를 저온 컨테이너로 운송합니다. 모든 원료는 이력 추적이 가능한 블록체인 기반 시스템으로 관리됩니다.",
    time: "2-4주",
  },
  {
    step: "03",
    icon: FlaskConical,
    title: "품질 검사",
    desc: "입고된 모든 원료는 자체 실험실에서 27가지 잔류 농약, 중금속, 곰팡이 독소 검사를 통과해야 합니다. 기준 미달 원료는 전량 반품됩니다.",
    time: "3-5일",
  },
  {
    step: "04",
    icon: Factory,
    title: "가공 & 배합",
    desc: "저온 압출 공법으로 영양소 파괴를 최소화하며 각 원료를 배합합니다. 영양학자와 수의사가 설계한 레시피에 따라 정밀하게 계량됩니다.",
    time: "1일",
  },
  {
    step: "05",
    icon: Package,
    title: "포장 & 출하",
    desc: "질소 충전 포장으로 산패를 방지하고, 각 배치별 샘플을 2년간 보관하여 추후 품질 추적이 가능하도록 합니다.",
    time: "1일",
  },
];

export default function IngredientsTimelineSection() {
  return (
    <section className="section-spacing bg-white">
      <div className="section-padding max-w-[1000px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16 md:mb-24"
        >
          <span className="text-brand-green text-sm font-semibold tracking-widest uppercase">
            From Farm to Bowl
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-brand-dark mt-4 mb-6 leading-[1.15]">
            농장에서 식탁까지
          </h2>
          <p className="text-lg md:text-xl text-brand-gray max-w-2xl mx-auto leading-relaxed">
            최고의 원료가 반려견의 식탁에 오르기까지의 여정을 투명하게 공개합니다.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-brand-green/15 -translate-x-1/2" />

          <div className="space-y-12 md:space-y-16">
            {STEPS.map((step, i) => {
              const Icon = step.icon;
              const isLeft = i % 2 === 0;

              return (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className={`relative flex flex-col md:flex-row items-start gap-6 ${
                    isLeft ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-8 md:left-1/2 w-12 h-12 -translate-x-1/2 rounded-full bg-white border-4 border-brand-green/20 flex items-center justify-center z-10 shadow-md">
                    <Icon className="w-5 h-5 text-brand-green" />
                  </div>

                  {/* Content card */}
                  <div
                    className={`ml-20 md:ml-0 md:w-[calc(50%-3rem)] ${
                      isLeft ? "md:pr-8 md:text-right" : "md:pl-8 md:text-left"
                    }`}
                  >
                    <div className="bg-brand-beige/40 rounded-2xl p-5 md:p-6 hover:bg-brand-beige hover:shadow-md transition-all duration-500 group">
                      <div
                        className={`flex items-center gap-2 mb-3 ${
                          isLeft ? "md:justify-end" : ""
                        }`}
                      >
                        <span className="text-3xl font-extrabold text-brand-green/20 group-hover:text-brand-green/40 transition-colors">
                          {step.step}
                        </span>
                        <span className="text-xs font-semibold text-brand-gray bg-white px-2 py-1 rounded-full">
                          ⏱ {step.time}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-brand-dark mb-2">{step.title}</h3>
                      <p className="text-sm text-brand-gray leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Trust badge at bottom */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-3 bg-brand-dark-green/5 rounded-2xl px-6 py-4">
            <Shield className="w-5 h-5 text-brand-dark-green" />
            <span className="text-sm md:text-base font-semibold text-brand-dark-green">
              모든 원료는 HACCP & ISO 22000 인증 시설에서 가공됩니다
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
