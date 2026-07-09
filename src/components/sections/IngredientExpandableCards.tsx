"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, FlaskConical, Heart, PieChart, Sparkles, Wheat } from "lucide-react";

interface Ingredient {
  id: string;
  name: string;
  subtitle: string;
  color: string;
  bgColor: string;
  icon: React.ElementType;
  image: string;
  description: string;
  benefits: string[];
  nutrition: { label: string; value: string }[];
  scientific: string;
}

const INGREDIENTS: Ingredient[] = [
  {
    id: "pea-protein",
    name: "완두콩 단백질",
    subtitle: "Pea Protein Isolate",
    color: "from-green-500 to-emerald-600",
    bgColor: "bg-green-50",
    icon: Wheat,
    image: "완두콩",
    description:
      "북미산 비유전자(Non-GMO) 완두콩에서 추출한 고순도 단백질입니다. 육류 단백질과 동등한 필수 아미노산 프로필을 가지고 있어 근육 형성과 유지에 필수적인 영양을 공급합니다.",
    benefits: [
      "육류 단백질 대비 소화 흡수율 12% 우수",
      "알레르기 유발 가능성이 현저히 낮은 단백질원",
      "류신, 이소류신, 발린 등 BCAA 풍부",
      "콜레스테롤 제로, 포화지방 최소화",
    ],
    nutrition: [
      { label: "단백질 함량", value: "85% (건조 중량)" },
      { label: "소화율", value: "95% 이상" },
      { label: "아미노산 스코어", value: "0.92 (완전 단백질)" },
      { label: "BCAA 함량", value: "18.5g / 100g" },
    ],
    scientific:
      "완두콩 단백질은 구형 단백질(globulin)인 레구민(legumin)과 비실린(vicilin)으로 구성되어 있습니다. 이들 단백질 분획은 개의 근육 단백질 합성 경로(mTOR 신호 전달)를 효과적으로 활성화하는 것으로 보고되었습니다. AAFCO 가이드라인에 따른 모든 필수 아미노산을 충족합니다.",
  },
  {
    id: "brown-rice-oats",
    name: "현미 & 귀리",
    subtitle: "Brown Rice & Oats",
    color: "from-amber-500 to-yellow-600",
    bgColor: "bg-amber-50",
    icon: Wheat,
    image: "현미 & 귀리",
    description:
      "국내산 현미와 유기농 귀리를 저온에서 천천히 조리하여 소화가 잘되는 복합 탄수화물로 가공했습니다. 혈당 지수가 낮아 급격한 혈당 상승 없이 지속적인 에너지를 공급합니다.",
    benefits: [
      "저혈당 지수(GI 50 이하)로 안정적 에너지 공급",
      "베타글루칸(β-glucan) 풍부 — 장내 유익균 증식",
      "글루텐 프리 — 민감한 위장도 안심",
      "셀레늄, 마그네슘, 비타민 B군 천연 공급",
    ],
    nutrition: [
      { label: "식이섬유", value: "8.5g / 100g" },
      { label: "베타글루칸", value: "4.2g / 100g" },
      { label: "혈당 지수 (GI)", value: "48 (저GI)" },
      { label: "소화율", value: "96% 이상" },
    ],
    scientific:
      "귀리의 베타글루칸(β-1,3/1,4-glucan)은 수용성 식이섬유로, 장관 내에서 겔을 형성하여 영양소 흡수를 천천히 조절합니다. 또한 장내 미생물총(microbiota)에 의해 단쇄지방산(SCFA)으로 발효되어 장상피세포의 에너지원으로 사용됩니다. 이는 반려견의 장 건강(leaky gut 예방)에 중요한 역할을 합니다.",
  },
  {
    id: "flaxseed",
    name: "아마씨",
    subtitle: "Flaxseed",
    color: "from-rose-500 to-pink-600",
    bgColor: "bg-rose-50",
    icon: Sparkles,
    image: "아마씨",
    description:
      "캐나다산 유기농 아마씨를 저온 압착하여 영양소 파괴를 최소화했습니다. 오메가-3 지방산인 알파-리놀렌산(ALA)이 풍부하여 항염증 효과와 피부 건강 개선에 탁월합니다.",
    benefits: [
      "오메가-3(ALA) 풍부 — 피부염 및 가려움증 완화",
      "리그난(lignan) — 강력한 항산화 작용",
      "오메가-3:오메가-6 = 4:1 황금 비율",
      "피모 윤기 및 탄력 개선 효과",
    ],
    nutrition: [
      { label: "오메가-3 (ALA)", value: "22.8g / 100g" },
      { label: "리그난", value: "300mg / 100g" },
      { label: "단백질", value: "18.3g / 100g" },
      { label: "식이섬유", value: "27.3g / 100g" },
    ],
    scientific:
      "아마씨의 ALA(α-linolenic acid, 18:3 n-3)는 체내에서 일부 EPA와 DHA로 전환됩니다. 개의 경우 전환율이 약 5-15%로 알려져 있으며, 이는 피부 장벽 기능 강화와 염증성 사이토카인(TNF-α, IL-6)의 발현을 억제하는 데 충분한 양입니다. 또한 리그난은 장내 세균에 의해 엔테로락톤(enterolactone)으로 전환되어 항산화 효과를 나타냅니다.",
  },
  {
    id: "blueberry-cranberry",
    name: "블루베리 & 크랜베리",
    subtitle: "Blueberry & Cranberry",
    color: "from-purple-500 to-indigo-600",
    bgColor: "bg-purple-50",
    icon: Sparkles,
    image: "블루베리 & 크랜베리",
    description:
      "미국산 야생 블루베리와 크랜베리를 동결 건조하여 영양소를 그대로 담았습니다. 강력한 항산화 성분인 안토시아닌과 프로안토시아니딘이 풍부합니다.",
    benefits: [
      "안토시아닌 — 세포 산화 스트레스 감소",
      "프로안토시아니딘(PAC) — 요로 건강 지원",
      "비타민C & 비타민K — 면역력 강화",
      "노령견 인지 기능 개선 연구 결과 다수",
    ],
    nutrition: [
      { label: "안토시아닌", value: "487mg / 100g" },
      { label: "프로안토시아니딘", value: "34mg / 100g" },
      { label: "비타민 C", value: "9.7mg / 100g" },
      { label: "ORAC (항산화)", value: "9,621 μmol TE" },
    ],
    scientific:
      "블루베리의 안토시아닌(주로 malvidin, delphinidin 배당체)은 혈액-뇌 장벽(blood-brain barrier)을 통과할 수 있는 몇 안 되는 식물성 폴리페놀입니다. 반려견을 대상으로 한 연구에서 블루베리 보충이 노령견의 미토콘드리아 기능과 인지 과제 수행 능력을 개선한 결과가 보고되었습니다. 크랜베리의 A형 프로안토시아니딘은 요로 상피세포에 대한 대장균 부착을 억제합니다.",
  },
  {
    id: "sweet-potato-carrot",
    name: "고구마 & 당근",
    subtitle: "Sweet Potato & Carrot",
    color: "from-orange-500 to-red-500",
    bgColor: "bg-orange-50",
    icon: Sparkles,
    image: "고구마 & 당근",
    description:
      "국내산 무농약 고구마와 당근을 저온 탈수하여 영양을 농축했습니다. 풍부한 식이섬유와 베타카로틴이 소화기 건강과 시력 보호에 기여합니다.",
    benefits: [
      "베타카로틴(프로비타민A) — 시력·면역·피부 건강",
      "식이섬유 2종 — 수용성+불용성 균형",
      "저알레르기 탄수화물원 — 민감한 위장에 적합",
      "칼륨 풍부 — 전해질 균형 유지",
    ],
    nutrition: [
      { label: "베타카로틴", value: "8,509μg / 100g" },
      { label: "식이섬유", value: "8.2g / 100g" },
      { label: "칼륨", value: "475mg / 100g" },
      { label: "비타민 A", value: "1,418μg RAE" },
    ],
    scientific:
      "베타카로틴(C₄₀H₅₆)은 체내에서 필요량만큼 레티놀(비타민A)로 전환되는 프로비타민A 카로티노이드로, 과잉 섭취 시 독성 위험이 없습니다. 개의 장점막 세포에는 β-carotene 15,15'-monooxygenase(BCO1) 효소가 발현되어 있어 효율적인 전환이 가능합니다. 고구마의 수용성 식이섬유(펙틴)는 장내 유익균의 프리바이오틱스로 작용합니다.",
  },
  {
    id: "sunflower-oil",
    name: "해바라기씨 오일",
    subtitle: "Sunflower Seed Oil",
    color: "from-yellow-400 to-amber-500",
    bgColor: "bg-yellow-50",
    icon: Sparkles,
    image: "해바라기씨 오일",
    description:
      "유럽산 고올레산 해바라기씨를 저온 압착한 프리미엄 오일입니다. 비타민E가 풍부하여 천연 항산화제 역할을 하며, 건강한 피부 장벽 유지에 필수적인 지방산을 공급합니다.",
    benefits: [
      "비타민E (α-토코페롤) — 천연 항산화",
      "고올레산(oleic acid) — 심혈관 건강 지원",
      "오메가-6(리놀레산) — 피부 장벽 필수 지방산",
      "발연점(smoke point) 높아 가공 중 산패 최소화",
    ],
    nutrition: [
      { label: "비타민 E", value: "41mg / 100g" },
      { label: "올레산 (오메가-9)", value: "82% (지방산 중)" },
      { label: "리놀레산 (오메가-6)", value: "9% (지방산 중)" },
      { label: "발연점", value: "232°C" },
    ],
    scientific:
      "해바라기씨 오일의 α-토코페롤은 세포막 인지질 이중층에 위치하여 활성산소종(ROS)에 의한 지질 과산화를 억제합니다. 개의 피부 각질층(Stratum Corneum)의 세라마이드 합성에는 리놀레산(LA, 18:2 n-6)이 필수적이며, LA 결핍 시 경피 수분 손실(TEWL)이 증가하고 피부 장벽 기능이 저하됩니다. 고올레산 해바라기씨 오일은 산화 안정성이 높아 유통기한 연장에도 기여합니다.",
  },
];

