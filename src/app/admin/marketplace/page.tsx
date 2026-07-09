"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus, Edit2, Trash2, Save, X, ExternalLink, Eye, EyeOff,
  ShoppingBag, Rocket, Sparkles, Store, Moon, Globe,
  ChevronUp, ChevronDown, Link2, Palette, Star
} from "lucide-react";

/* ── types ─────────────────────────────────── */
interface Marketplace {
  id: string; name: string; url: string; affiliateLink: string;
  buttonColor: string; buttonIcon: string; active: boolean;
  isCustom: boolean; sortOrder: number; clicks: number;
}

const PRESET_ICONS = [
  { name: "ShoppingBag", icon: ShoppingBag },
  { name: "Rocket", icon: Rocket },
  { name: "Sparkles", icon: Sparkles },
  { name: "Store", icon: Store },
  { name: "Moon", icon: Moon },
  { name: "Globe", icon: Globe },
  { name: "Star", icon: Star },
  { name: "ExternalLink", icon: ExternalLink },
];

const PRESET_COLORS = [
  { name: "초록", value: "bg-brand-green" },
  { name: "주황", value: "bg-brand-orange" },
  { name: "진녹색", value: "bg-brand-dark-green" },
  { name: "검정", value: "bg-brand-dark" },
  { name: "보라", value: "bg-purple-600" },
  { name: "파랑", value: "bg-blue-600" },
  { name: "빨강", value: "bg-red-500" },
  { name: "분홍", value: "bg-rose-500" },
];

const INITIAL_LINKS: Marketplace[] = [
  { id:"1", name:"쿠팡", url:"https://coupang.com/...", affiliateLink:"https://link.coupang.com/affiliate/...", buttonColor:"bg-brand-green", buttonIcon:"Rocket", active:true, isCustom:false, sortOrder:1, clicks:12470 },
  { id:"2", name:"네이버 스마트스토어", url:"https://smartstore.naver.com/...", affiliateLink:"https://smartstore.naver.com/affiliate/...", buttonColor:"bg-brand-dark-green", buttonIcon:"Sparkles", active:true, isCustom:false, sortOrder:2, clicks:8230 },
  { id:"3", name:"11번가", url:"https://11st.co.kr/...", affiliateLink:"https://11st.co.kr/affiliate/...", buttonColor:"bg-brand-orange", buttonIcon:"Store", active:true, isCustom:false, sortOrder:3, clicks:4150 },
  { id:"4", name:"컬리", url:"https://kurly.com/...", affiliateLink:"https://kurly.com/affiliate/...", buttonColor:"bg-purple-600", buttonIcon:"Moon", active:true, isCustom:false, sortOrder:4, clicks:2980 },
];

function emptyLink(): Marketplace {
  return {
    id: crypto.randomUUID(), name: "", url: "", affiliateLink: "",
    buttonColor: "bg-brand-green", buttonIcon: "Globe", active: true,
    isCustom: true, sortOrder: 0, clicks: 0,
  };
}

