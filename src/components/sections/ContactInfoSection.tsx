"use client";

import { motion } from "framer-motion";
import { Mail, Phone, Clock, MapPin } from "lucide-react";
import { useTranslations } from "next-intl";

export default function ContactInfoSection() {
  const t = useTranslations("contact");
  const contacts = [
    { icon:Mail, title:t("email"), value:t("emailValue"), sub:"24시간 접수 가능", color:"bg-brand-green/10 text-brand-green" },
    { icon:Phone, title:t("phone"), value:t("phoneValue"), sub:"평일 09:00 - 18:00", color:"bg-brand-orange/10 text-brand-orange" },
    { icon:Clock, title:t("hours"), value:t("hoursValue"), sub:t("hoursSub"), color:"bg-brand-dark-green/10 text-brand-dark-green" },
    { icon:MapPin, title:t("address"), value:t("addressValue"), sub:"상세 주소는 문의 시 안내", color:"bg-brand-beige text-brand-dark" },
  ];
  return (
    <section className="section-spacing bg-white">
      <div className="section-padding max-w-[1400px] mx-auto">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-16">
          {contacts.map((c,i)=>{ const Icon=c.icon; return (
            <motion.div key={c.title} initial={{ opacity:0,y:30 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true,margin:"-40px" }} transition={{ duration:.4,delay:i*.08 }} className="bg-brand-beige/30 rounded-2xl p-6 text-center hover:shadow-md transition-all duration-500">
              <div className={`w-12 h-12 rounded-xl ${c.color} flex items-center justify-center mx-auto mb-4`}><Icon className="w-6 h-6" /></div>
              <h3 className="text-sm text-brand-gray mb-1">{c.title}</h3>
              <p className="text-base font-bold text-brand-dark mb-1">{c.value}</p>
              <p className="text-xs text-brand-gray/60">{c.sub}</p>
            </motion.div>
          );})}
        </div>
        <motion.div initial={{ opacity:0,y:30 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true,margin:"-60px" }} transition={{ duration:.6 }} className="rounded-3xl overflow-hidden shadow-lg bg-brand-beige/30 aspect-[21/9] md:aspect-[21/7] flex items-center justify-center">
          <div className="text-center"><MapPin className="w-12 h-12 text-brand-green/20 mx-auto mb-3" /><span className="text-sm text-brand-gray/40">네이버 지도 / 카카오맵 연동 예정</span></div>
        </motion.div>
      </div>
    </section>
  );
}
