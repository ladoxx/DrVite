"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus, Edit2, Trash2, Search, Award, Upload, X, Save, Image,
  ChevronUp, ChevronDown, Eye
} from "lucide-react";

/* ── types ─────────────────────────────────── */
interface Certificate {
  id: string; title: string; description: string; issuer: string;
  category: string; date: string; image: string; sortOrder: number;
}

const CATEGORIES = ["식품 안전", "품질 경영", "비건 인증", "친환경", "수출 인증"];

const INITIAL_CERTS: Certificate[] = [
  { id:"1", title:"HACCP 인증서", description:"사료 제조 전 과정에 대한 위해요소 중점 관리 기준 인증", issuer:"한국식품안전관리인증원", category:"식품 안전", date:"2024.03.15", image:"", sortOrder:1 },
  { id:"2", title:"ISO 22000:2018", description:"식품 안전 경영 시스템 국제 표준 인증", issuer:"국제표준화기구", category:"식품 안전", date:"2024.01.20", image:"", sortOrder:2 },
  { id:"3", title:"Vegan Certified", description:"동물성 원료 및 동물 실험 미사용 공식 인증", issuer:"비건 소사이어티", category:"비건 인증", date:"2024.06.01", image:"", sortOrder:3 },
  { id:"4", title:"Non-GMO Project", description:"유전자 변형 생물체 미포함 검증", issuer:"Non-GMO Project", category:"친환경", date:"2024.04.10", image:"", sortOrder:4 },
  { id:"5", title:"ISO 9001:2015", description:"품질 경영 시스템 국제 표준 인증", issuer:"국제표준화기구", category:"품질 경영", date:"2024.02.28", image:"", sortOrder:5 },
  { id:"6", title:"USDA Organic", description:"미국 농무부 유기농 인증", issuer:"미국 농무부", category:"친환경", date:"2024.05.12", image:"", sortOrder:6 },
  { id:"7", title:"한국 비건 인증", description:"국내 비건 인증 기관 공식 인증서", issuer:"한국비건인증원", category:"비건 인증", date:"2024.07.01", image:"", sortOrder:7 },
  { id:"8", title:"GMP 우수 제조", description:"우수 제조 관리 기준 인증", issuer:"식품의약품안전처", category:"품질 경영", date:"2024.03.01", image:"", sortOrder:8 },
  { id:"9", title:"EU Organic", description:"유럽 연합 유기농 인증", issuer:"EU Organic", category:"수출 인증", date:"2024.08.20", image:"", sortOrder:9 },
  { id:"10", title:"FSSC 22000", description:"GFSI 승인 최상위 식품 안전 인증", issuer:"Foundation FSSC", category:"식품 안전", date:"2024.04.25", image:"", sortOrder:10 },
  { id:"11", title:"Cruelty Free", description:"동물 실험 없는 제품 개발 인증", issuer:"Leaping Bunny", category:"비건 인증", date:"2024.06.15", image:"", sortOrder:11 },
  { id:"12", title:"탄소 발자국 인증", description:"전 생애 주기 탄소 배출량 공식 인증", issuer:"한국환경산업기술원", category:"친환경", date:"2024.09.01", image:"", sortOrder:12 },
];

function emptyCert(): Certificate {
  return {
    id: crypto.randomUUID(),
    title: "", description: "", issuer: "", category: "식품 안전",
    date: "", image: "", sortOrder: 0,
  };
}

