"use client";
import { motion } from "framer-motion";
import { MessageCircle, Palette, FlaskConical, Package, Truck, Headphones } from "lucide-react";
import { useLocale } from "next-intl";

const ICONS = [MessageCircle, Palette, FlaskConical, Package, Truck, Headphones];
const DATA = {
  ko: [
    { step:"01", title:"상담 & 니즈 파악", desc:"전담 매니저가 브랜드 콘셉트, 타겟 시장, 예산, 희망 납기를 상세히 상담합니다.", duration:"1-3일" },
    { step:"02", title:"패키지 디자인", desc:"고객사 브랜드 아이덴티티에 맞춘 패키지 디자인을 진행합니다.", duration:"1-2주" },
    { step:"03", title:"샘플 제작 & 승인", desc:"협의된 레시피와 디자인으로 샘플을 제작합니다.", duration:"2-4주" },
    { step:"04", title:"생산 & 품질 검사", desc:"승인된 사양으로 본 생산에 돌입합니다. 전량 품질 검사를 통과한 제품만 출하됩니다.", duration:"2-6주" },
    { step:"05", title:"물류 & 출하", desc:"완제품을 지정된 장소로 납품합니다. 국내 전 지역 당일/익일 배송 가능합니다.", duration:"1-5일" },
    { step:"06", title:"사후 관리", desc:"첫 출하 후에도 전담 매니저가 지속적으로 품질 피드백과 추가 주문을 관리합니다.", duration:"지속" },
  ],
  en: [
    { step:"01", title:"Consultation & Needs Analysis", desc:"Your dedicated manager consults on brand concept, target market, budget, and timeline.", duration:"1-3 days" },
    { step:"02", title:"Package Design", desc:"We design packaging aligned with your brand identity. Logo, colors, fonts — everything customizable.", duration:"1-2 weeks" },
    { step:"03", title:"Sample Production & Approval", desc:"Samples produced according to agreed recipe and design. Revisions applied until final approval.", duration:"2-4 weeks" },
    { step:"04", title:"Production & QC", desc:"Full-scale production begins. Every batch passes quality inspection before shipping.", duration:"2-6 weeks" },
    { step:"05", title:"Logistics & Delivery", desc:"Delivery to your designated location. Nationwide same-day/next-day delivery available.", duration:"1-5 days" },
    { step:"06", title:"Aftercare", desc:"Your dedicated manager continues quality feedback and manages additional orders after first shipment.", duration:"Ongoing" },
  ]
};

export default function B2BTimelineSection() {
  const locale = useLocale();
  const steps = (DATA as any)[locale] || DATA.ko;
  return (
    <section id="process" className="section-spacing bg-white">
      <div className="section-padding max-w-[900px] mx-auto">
        <motion.div initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:"-80px"}} transition={{duration:.7}} className="text-center mb-16 md:mb-20">
          <span className="text-brand-orange text-sm font-semibold tracking-widest uppercase">OEM Process</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-brand-dark mt-4 mb-6 leading-[1.15]">{locale==="en"?"OEM Process":"진행 과정"}</h2>
          <p className="text-lg text-brand-gray max-w-xl mx-auto leading-relaxed">{locale==="en"?"A transparent, systematic process from consultation to delivery. Typically 6-10 weeks.":"첫 상담부터 제품 출하까지, 투명하고 체계적인 프로세스로 진행됩니다."}</p>
        </motion.div>
        <div className="relative">
          <div className="absolute left-7 md:left-1/2 top-0 bottom-0 w-0.5 bg-brand-orange/15 -translate-x-1/2" />
          <div className="space-y-10 md:space-y-14">
            {steps.map((s:any,i:number)=>{const Icon=ICONS[i];const isLeft=i%2===0;return (
              <motion.div key={s.step} initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:"-40px"}} transition={{duration:.5,delay:i*.08}} className={`relative flex flex-col md:flex-row items-start gap-5 ${isLeft?"md:flex-row":"md:flex-row-reverse"}`}>
                <div className="absolute left-7 md:left-1/2 w-14 h-14 -translate-x-1/2 rounded-full bg-white border-4 border-brand-orange/20 flex items-center justify-center z-10 shadow-md"><Icon className="w-6 h-6 text-brand-orange" /></div>
                <div className={`ml-20 md:ml-0 md:w-[calc(50%-2.5rem)] ${isLeft?"md:pr-6 md:text-right":"md:pl-6 md:text-left"}`}>
                  <div className="bg-brand-beige/30 rounded-2xl p-5 hover:bg-brand-beige hover:shadow-md transition-all duration-500">
                    <div className={`flex items-center gap-3 mb-3 ${isLeft?"md:justify-end":""}`}><span className="text-3xl font-extrabold text-brand-orange/20">{s.step}</span><span className="text-xs font-semibold text-brand-orange bg-brand-orange/5 px-2 py-1 rounded-full">⏱ {s.duration}</span></div>
                    <h3 className="text-lg font-bold text-brand-dark mb-2">{s.title}</h3>
                    <p className="text-sm text-brand-gray leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              </motion.div>
            );})}
          </div>
        </div>
      </div>
    </section>
  );
}
