"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Send, User, Mail, Phone, MessageSquare, CheckCircle2 } from "lucide-react";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { useTranslations, useLocale } from "next-intl";

const FAQS = {
  ko: [
    { q:"답변은 얼마나 걸리나요?", a:"영업일 기준 24시간 이내에 답변드립니다." },
    { q:"방문 상담이 가능한가요?", a:"네, 사전 예약 시 방문 상담이 가능합니다." },
    { q:"해외에서도 문의할 수 있나요?", a:"이메일(hello@Dr.Vite.kr)로 문의 주시면 영문으로 답변드립니다." },
    { q:"제품 샘플을 받아볼 수 있나요?", a:"B2B/OEM 고객님께는 상담 후 샘플을 보내드립니다." },
  ],
  en: [
    { q:"How long does a response take?", a:"We respond within 24 hours on business days." },
    { q:"Can I visit for a consultation?", a:"Yes, visits are available by appointment." },
    { q:"Can I inquire from overseas?", a:"Email us at hello@Dr.Vite.kr and we'll respond in English." },
    { q:"Can I get product samples?", a:"Samples are available for B2B/OEM customers after consultation." },
  ]
};

export default function ContactFormSection() {
  const t = useTranslations("contact");
  const locale = useLocale();
  const [submitted, setSubmitted] = useState(false);
  const faqs = (FAQS as any)[locale] || FAQS.ko;

  return (
    <section className="section-spacing bg-brand-beige">
      <div className="section-padding max-w-[1400px] mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          <motion.div initial={{opacity:0,x:-30}} whileInView={{opacity:1,x:0}} viewport={{once:true,margin:"-80px"}} transition={{duration:.7}}>
            <h2 className="text-3xl md:text-4xl font-extrabold text-brand-dark mb-8">{t("sendMessage")}</h2>
            {submitted ? (
              <motion.div initial={{opacity:0,scale:.95}} animate={{opacity:1,scale:1}} className="bg-white rounded-3xl p-10 text-center">
                <div className="w-16 h-16 rounded-full bg-brand-green/10 flex items-center justify-center mx-auto mb-5"><CheckCircle2 className="w-8 h-8 text-brand-green" /></div>
                <h3 className="text-xl font-extrabold text-brand-dark mb-2">{t("sent")}</h3>
                <p className="text-sm text-brand-gray">{t("sentDesc")}</p>
              </motion.div>
            ) : (
              <form onSubmit={(e)=>{e.preventDefault();setSubmitted(true);}} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5"><label className="flex items-center gap-1.5 text-xs font-semibold text-brand-dark"><User className="w-3.5 h-3.5 text-brand-gray" />{t("name")} <span className="text-brand-orange">*</span></label><input required placeholder={t("name")} className="w-full px-4 py-3 bg-white rounded-xl text-sm outline-none border border-brand-beige focus:border-brand-green/30 transition-all" /></div>
                  <div className="space-y-1.5"><label className="flex items-center gap-1.5 text-xs font-semibold text-brand-dark"><Phone className="w-3.5 h-3.5 text-brand-gray" />{t("phone")}</label><input type="tel" placeholder={t("phone")} className="w-full px-4 py-3 bg-white rounded-xl text-sm outline-none border border-brand-beige focus:border-brand-green/30 transition-all" /></div>
                </div>
                <div className="space-y-1.5"><label className="flex items-center gap-1.5 text-xs font-semibold text-brand-dark"><Mail className="w-3.5 h-3.5 text-brand-gray" />{t("email")} <span className="text-brand-orange">*</span></label><input type="email" required placeholder={t("email")} className="w-full px-4 py-3 bg-white rounded-xl text-sm outline-none border border-brand-beige focus:border-brand-green/30 transition-all" /></div>
                <div className="space-y-1.5"><label className="flex items-center gap-1.5 text-xs font-semibold text-brand-dark"><MessageSquare className="w-3.5 h-3.5 text-brand-gray" />{t("inquiryType")}</label><select className="w-full px-4 py-3 bg-white rounded-xl text-sm outline-none border border-brand-beige focus:border-brand-green/30 transition-all"><option>{locale==="en"?"Select":"선택해 주세요"}</option><option>{locale==="en"?"Product Inquiry":"제품 문의"}</option><option>{locale==="en"?"Order/Purchase":"구매 / 주문"}</option><option>OEM / B2B</option><option>{locale==="en"?"Partnership":"제휴 / 협업"}</option><option>{locale==="en"?"Other":"기타"}</option></select></div>
                <div className="space-y-1.5"><label className="flex items-center gap-1.5 text-xs font-semibold text-brand-dark"><MessageSquare className="w-3.5 h-3.5 text-brand-gray" />{t("message")} <span className="text-brand-orange">*</span></label><textarea required rows={5} placeholder={locale==="en"?"Write your message...":"문의하실 내용을 자유롭게 작성해 주세요."} className="w-full px-4 py-3 bg-white rounded-xl text-sm outline-none border border-brand-beige focus:border-brand-green/30 transition-all resize-none" /></div>
                <button type="submit" className="w-full flex items-center justify-center gap-2 bg-brand-green text-white px-8 py-4 rounded-2xl text-base font-bold hover:bg-brand-dark-green shadow-lg shadow-brand-green/25 transition-all"><Send className="w-5 h-5" />{t("sendMessage")}</button>
              </form>
            )}
          </motion.div>
          <motion.div initial={{opacity:0,x:30}} whileInView={{opacity:1,x:0}} viewport={{once:true,margin:"-80px"}} transition={{duration:.7}}>
            <h2 className="text-3xl md:text-4xl font-extrabold text-brand-dark mb-8">{t("sectionTitle") || "FAQ"}</h2>
            <Accordion className="w-full bg-white rounded-2xl p-2 overflow-hidden">
              {faqs.map((faq:any,i:number)=>(
                <AccordionItem key={i} className="not-last:border-b border-brand-beige/60">
                  <AccordionTrigger className="text-left text-sm md:text-base font-semibold text-brand-dark hover:text-brand-green transition-colors py-4 px-3">{faq.q}</AccordionTrigger>
                  <AccordionContent className="text-brand-gray leading-relaxed text-sm pb-4 px-3">{faq.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