/* ── main ──────────────────────────────────── */
export default function AdminCertificatesPage() {
  const [certs, setCerts] = useState<Certificate[]>(INITIAL_CERTS);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("전체");
  const [editing, setEditing] = useState<Certificate | null>(null);
  const [showNew, setShowNew] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const filtered = certs.filter((c) => {
    const matchCat = filter === "전체" || c.category === filter;
    const q = search.toLowerCase();
    const matchSearch = !q || c.title.toLowerCase().includes(q) || c.issuer.toLowerCase().includes(q) || c.description.toLowerCase().includes(q);
    return matchCat && matchSearch;
  }).sort((a, b) => a.sortOrder - b.sortOrder);

  function saveCert(c: Certificate) {
    const exists = certs.find((x) => x.id === c.id);
    setCerts(exists ? certs.map((x) => x.id === c.id ? c : x) : [...certs, { ...c, sortOrder: certs.length + 1 }]);
    setEditing(null); setShowNew(false);
  }

  function deleteCert(id: string) {
    setCerts(certs.filter((c) => c.id !== id));
    setDeleteId(null);
  }

  function moveCert(id: string, dir: "up" | "down") {
    const sorted = [...certs].sort((a,b)=>a.sortOrder-b.sortOrder);
    const idx = sorted.findIndex((c)=>c.id===id);
    if (dir==="up" && idx>0) { [sorted[idx], sorted[idx-1]] = [sorted[idx-1], sorted[idx]]; }
    if (dir==="down" && idx<sorted.length-1) { [sorted[idx], sorted[idx+1]] = [sorted[idx+1], sorted[idx]]; }
    setCerts(sorted.map((c,i)=>({...c, sortOrder: i+1})));
  }

  function openEdit(c: Certificate) { setEditing({ ...c }); }
  function openNew() { setEditing(emptyCert()); setShowNew(true); }

  return (
    <div>
      <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-brand-dark">인증서 관리</h1>
          <p className="text-sm text-brand-gray mt-1">이미지 업로드, 미리보기, 정렬, 카테고리 관리</p>
        </div>
        <button onClick={openNew} className="flex items-center gap-2 px-5 py-3 bg-brand-green text-white rounded-xl text-sm font-bold hover:bg-brand-dark-green transition-colors shadow-lg shadow-brand-green/20">
          <Upload className="w-4 h-4" /> 인증서 추가
        </button>
      </div>

      {/* Search + Filter */}
      <div className="flex flex-wrap items-center gap-3 mb-4">
        <div className="relative max-w-xs flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-gray/40" />
          <input placeholder="인증서명, 발급기관 검색..." value={search} onChange={(e)=>setSearch(e.target.value)} className="w-full pl-10 pr-3 py-2.5 bg-white rounded-xl text-sm outline-none border border-brand-beige focus:border-brand-green/30" />
        </div>
        <span className="text-xs text-brand-gray">{filtered.length}개</span>
      </div>

      <div className="flex gap-2 flex-wrap mb-6">
        {["전체", ...CATEGORIES].map((c) => (
          <button key={c} onClick={()=>setFilter(c)} className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${filter===c?"bg-brand-green text-white shadow-sm":"bg-white text-brand-gray hover:bg-brand-beige"}`}>{c}</button>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-brand-beige text-left">
                {["순서","이미지","인증서명","발급기관","카테고리","발급일",""].map((h)=>(
                  <th key={h} className="px-4 py-3 text-xs font-semibold text-brand-gray uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => (
                <tr key={c.id} className="border-b border-brand-beige/60 hover:bg-brand-beige/20 transition-colors">
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-0.5">
                      <button onClick={()=>moveCert(c.id,"up")} className="p-0.5 text-brand-gray/30 hover:text-brand-green"><ChevronUp className="w-4 h-4" /></button>
                      <span className="text-xs font-bold text-brand-gray/50 w-6 text-center">{c.sortOrder}</span>
                      <button onClick={()=>moveCert(c.id,"down")} className="p-0.5 text-brand-gray/30 hover:text-brand-green"><ChevronDown className="w-4 h-4" /></button>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="w-12 h-12 rounded-lg bg-brand-beige/50 flex items-center justify-center">
                      {c.image ? (
                        <img src={c.image} alt={c.title} className="w-full h-full object-cover rounded-lg" />
                      ) : (
                        <Award className="w-5 h-5 text-brand-gray/30" />
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="text-sm font-semibold text-brand-dark">{c.title}</div>
                    <div className="text-xs text-brand-gray/50 mt-0.5 line-clamp-1">{c.description}</div>
                  </td>
                  <td className="px-4 py-4 text-sm text-brand-gray">{c.issuer}</td>
                  <td className="px-4 py-4"><span className="text-xs px-2 py-1 rounded-full bg-brand-beige text-brand-gray font-medium">{c.category}</span></td>
                  <td className="px-4 py-4 text-sm text-brand-gray">{c.date}</td>
                  <td className="px-4 py-4">
                    <div className="flex gap-1">
                      <button onClick={()=>openEdit(c)} className="p-1.5 rounded-lg hover:bg-brand-beige text-brand-gray"><Edit2 className="w-4 h-4" /></button>
                      <button onClick={()=>setDeleteId(c.id)} className="p-1.5 rounded-lg hover:bg-red-50 text-brand-gray hover:text-red-500"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Edit Modal ─────────────────────── */}
      <AnimatePresence>
        {(editing) && (
          <CertModal
            cert={editing}
            isNew={showNew}
            onSave={saveCert}
            onClose={() => { setEditing(null); setShowNew(false); }}
          />
        )}
      </AnimatePresence>

      {/* ── Delete Confirm ─────────────────── */}
      <AnimatePresence>
        {deleteId && (
          <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 z-[300] bg-black/50 flex items-center justify-center p-4" onClick={()=>setDeleteId(null)}>
            <motion.div initial={{scale:0.95}} animate={{scale:1}} exit={{scale:0.95}} className="bg-white rounded-3xl p-8 max-w-sm w-full text-center" onClick={e=>e.stopPropagation()}>
              <Trash2 className="w-12 h-12 text-red-400 mx-auto mb-4" />
              <h3 className="text-xl font-extrabold text-brand-dark mb-2">인증서 삭제</h3>
              <p className="text-sm text-brand-gray mb-6">정말 삭제하시겠습니까?</p>
              <div className="flex gap-3">
                <button onClick={()=>setDeleteId(null)} className="flex-1 py-3 rounded-xl bg-brand-beige text-brand-dark font-semibold text-sm hover:bg-brand-beige/80">취소</button>
                <button onClick={()=>deleteCert(deleteId!)} className="flex-1 py-3 rounded-xl bg-red-500 text-white font-semibold text-sm hover:bg-red-600">삭제</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ── Cert Modal ────────────────────────────── */
function CertModal({ cert, isNew, onSave, onClose }: {
  cert: Certificate; isNew: boolean; onSave: (c: Certificate) => void; onClose: () => void;
}) {
  const [c, setC] = useState<Certificate>({ ...cert });

  function update(field: string, value: string) { setC((prev) => ({ ...prev, [field]: value })); }

  const previewColor = c.category === "식품 안전" ? "from-emerald-500 to-teal-600" :
    c.category === "품질 경영" ? "from-violet-500 to-purple-600" :
    c.category === "비건 인증" ? "from-green-500 to-lime-600" :
    c.category === "친환경" ? "from-amber-500 to-orange-600" :
    "from-cyan-500 to-blue-600";

  return (
    <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 z-[300] bg-black/50 flex items-start justify-center pt-12 pb-12 px-4 overflow-y-auto" onClick={onClose}>
      <motion.div initial={{scale:0.95, y:20}} animate={{scale:1, y:0}} exit={{scale:0.95, y:20}} className="bg-white rounded-3xl max-w-lg w-full shadow-2xl" onClick={e=>e.stopPropagation()}>
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-brand-beige">
          <h2 className="text-xl font-extrabold text-brand-dark">{isNew ? "새 인증서 추가" : "인증서 수정"}</h2>
          <button onClick={onClose} className="p-2 rounded-xl hover:bg-brand-beige text-brand-gray"><X className="w-5 h-5" /></button>
        </div>

        <div className="p-6 space-y-5">
          {/* Image upload + preview */}
          <div>
            <label className="block text-sm font-semibold text-brand-dark mb-2">인증서 이미지</label>
            <div className="flex gap-4">
              {/* Preview */}
              <div className={`w-28 h-28 rounded-2xl bg-gradient-to-br ${previewColor} flex items-center justify-center flex-shrink-0 shadow-lg overflow-hidden`}>
                {c.image ? (
                  <img src={c.image} alt="preview" className="w-full h-full object-cover" />
                ) : (
                  <Award className="w-10 h-10 text-white/30" />
                )}
              </div>
              <div className="flex-1 space-y-2">
                <input
                  value={c.image}
                  onChange={(e) => update("image", e.target.value)}
                  className="w-full px-4 py-3 bg-brand-beige/50 rounded-xl text-sm text-brand-dark border border-transparent focus:border-brand-green/30 focus:ring-4 focus:ring-brand-green/5 outline-none transition-all"
                  placeholder="이미지 URL 입력"
                />
                <div className="flex items-center gap-2 px-3 py-2 bg-brand-orange/5 rounded-xl text-xs text-brand-gray">
                  <Upload className="w-3.5 h-3.5 text-brand-orange" />
                  URL 입력 또는 (추후) 드래그 앤 드롭 업로드
                </div>
              </div>
            </div>
          </div>

          {/* Title */}
          <div>
            <label className="block text-sm font-semibold text-brand-dark mb-1.5">인증서명</label>
            <input value={c.title} onChange={(e) => update("title", e.target.value)} className="w-full px-4 py-3 bg-brand-beige/50 rounded-xl text-sm text-brand-dark border border-transparent focus:border-brand-green/30 focus:ring-4 focus:ring-brand-green/5 outline-none transition-all" placeholder="예: HACCP 인증서" />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-semibold text-brand-dark mb-1.5">설명</label>
            <textarea value={c.description} onChange={(e) => update("description", e.target.value)} rows={3} className="w-full px-4 py-3 bg-brand-beige/50 rounded-xl text-sm text-brand-dark border border-transparent focus:border-brand-green/30 focus:ring-4 focus:ring-brand-green/5 outline-none transition-all resize-none" placeholder="인증서에 대한 설명을 입력하세요" />
          </div>

          {/* Category & Issue Date */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-brand-dark mb-1.5">카테고리</label>
              <select value={c.category} onChange={(e) => update("category", e.target.value)} className="w-full px-4 py-3 bg-brand-beige/50 rounded-xl text-sm text-brand-dark border border-transparent focus:border-brand-green/30 focus:ring-4 focus:ring-brand-green/5 outline-none transition-all">
                {CATEGORIES.map((cat) => (<option key={cat} value={cat}>{cat}</option>))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-brand-dark mb-1.5">발급일</label>
              <input type="date" value={c.date.replace(/\./g, "-")} onChange={(e) => update("date", e.target.value.replace(/-/g, "."))} className="w-full px-4 py-3 bg-brand-beige/50 rounded-xl text-sm text-brand-dark border border-transparent focus:border-brand-green/30 focus:ring-4 focus:ring-brand-green/5 outline-none transition-all" />
            </div>
          </div>

          {/* Issuer */}
          <div>
            <label className="block text-sm font-semibold text-brand-dark mb-1.5">발급기관</label>
            <input value={c.issuer} onChange={(e) => update("issuer", e.target.value)} className="w-full px-4 py-3 bg-brand-beige/50 rounded-xl text-sm text-brand-dark border border-transparent focus:border-brand-green/30 focus:ring-4 focus:ring-brand-green/5 outline-none transition-all" placeholder="예: 한국식품안전관리인증원" />
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-brand-beige p-6 flex gap-3">
          <button onClick={onClose} className="flex-1 py-3 rounded-xl bg-brand-beige text-brand-dark font-semibold text-sm hover:bg-brand-beige/80">취소</button>
          <button onClick={() => onSave(c)} className="flex-1 py-3 rounded-xl bg-brand-green text-white font-bold text-sm hover:bg-brand-dark-green transition-colors shadow-lg shadow-brand-green/20 flex items-center justify-center gap-2">
            <Save className="w-4 h-4" /> {isNew ? "추가" : "저장"}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
