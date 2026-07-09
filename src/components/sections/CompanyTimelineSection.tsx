"use client";
import { motion } from "framer-motion";
import { useTranslations, useLocale } from "next-intl";

const DATA = {
  ko: {
    title:"네이처독의 여정", desc:"2019년 시작된 네이처독의 발자취입니다.",
    items:[
      { year:"2019", title:"연구 개발 시작", desc:"수의사, 영양학자, 식품공학자가 모여 식물성 도그푸드 연구를 시작했습니다." },
      { year:"2020", title:"프로토타입 개발", desc:"200회 이상의 배합 테스트 끝에 최적의 레시피 프로토타입을 완성했습니다." },
      { year:"2021", title:"생산 시설 구축", desc:"충청북도에 HACCP 인증 생산 시설을 구축하고 시험 생산에 돌입했습니다." },
      { year:"2022", title:"네이처독 론칭", desc:"네이처독 브랜드를 공식 론칭하고 국내 4대 마켓플레이스에 입점했습니다." },
      { year:"2023", title:"인증 획득 & 성장", desc:"ISO 22000, Vegan Certified, Non-GMO Project 등 주요 인증을 획득했습니다." },
      { year:"2024", title:"OEM 사업 확장", desc:"OEM & Private Label 사업을 본격 확장하고 첫 해외 수출을 시작했습니다." },
      { year:"2025", title:"글로벌 도약", desc:"유럽·동남아 시장에 진출. R&D 연구소 확장 및 2공장 설립 추진 중." },
    ]
  },
  en: {
    title:"The Dr.Vite Journey", desc:"Milestones since 2019.",
    items:[
      { year:"2019", title:"R&D Begins", desc:"Veterinarians, nutritionists, and food scientists begin research on plant-based dog food." },
      { year:"2020", title:"Prototype Development", desc:"Over 200 formulation tests lead to the optimal recipe prototype." },
      { year:"2021", title:"Facility Built", desc:"HACCP-certified production facility established in Chungcheongbuk-do." },
      { year:"2022", title:"Dr.Vite Launch", desc:"Official brand launch across Korea's 4 major marketplaces." },
      { year:"2023", title:"Certifications & Growth", desc:"ISO 22000, Vegan Certified, Non-GMO Project certifications achieved." },
      { year:"2024", title:"OEM Expansion", desc:"OEM & Private Label business launched. First exports to Japan and Taiwan." },
      { year:"2025", title:"Global Expansion", desc:"Entering European and Southeast Asian markets. Expanding R&D and 2nd facility." },
    ]
  }
};
export default function CompanyTimelineSection() {
  const t = useTranslations("company");
  const locale = useLocale();
  const d = (DATA as any)[locale] || DATA.ko;
  return (
    <section className="section-spacing bg-brand-beige">
      <div className="section-padding max-w-[900px] mx-auto">
        <motion.div initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:"-80px"}} transition={{duration:.7}} className="text-center mb-16 md:mb-20">
          <span className="text-brand-green text-sm font-semibold tracking-widest uppercase">Timeline</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-brand-dark mt-4 mb-6 leading-[1.15]">{d.title}</h2>
          <p className="text-lg text-brand-gray max-w-xl mx-auto leading-relaxed">{d.desc}</p>
        </motion.div>
        <div className="relative">
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-brand-green/15 -translate-x-1/2" />
          <div className="space-y-8 md:space-y-10">
            {d.items.map((item:any,i:number)=>{const isLeft=i%2===0;return(
              <motion.div key={item.year} initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:"-40px"}} transition={{duration:.4,delay:i*.06}} className={`relative flex flex-col md:flex-row items-start gap-5 ${isLeft?"md:flex-row":"md:flex-row-reverse"}`}>
                <div className="absolute left-6 md:left-1/2 w-12 h-12 -translate-x-1/2 rounded-full bg-brand-green text-white flex items-center justify-center z-10 shadow-lg shadow-brand-green/20 text-xs font-bold">{item.year.slice(2)}</div>
                <div className={`ml-16 md:ml-0 md:w-[calc(50%-2rem)] ${isLeft?"md:pr-6 md:text-right":"md:pl-6"}`}>
                  <div className="bg-white rounded-2xl p-5 hover:shadow-md transition-all duration-500">
                    <span className="text-sm font-bold text-brand-green">{item.year}</span>
                    <h3 className="text-base font-bold text-brand-dark mt-1 mb-2">{item.title}</h3>
                    <p className="text-sm text-brand-gray leading-relaxed">{item.desc}</p>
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