/* ── main ──────────────────────────────────── */
export default function AdminMarketplacePage() {
  const [links, setLinks] = useState<Marketplace[]>(INITIAL_LINKS);
  const [editing, setEditing] = useState<Marketplace | null>(null);
  const [showNew, setShowNew] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const sorted = [...links].sort((a, b) => a.sortOrder - b.sortOrder);

  function saveLink(link: Marketplace) {
    const exists = links.find((l) => l.id === link.id);
    setLinks(exists ? links.map((l) => l.id === link.id ? link : l) : [...links, { ...link, sortOrder: links.length + 1 }]);
    setEditing(null); setShowNew(false);
  }

  function deleteLink(id: string) {
    setLinks(links.filter((l) => l.id !== id));
    setDeleteId(null);
  }

  function toggleActive(id: string) {
    setLinks(links.map((l) => l.id === id ? { ...l, active: !l.active } : l));
  }

  function moveLink(id: string, dir: "up" | "down") {
    const sorted = [...links].sort((a,b)=>a.sortOrder-b.sortOrder);
    const idx = sorted.findIndex((l)=>l.id===id);
    if (dir==="up" && idx>0) { [sorted[idx], sorted[idx-1]] = [sorted[idx-1], sorted[idx]]; }
    if (dir==="down" && idx<sorted.length-1) { [sorted[idx], sorted[idx+1]] = [sorted[idx+1], sorted[idx]]; }
    setLinks(sorted.map((l,i)=>({...l, sortOrder: i+1})));
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-brand-dark">마켓플레이스 관리자</h1>
          <p className="text-sm text-brand-gray mt-1">구매 링크, 제휴사 링크, 버튼 커스터마이징</p>
        </div>
        <button onClick={() => { setEditing(emptyLink()); setShowNew(true); }} className="flex items-center gap-2 px-5 py-3 bg-brand-green text-white rounded-xl text-sm font-bold hover:bg-brand-dark-green transition-colors shadow-lg shadow-brand-green/20">
          <Plus className="w-4 h-4" /> 마켓플레이스 추가
        </button>
      </div>

      {/* Cards */}
      <div className="grid md:grid-cols-2 gap-4 md:gap-6">
        {sorted.map((link) => {
          const IconComp = PRESET_ICONS.find((i) => i.name === link.buttonIcon)?.icon || Globe;
          return (
            <motion.div
              key={link.id}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className={`bg-white rounded-2xl shadow-sm overflow-hidden transition-all ${!link.active ? "opacity-60" : ""}`}
            >
              <div className="p-5 md:p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    {/* Button Preview */}
                    <div className={`w-12 h-12 rounded-xl ${link.buttonColor} flex items-center justify-center shadow-lg`}>
                      <IconComp className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-base font-extrabold text-brand-dark">{link.name}</h3>
                        {link.isCustom && (
                          <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-brand-orange/10 text-brand-orange font-medium">커스텀</span>
                        )}
                      </div>
                      <span className="text-xs text-brand-gray/50 font-mono truncate max-w-[180px] block">{link.url}</span>
                    </div>
                  </div>

                  {/* Sort + Toggle */}
                  <div className="flex items-center gap-1">
                    <div className="flex flex-col">
                      <button onClick={() => moveLink(link.id, "up")} className="p-0.5 text-brand-gray/30 hover:text-brand-green"><ChevronUp className="w-4 h-4" /></button>
                      <button onClick={() => moveLink(link.id, "down")} className="p-0.5 text-brand-gray/30 hover:text-brand-green"><ChevronDown className="w-4 h-4" /></button>
                    </div>
                    <button
                      onClick={() => toggleActive(link.id)}
                      className={`p-2 rounded-xl transition-colors ${
                        link.active ? "bg-brand-green/10 text-brand-green" : "bg-brand-gray/10 text-brand-gray"
                      }`}
                      title={link.active ? "비활성화" : "활성화"}
                    >
                      {link.active ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Affiliate link */}
                <div className="flex items-center gap-2 mb-4 px-3 py-2 bg-brand-beige/50 rounded-xl">
                  <Link2 className="w-3.5 h-3.5 text-brand-gray/40 flex-shrink-0" />
                  <span className="text-xs text-brand-gray/60 font-mono truncate">
                    {link.affiliateLink || "제휴 링크 없음"}
                  </span>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-brand-gray/50">클릭: {link.clicks.toLocaleString()}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${link.active ? "bg-brand-green/10 text-brand-green" : "bg-brand-gray/10 text-brand-gray"}`}>
                      {link.active ? "활성" : "비활성"}
                    </span>
                  </div>
                  <div className="flex gap-1">
                    <a href={link.url} target="_blank" rel="noopener noreferrer" className="p-1.5 rounded-lg hover:bg-brand-beige text-brand-gray" title="링크 열기"><ExternalLink className="w-4 h-4" /></a>
                    <button onClick={() => setEditing({ ...link })} className="p-1.5 rounded-lg hover:bg-brand-beige text-brand-gray" title="수정"><Edit2 className="w-4 h-4" /></button>
                    <button onClick={() => setDeleteId(link.id)} className="p-1.5 rounded-lg hover:bg-red-50 text-brand-gray hover:text-red-500" title="삭제"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Edit Modal */}
      <AnimatePresence>
        {editing && (
          <MarketplaceModal
            link={editing}
            isNew={showNew}
            onSave={saveLink}
            onClose={() => { setEditing(null); setShowNew(false); }}
          />
        )}
      </AnimatePresence>

      {/* Delete Confirm */}
      <AnimatePresence>
        {deleteId && (
          <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 z-[300] bg-black/50 flex items-center justify-center p-4" onClick={()=>setDeleteId(null)}>
            <motion.div initial={{scale:0.95}} animate={{scale:1}} exit={{scale:0.95}} className="bg-white rounded-3xl p-8 max-w-sm w-full text-center" onClick={e=>e.stopPropagation()}>
              <Trash2 className="w-12 h-12 text-red-400 mx-auto mb-4" />
              <h3 className="text-xl font-extrabold text-brand-dark mb-2">링크 삭제</h3>
              <p className="text-sm text-brand-gray mb-6">이 마켓플레이스 링크를 삭제하시겠습니까?</p>
              <div className="flex gap-3">
                <button onClick={()=>setDeleteId(null)} className="flex-1 py-3 rounded-xl bg-brand-beige text-brand-dark font-semibold text-sm">취소</button>
                <button onClick={()=>deleteLink(deleteId!)} className="flex-1 py-3 rounded-xl bg-red-500 text-white font-semibold text-sm">삭제</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ── Modal ──────────────────────────────────── */
function MarketplaceModal({ link, isNew, onSave, onClose }: {
  link: Marketplace; isNew: boolean; onSave: (m: Marketplace) => void; onClose: () => void;
}) {
  const [m, setM] = useState<Marketplace>({ ...link });

  function update(field: string, value: string | boolean) { setM((prev) => ({ ...prev, [field]: value })); }

  const IconComp = PRESET_ICONS.find((i) => i.name === m.buttonIcon)?.icon || Globe;

  return (
    <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 z-[300] bg-black/50 flex items-start justify-center pt-12 pb-12 px-4 overflow-y-auto" onClick={onClose}>
      <motion.div initial={{scale:0.95, y:20}} animate={{scale:1, y:0}} exit={{scale:0.95, y:20}} className="bg-white rounded-3xl max-w-lg w-full shadow-2xl" onClick={e=>e.stopPropagation()}>
        <div className="flex items-center justify-between p-6 border-b border-brand-beige">
          <h2 className="text-xl font-extrabold text-brand-dark">{isNew ? "새 마켓플레이스 추가" : "마켓플레이스 수정"}</h2>
          <button onClick={onClose} className="p-2 rounded-xl hover:bg-brand-beige text-brand-gray"><X className="w-5 h-5" /></button>
        </div>

        <div className="p-6 space-y-5">
          {/* Live Button Preview */}
          <div className="bg-brand-beige/30 rounded-2xl p-5 text-center">
            <p className="text-xs text-brand-gray/50 mb-3 uppercase tracking-wider">버튼 미리보기</p>
            <div className={`inline-flex items-center gap-2 px-8 py-4 rounded-2xl text-base font-bold text-white shadow-lg ${m.buttonColor}`}>
              <IconComp className="w-5 h-5" />
              {m.name || "마켓플레이스"}
            </div>
          </div>

          {/* Name */}
          <div>
            <label className="block text-sm font-semibold text-brand-dark mb-1.5">플랫폼명</label>
            <input value={m.name} onChange={(e) => update("name", e.target.value)} className="w-full px-4 py-3 bg-brand-beige/50 rounded-xl text-sm outline-none border border-transparent focus:border-brand-green/30 focus:ring-4 focus:ring-brand-green/5 transition-all" placeholder="예: 쿠팡, 네이버, 마켓컬리..." />
          </div>

          {/* URL */}
          <div>
            <label className="block text-sm font-semibold text-brand-dark mb-1.5">구매 링크 URL</label>
            <input value={m.url} onChange={(e) => update("url", e.target.value)} className="w-full px-4 py-3 bg-brand-beige/50 rounded-xl text-sm outline-none border border-transparent focus:border-brand-green/30 focus:ring-4 focus:ring-brand-green/5 transition-all" placeholder="https://..." />
          </div>

          {/* Affiliate Link */}
          <div>
            <label className="block text-sm font-semibold text-brand-dark mb-1.5 flex items-center gap-1.5">
              <Link2 className="w-3.5 h-3.5 text-brand-orange" />
              제휴사 링크 (Affiliate)
            </label>
            <input value={m.affiliateLink} onChange={(e) => update("affiliateLink", e.target.value)} className="w-full px-4 py-3 bg-brand-beige/50 rounded-xl text-sm outline-none border border-transparent focus:border-brand-green/30 focus:ring-4 focus:ring-brand-green/5 transition-all" placeholder="https://link.coupang.com/affiliate/..." />
            <p className="text-[11px] text-brand-gray/40 mt-1">제휴 마케팅 링크가 있다면 입력하세요.</p>
          </div>

          {/* Button Icon */}
          <div>
            <label className="block text-sm font-semibold text-brand-dark mb-3">버튼 아이콘</label>
            <div className="flex gap-2 flex-wrap">
              {PRESET_ICONS.map((ico) => {
                const I = ico.icon;
                return (
                  <button
                    key={ico.name}
                    onClick={() => update("buttonIcon", ico.name)}
                    className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                      m.buttonIcon === ico.name
                        ? "bg-brand-green text-white shadow-md shadow-brand-green/20 scale-110"
                        : "bg-brand-beige/50 text-brand-gray/50 hover:bg-brand-beige"
                    }`}
                    title={ico.name}
                  >
                    <I className="w-5 h-5" />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Button Color */}
          <div>
            <label className="block text-sm font-semibold text-brand-dark mb-3">버튼 색상</label>
            <div className="flex gap-2 flex-wrap">
              {PRESET_COLORS.map((col) => (
                <button
                  key={col.value}
                  onClick={() => update("buttonColor", col.value)}
                  className={`relative w-10 h-10 rounded-xl ${col.value} transition-all ${
                    m.buttonColor === col.value ? "ring-4 ring-offset-2 ring-brand-green/30 scale-110" : "hover:scale-105"
                  }`}
                  title={col.name}
                >
                  {m.buttonColor === col.value && (
                    <span className="absolute inset-0 flex items-center justify-center text-white text-xs font-bold">✓</span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Active toggle */}
          <div className="flex items-center justify-between py-2">
            <span className="text-sm font-semibold text-brand-dark">활성화 상태</span>
            <button
              onClick={() => update("active", !m.active)}
              className={`relative w-12 h-7 rounded-full transition-colors ${m.active ? "bg-brand-green" : "bg-brand-gray/30"}`}
            >
              <div className={`absolute top-1 w-5 h-5 rounded-full bg-white shadow transition-transform ${m.active ? "translate-x-6" : "translate-x-1"}`} />
            </button>
          </div>
        </div>

        <div className="border-t border-brand-beige p-6 flex gap-3">
          <button onClick={onClose} className="flex-1 py-3 rounded-xl bg-brand-beige text-brand-dark font-semibold text-sm">취소</button>
          <button onClick={() => onSave(m)} className="flex-1 py-3 rounded-xl bg-brand-green text-white font-bold text-sm hover:bg-brand-dark-green transition-colors shadow-lg shadow-brand-green/20 flex items-center justify-center gap-2">
            <Save className="w-4 h-4" /> {isNew ? "추가" : "저장"}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
