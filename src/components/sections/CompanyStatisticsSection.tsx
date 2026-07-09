"use client";
import { motion } from "framer-motion";
import { useLocale } from "next-intl";

const DATA = {
  ko: [{v:"2022",l:"설립연도",s:"년"},{v:"500",l:"연간 생산 능력",s:"톤"},{v:"12",l:"원료 소싱 국가",s:"개국"},{v:"27",l:"품질 검사 항목",s:"가지"},{v:"50,000+",l:"누적 판매량",s:"포"},{v:"98%",l:"고객 재구매율",s:""}],
  en: [{v:"2022",l:"Founded",s:""},{v:"500",l:"Annual Capacity",s:" tons"},{v:"12",l:"Sourcing Countries",s:""},{v:"27",l:"QC Checkpoints",s:""},{v:"50,000+",l:"Units Sold",s:""},{v:"98%",l:"Repurchase Rate",s:""}],
};
export default function CompanyStatisticsSection() {
  const locale = useLocale();
  const stats = (DATA as any)[locale] || DATA.ko;
  return (
    <section className="section-spacing bg-white">
      <div className="section-padding max-w-[1400px] mx-auto">
        <motion.div initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:"-80px"}} transition={{duration:.7}} className="text-center mb-16">
          <span className="text-brand-green text-sm font-semibold tracking-widest uppercase">Statistics</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-brand-dark mt-4 leading-[1.15]">{locale==="en"?"Dr.Vite in Numbers":"숫자로 보는 네이처독"}</h2>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {stats.map((s:any,i:number)=>(<motion.div key={s.l} initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:"-40px"}} transition={{duration:.4,delay:i*.08}} className="bg-brand-beige/40 rounded-2xl p-5 md:p-6 text-center hover:bg-brand-beige transition-colors duration-500">
            <div className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-brand-green mb-2">{s.v}<span className="text-lg md:text-xl text-brand-green/60">{s.s}</span></div>
            <div className="text-xs md:text-sm text-brand-gray font-medium">{s.l}</div>
          </motion.div>))}
        </div>
      </div>
    </section>
  );
}
