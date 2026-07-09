"use client";
import { motion } from "framer-motion";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { useTranslations, useLocale } from "next-intl";

const FAQS = {
  ko: [
    { q:"비건 사료만 먹여도 영양이 충분한가요?", a:"네, 충분합니다. 네이처독은 AAFCO 기준을 충족하도록 설계된 완전균형 영양식입니다." },
    { q:"알레르기가 있는 강아지도 먹을 수 있나요?", a:"네, 오히려 적극 추천합니다. 육류, 유제품, 계란 등 주요 알레르기 원인 물질을 배제했습니다." },
    { q:"입자가 너무 크거나 작지 않나요?", a:"네이처독은 소형견부터 대형견까지 섭취 가능한 최적의 입자 크기(8-10mm)로 제조됩니다." },
    { q:"보관 방법이 궁금해요.", a:"직사광선을 피해 서늘하고 건조한 곳에 보관해 주세요. 개봉 후 6주 이내 급여를 권장합니다." },
    { q:"OEM 주문은 어떻게 진행되나요?", a:"B2B 페이지에서 문의 주시면 전담 매니저가 24시간 이내에 연락드립니다." },
    { q:"해외 배송도 가능한가요?", a:"현재는 국내 배송만 지원하고 있습니다. 해외 수출은 별도 문의 부탁드립니다." },
  ],
  en: [
    { q:"Is vegan food nutritionally complete?", a:"Yes, absolutely. Dr.Vite is a complete balanced formula designed to meet AAFCO standards." },
    { q:"Can dogs with allergies eat this?", a:"Yes, we highly recommend it. We exclude common allergens like meat, dairy, and eggs." },
    { q:"Is the kibble size appropriate?", a:"Dr.Vite is manufactured at an optimal 8-10mm size, suitable for all breeds from small to large." },
    { q:"How should I store it?", a:"Store in a cool, dry place away from direct sunlight. Use within 6 weeks of opening." },
    { q:"How does OEM ordering work?", a:"Contact us via the B2B page and a dedicated manager will reach out within 24 hours." },
    { q:"Do you ship internationally?", a:"Currently we only ship domestically. For international export, please contact us separately." },
  ]
};

export default function FAQSection() {
  const t = useTranslations("faq");
  const locale = useLocale();
  const faqs = (FAQS as any)[locale] || FAQS.ko;
  return (
    <section className="section-spacing bg-white">
      <div className="section-padding max-w-[800px] mx-auto">
        <motion.div initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:"-80px"}} transition={{duration:.7}} className="text-center mb-16 md:mb-20">
          <span className="text-brand-green text-sm font-semibold tracking-widest uppercase">{t("sectionTitle")}</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-brand-dark mt-4 leading-[1.15]">{t("title")}</h2>
        </motion.div>
        <motion.div initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:"-60px"}} transition={{duration:.6}}>
          <Accordion className="w-full">
            {faqs.map((faq:any,i:number)=>(
              <AccordionItem key={i} className="not-last:border-b border-brand-beige/80">
                <AccordionTrigger className="text-left text-base md:text-lg font-semibold text-brand-dark hover:text-brand-green transition-colors py-5">{faq.q}</AccordionTrigger>
                <AccordionContent className="text-brand-gray leading-relaxed text-sm md:text-base pb-5">{faq.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
