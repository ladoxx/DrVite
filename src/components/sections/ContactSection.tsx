"use client";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { useTranslations } from "next-intl";

export default function ContactSection() {
  const t = useTranslations("contact");
  const contacts = [
    { icon:Mail, label:t("email"), value:t("emailValue") },
    { icon:Phone, label:t("phone"), value:t("phoneValue") },
    { icon:MapPin, label:t("address"), value:t("addressValue") },
    { icon:Clock, label:t("hours"), value:t("hoursValue") },
  ];
  return (
    <section className="section-spacing bg-brand-beige">
      <div className="section-padding max-w-[1400px] mx-auto">
        <motion.div initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:"-80px"}} transition={{duration:.7}} className="text-center mb-16 md:mb-20">
          <span className="text-brand-green text-sm font-semibold tracking-widest uppercase">Contact</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-brand-dark mt-4 mb-6 leading-[1.15]">{t("heroTitle")}</h2>
          <p className="text-lg md:text-xl text-brand-gray max-w-2xl mx-auto leading-relaxed">{t("heroDesc")}</p>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {contacts.map((c,i)=>{const Icon=c.icon;return(
            <motion.div key={c.label} initial={{opacity:0,y:40}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:"-60px"}} transition={{duration:.5,delay:i*.1}} className="bg-white rounded-3xl p-8 text-center hover:shadow-lg transition-all duration-500 hover:-translate-y-1">
              <div className="w-12 h-12 rounded-xl bg-brand-green/10 flex items-center justify-center mx-auto mb-4"><Icon className="w-6 h-6 text-brand-green" /></div>
              <div className="text-sm text-brand-gray mb-1">{c.label}</div>
              <div className="text-base font-semibold text-brand-dark">{c.value}</div>
            </motion.div>
          );})}
        </div>
      </div>
    </section>
  );
}
