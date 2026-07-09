"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Building2, User, Mail, Phone, Package, MessageSquare, CheckCircle2 } from "lucide-react";
import { useTranslations, useLocale } from "next-intl";

export default function B2BInquirySection() {
  const t = useTranslations("oem");
  const locale = useLocale();
  const [submitted, setSubmitted] = useState(false);
  return (
    <section id="inquiry" className="section-spacing bg-white">
      <div className="section-padding max-w-[700px] mx-auto">
        <motion.div initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:"-80px"}} transition={{duration:.7}} className="text-center mb-12 md:mb-16">
          <span className="text-brand-orange text-sm font-semibold tracking-widest uppercase">Inquiry</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-brand-dark mt-4 mb-6 leading-[1.15]">{t("inquiryTitle")}</h2>
          <p className="text-lg text-brand-gray max-w-xl mx-auto leading-relaxed">{t("inquiryDesc")}</p>
        </motion.div>
        {submitted ? (
          <motion.div initial={{opacity:0,scale:.95}} animate={{opacity:1,scale:1}} className="bg-brand-beige/50 rounded-3xl p-10 md:p-14 text-center">
            <div className="w-20 h-20 rounded-full bg-brand-green/10 flex items-center justify-center mx-auto mb-6"><CheckCircle2 className="w-10 h-10 text-brand-green" /></div>
            <h3 className="text-2xl md:text-3xl font-extrabold text-brand-dark mb-3">{t("submitted")}</h3>
            <p className="text-brand-gray leading-relaxed">{t("submittedDesc")}</p>
          </motion.div>
        ) : (
          <motion.form initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.5}} onSubmit={(e)=>{e.preventDefault();setSubmitted(true);}} className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <div className="space-y-2"><label className="flex items-center gap-2 text-sm font-semibold text-brand-dark"><Building2 className="w-4 h-4 text-brand-gray" />{t("companyName")} <span className="text-brand-orange">*</span></label><input required placeholder={t("companyName")} className="w-full px-4 py-3.5 bg-brand-beige/50 rounded-xl text-sm outline-none border border-transparent focus:border-brand-orange/30 transition-all" /></div>
              <div className="space-y-2"><label className="flex items-center gap-2 text-sm font-semibold text-brand-dark"><User className="w-4 h-4 text-brand-gray" />{t("contactPerson")} <span className="text-brand-orange">*</span></label><input required placeholder={t("contactPerson")} className="w-full px-4 py-3.5 bg-brand-beige/50 rounded-xl text-sm outline-none border border-transparent focus:border-brand-orange/30 transition-all" /></div>
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
              <div className="space-y-2"><label className="flex items-center gap-2 text-sm font-semibold text-brand-dark"><Mail className="w-4 h-4 text-brand-gray" />{t("email")} <span className="text-brand-orange">*</span></label><input type="email" required placeholder={t("email")} className="w-full px-4 py-3.5 bg-brand-beige/50 rounded-xl text-sm outline-none border border-transparent focus:border-brand-orange/30 transition-all" /></div>
              <div className="space-y-2"><label className="flex items-center gap-2 text-sm font-semibold text-brand-dark"><Phone className="w-4 h-4 text-brand-gray" />{t("phone")}</label><input type="tel" placeholder={t("phone")} className="w-full px-4 py-3.5 bg-brand-beige/50 rounded-xl text-sm outline-none border border-transparent focus:border-brand-orange/30 transition-all" /></div>
            </div>
            <div className="space-y-2"><label className="flex items-center gap-2 text-sm font-semibold text-brand-dark"><Package className="w-4 h-4 text-brand-gray" />{t("quantity")}</label><select className="w-full px-4 py-3.5 bg-brand-beige/50 rounded-xl text-sm outline-none border border-transparent focus:border-brand-orange/30 transition-all"><option value="">{t("quantity")}</option><option>5-10{t("moqValue")}</option><option>10-20{t("moqValue")}</option><option>20-50{t("moqValue")}</option><option>50{t("moqValue")}+</option></select></div>
            <div className="space-y-2"><label className="flex items-center gap-2 text-sm font-semibold text-brand-dark"><MessageSquare className="w-4 h-4 text-brand-gray" />{t("message")} <span className="text-brand-orange">*</span></label><textarea required rows={5} placeholder={t("message")} className="w-full px-4 py-3.5 bg-brand-beige/50 rounded-xl text-sm outline-none border border-transparent focus:border-brand-orange/30 transition-all resize-none" /></div>
            <button type="submit" className="w-full flex items-center justify-center gap-2 bg-brand-orange text-white px-8 py-4 rounded-2xl text-base font-bold hover:bg-brand-orange/90 shadow-lg shadow-brand-orange/25 transition-all"><Send className="w-5 h-5" />{t("submit")}</button>
            <p className="text-xs text-brand-gray/50 text-center">* {locale === "en" ? "Required fields" : "필수 입력 항목입니다"}</p>
          </motion.form>
        )}
      </div>
    </section>
  );
}
