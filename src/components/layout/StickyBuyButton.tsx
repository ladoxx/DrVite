"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { ShoppingBag, ChevronDown } from "lucide-react";
import { useTranslations } from "next-intl";

export default function StickyBuyButton() {
  const t = useTranslations("common");
  const [visible, setVisible] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const marketplaces = [
    { name:"쿠팡", href:"#", primary:true },
    { name:"네이버", href:"#", primary:false },
    { name:"11번가", href:"#", primary:false },
    { name:"컬리", href:"#", primary:false },
  ];

  useEffect(() => { const onScroll=()=>setVisible(window.scrollY>600); window.addEventListener("scroll",onScroll,{passive:true}); return ()=>window.removeEventListener("scroll",onScroll); },[]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div initial={{ y:100,opacity:0 }} animate={{ y:0,opacity:1 }} exit={{ y:100,opacity:0 }} transition={{ duration:.4,ease:"easeOut" }} className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40">
          <div className="relative">
            <AnimatePresence>
              {expanded && (
                <motion.div initial={{ opacity:0,y:10,height:0 }} animate={{ opacity:1,y:0,height:"auto" }} exit={{ opacity:0,y:10,height:0 }} transition={{ duration:.3 }} className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 flex flex-col gap-2 w-48">
                  {marketplaces.map(mp=>(
                    <a key={mp.name} href={mp.href} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-all duration-300 backdrop-blur-xl ${mp.primary?"bg-brand-green text-white shadow-lg shadow-brand-green/30 hover:bg-brand-dark-green":"bg-white/90 text-brand-dark border border-brand-beige hover:border-brand-green"}`}>
                      <ShoppingBag className="w-4 h-4" />{mp.name}
                    </a>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
            <button onClick={()=>setExpanded(!expanded)} className="flex items-center gap-3 bg-brand-dark text-white px-8 py-4 rounded-2xl font-bold text-base shadow-2xl shadow-brand-dark/20 hover:shadow-brand-dark/30 hover:-translate-y-0.5 transition-all duration-300">
              <ShoppingBag className="w-5 h-5" />{t("buyNow")}<motion.span animate={{ rotate:expanded?180:0 }} transition={{ duration:.3 }}><ChevronDown className="w-4 h-4" /></motion.span>
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