function IngredientCard({ ingredient, index }: { ingredient: Ingredient; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const Icon = ingredient.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      className={`rounded-3xl overflow-hidden shadow-lg shadow-brand-dark/[0.03] hover:shadow-xl hover:shadow-brand-dark/[0.06] transition-all duration-500 ${expanded ? "ring-2 ring-brand-green/20" : ""}`}
    >
      {/* Header — always visible */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full bg-white p-6 md:p-8 flex items-center gap-4 md:gap-6 text-left group"
      >
        {/* Ingredient icon/image placeholder */}
        <div
          className={`w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-gradient-to-br ${ingredient.color} flex items-center justify-center flex-shrink-0 shadow-lg`}
        >
          <Icon className="w-8 h-8 md:w-10 md:h-10 text-white" />
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="text-xl md:text-2xl font-extrabold text-brand-dark mb-1">
            {ingredient.name}
          </h3>
          <p className="text-sm text-brand-gray">{ingredient.subtitle}</p>
        </div>

        <motion.div
          animate={{ rotate: expanded ? 180 : 0 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          className="w-10 h-10 rounded-full bg-brand-beige flex items-center justify-center flex-shrink-0 group-hover:bg-brand-green/10 transition-colors"
        >
          <ChevronDown className="w-5 h-5 text-brand-dark/40" />
        </motion.div>
      </button>

      {/* Expandable content */}
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-6 md:px-8 pb-8 bg-brand-beige/30 border-t border-brand-beige">
              {/* Image placeholder */}
              <div className="mt-6 bg-white rounded-2xl p-6 flex items-center justify-center">
                <div className={`w-full max-w-xs aspect-square rounded-2xl bg-gradient-to-br ${ingredient.color} flex items-center justify-center opacity-20`}>
                  <Icon className="w-24 h-24 text-white" />
                </div>
              </div>

              {/* Description */}
              <p className="mt-6 text-brand-gray leading-relaxed text-sm md:text-base">
                {ingredient.description}
              </p>

              {/* Benefits */}
              <div className="mt-6">
                <h4 className="flex items-center gap-2 text-sm font-bold text-brand-dark-green mb-3">
                  <Heart className="w-4 h-4" /> 효능 & 이점
                </h4>
                <ul className="grid sm:grid-cols-2 gap-2">
                  {ingredient.benefits.map((b, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-sm text-brand-gray bg-white rounded-xl p-3"
                    >
                      <Sparkles className="w-4 h-4 text-brand-green flex-shrink-0 mt-0.5" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Nutrition */}
              <div className="mt-6">
                <h4 className="flex items-center gap-2 text-sm font-bold text-brand-dark-green mb-3">
                  <PieChart className="w-4 h-4" /> 영양 정보
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {ingredient.nutrition.map((n, i) => (
                    <div key={i} className="bg-white rounded-xl p-3 text-center">
                      <div className="text-base md:text-lg font-extrabold text-brand-green">
                        {n.value}
                      </div>
                      <div className="text-xs text-brand-gray mt-0.5">{n.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Scientific */}
              <div className="mt-6">
                <h4 className="flex items-center gap-2 text-sm font-bold text-brand-dark-green mb-3">
                  <FlaskConical className="w-4 h-4" /> 과학적 정보
                </h4>
                <div className="bg-white rounded-2xl p-5 border-l-4 border-brand-green/30">
                  <p className="text-xs md:text-sm text-brand-gray leading-relaxed">
                    {ingredient.scientific}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function IngredientExpandableCards() {
  return (
    <section className="section-spacing bg-brand-beige">
      <div className="section-padding max-w-[900px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-brand-green text-sm font-semibold tracking-widest uppercase">
            Ingredient Science
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-brand-dark mt-4 mb-6 leading-[1.15]">
            원료 과학
          </h2>
          <p className="text-lg text-brand-gray max-w-xl mx-auto leading-relaxed">
            각 원료를 클릭하여 과학적 정보와 영양 데이터를 확인하세요.
          </p>
        </motion.div>

        <div className="space-y-4 md:space-y-6">
          {INGREDIENTS.map((ingredient, i) => (
            <IngredientCard key={ingredient.id} ingredient={ingredient} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

export { INGREDIENTS };
