"use client";
import { motion } from "framer-motion";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { useLocale } from "next-intl";

const FAQS = {
  ko: [
    { q:"몇 살부터 급여할 수 있나요?", a:"생후 3개월 이상의 모든 연령대 반려견에게 급여 가능한 전연령용 사료입니다." },
    { q:"임신한 강아지도 먹을 수 있나요?", a:"네, 임신 및 수유 중인 반려견에게도 급여 가능합니다." },
    { q:"알레르기 반응이 나타나면 어떻게 하나요?", a:"이상 증상이 나타나면 즉시 급여를 중단하고 수의사와 상담하세요." },
    { q:"입자 크기는 어느 정도인가요?", a:"약 8-10mm의 키블 형태로, 소형견부터 대형견까지 섭취 가능합니다." },
  ],
  en: [
    { q:"What age can start eating this?", a:"Suitable for all life stages from 3 months and older. Consult your vet for puppies under 3 months." },
    { q:"Can pregnant dogs eat this?", a:"Yes, it's suitable for pregnant and nursing dogs. Increase portions by 1.5-2x during this period." },
    { q:"What if my dog has an allergic reaction?", a:"Discontinue immediately and consult your veterinarian." },
    { q:"What's the kibble size?", a:"Approximately 8-10mm, suitable for all breeds from small to large." },
  ]
};

export default function ProductFAQSection() {
  const locale = useLocale();
  const faqs = (FAQS as any)[locale] || FAQS.ko;
  return (
    <section className="section-spacing bg-white">
      <div className="section-padding max-w-[800px] mx-auto">
        <motion.div initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:"-80px"}} transition={{duration:.7}} className="text-center mb-14">
          <span className="text-brand-green text-sm font-semibold tracking-widest uppercase">FAQ</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-brand-dark mt-4 leading-[1.15]">{locale==="en"?"Frequently Asked Questions":"자주 묻는 질문"}</h2>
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
