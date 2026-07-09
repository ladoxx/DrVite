"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Factory, Microscope, Users, Package } from "lucide-react";
import { useLocale } from "next-intl";

const DATA = {
  ko: { title:"현장 갤러리", items:[
    { id:1, title:"생산 라인", category:"Factory" },{ id:2, title:"연구소", category:"R&D" },
    { id:3, title:"품질 검사실", category:"Quality" },{ id:4, title:"포장 공정", category:"Factory" },
    { id:5, title:"원료 창고", category:"Factory" },{ id:6, title:"R&D 팀", category:"Team" },
    { id:7, title:"클린룸", category:"Factory" },{ id:8, title:"출하 전 검수", category:"Quality" },
  ]},
  en: { title:"Facility Gallery", items:[
    { id:1, title:"Production Line", category:"Factory" },{ id:2, title:"R&D Lab", category:"R&D" },
    { id:3, title:"QC Laboratory", category:"Quality" },{ id:4, title:"Packaging Process", category:"Factory" },
    { id:5, title:"Ingredient Warehouse", category:"Factory" },{ id:6, title:"R&D Team", category:"Team" },
    { id:7, title:"Cleanroom", category:"Factory" },{ id:8, title:"Pre-Shipment Inspection", category:"Quality" },
  ]}
};
const ICONS: Record<string, React.ElementType> = { Factory, "R&D":Microscope, Quality:Microscope, Team:Users };

export default function CompanyGallerySection() {
  const locale = useLocale();
  const d = (DATA as any)[locale] || DATA.ko;
  const gallery = d.items.map((item:any,i:number)=>({...item,icon:ICONS[item.category]||Factory,color:["from-brand-green/10 to-brand-green/5","from-brand-beige to-brand-beige/50","from-brand-orange/10 to-brand-orange/5","from-brand-dark-green/5 to-brand-green/5","from-brand-beige to-white","from-brand-green/5 to-brand-beige","from-brand-orange/5 to-brand-beige","from-brand-green/10 to-white"][i]}));
  const [selected, setSelected] = useState<number|null>(null);
  const current = gallery.find((g:any)=>g.id===selected);
  const idx = selected ? gallery.findIndex((g:any)=>g.id===selected) : -1;

  return (
    <section className="section-spacing bg-white">
      <div className="section-padding max-w-[1400px] mx-auto">
        <motion.div initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:"-80px"}} transition={{duration:.7}} className="text-center mb-16">
          <span className="text-brand-green text-sm font-semibold tracking-widest uppercase">Gallery</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-brand-dark mt-4 leading-[1.15]">{d.title}</h2>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {gallery.map((item:any,i:number)=>{const Icon=item.icon;return(
            <motion.button key={item.id} initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:"-40px"}} transition={{duration:.4,delay:i*.05}} onClick={()=>setSelected(item.id)} className={`group aspect-[4/3] bg-gradient-to-br ${item.color} rounded-2xl flex flex-col items-center justify-center hover:shadow-lg transition-all duration-500 hover:-translate-y-1 relative overflow-hidden`}>
              <Icon className="w-10 h-10 text-brand-dark/10 mb-2 group-hover:scale-110 transition-transform duration-500" />
              <span className="text-sm font-medium text-brand-dark/40 group-hover:text-brand-dark/60 transition-colors">{item.title}</span>
            </motion.button>
          );})}
        </div>
        <AnimatePresence>
          {current && (
            <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 z-[200] bg-black/95 flex flex-col" onClick={()=>setSelected(null)}>
              <div className="flex items-center justify-between px-4 py-3 text-white/60"><span className="text-sm">{idx+1} / {gallery.length}</span><button onClick={()=>setSelected(null)} className="p-2 hover:text-white"><X className="w-6 h-6" /></button></div>
              <div className="flex-1 flex items-center justify-center p-4" onClick={e=>e.stopPropagation()}>
                <motion.div key={current.id} initial={{opacity:0,scale:.9}} animate={{opacity:1,scale:1}} className={`w-full max-w-2xl aspect-[4/3] bg-gradient-to-br ${current.color} rounded-2xl flex flex-col items-center justify-center`}>
                  <current.icon className="w-20 h-20 text-brand-dark/10 mb-4" />
                  <span className="text-lg font-bold text-brand-dark/30">{current.title}</span>
                  <span className="text-sm text-brand-dark/20 mt-1">{current.category}</span>
                </motion.div>
              </div>
              {idx>0&&<button onClick={()=>setSelected(gallery[idx-1].id)} className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center"><ChevronLeft className="w-6 h-6 text-white" /></button>}
              {idx<gallery.length-1&&<button onClick={()=>setSelected(gallery[idx+1].id)} className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center"><ChevronRight className="w-6 h-6 text-white" /></button>}
              <div className="text-center py-4 text-white/50 text-sm">{current.title} — {current.category}</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
