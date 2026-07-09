"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus, Edit2, Trash2, Search, Package, X, Save, Upload, Image,
  GripVertical, ChevronUp, ChevronDown, Eye, EyeOff, Link2, CheckCircle2, AlertCircle,
  Leaf, PieChart, Store
} from "lucide-react";

/* ── types ─────────────────────────────────── */
interface ProductImage { id: string; url: string; label: string; order: number }
interface Ingredient { name: string; percentage: string }
interface NutritionRow { nutrient: string; per100g: string; perServing: string }
interface MarketplaceLink { name: string; url: string }
interface Product {
  id: string; name: string; subtitle: string; description: string;
  weight: string; price: string; status: "판매중" | "품절" | "숨김";
  images: ProductImage[];
  ingredients: Ingredient[];
  nutrition: NutritionRow[];
  marketplaceLinks: MarketplaceLink[];
  updated: string;
}

/* ── initial data ──────────────────────────── */
const INITIAL_PRODUCTS: Product[] = [
  {
    id: "1", name: "네이처독 오리지널", subtitle: "식물성 프리미엄 도그푸드",
    description: "100% 식물성 원료로 만든 프리미엄 비건 도그푸드입니다.",
    weight: "2kg / 5kg / 10kg", price: "35,000원 (2kg)", status: "판매중",
    images: [
      { id: "img1", url: "/product-front.jpg", label: "제품 정면", order: 1 },
      { id: "img2", url: "/product-back.jpg", label: "제품 후면", order: 2 },
    ],
    ingredients: [
      { name: "완두콩 단백질", percentage: "35%" },
      { name: "현미 & 귀리", percentage: "30%" },
      { name: "아마씨", percentage: "10%" },
      { name: "블루베리 & 크랜베리", percentage: "5%" },
      { name: "고구마 & 당근", percentage: "15%" },
      { name: "해바라기씨 오일", percentage: "5%" },
    ],
    nutrition: [
      { nutrient: "조단백질", per100g: "28%", perServing: "22.4g" },
      { nutrient: "조지방", per100g: "14%", perServing: "11.2g" },
      { nutrient: "조섬유", per100g: "4.5%", perServing: "3.6g" },
    ],
    marketplaceLinks: [
      { name: "쿠팡", url: "https://coupang.com/..." },
      { name: "네이버", url: "https://smartstore.naver.com/..." },
    ],
    updated: "2024.07.01",
  },
];

const STATUS_OPTIONS = ["판매중", "품절", "숨김"] as const;

/* ── empty product ─────────────────────────── */
function emptyProduct(): Product {
  return {
    id: crypto.randomUUID(),
    name: "", subtitle: "", description: "", weight: "", price: "",
    status: "판매중",
    images: [],
    ingredients: [],
    nutrition: [],
    marketplaceLinks: [],
    updated: new Date().toISOString().slice(0, 10).replace(/-/g, "."),
  };
}

/* ── main component ────────────────────────── */
export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState<Product | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [showNew, setShowNew] = useState(false);

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  function saveProduct(p: Product) {
    const exists = products.find((x) => x.id === p.id);
    const updated = exists
      ? products.map((x) => (x.id === p.id ? { ...p, updated: new Date().toISOString().slice(0, 10).replace(/-/g, ".") } : x))
      : [...products, p];
    setProducts(updated);
    setEditing(null);
    setShowNew(false);
  }

  function deleteProduct(id: string) {
    setProducts(products.filter((p) => p.id !== id));
    setDeleteId(null);
  }

  function toggleStatus(id: string) {
    setProducts(products.map((p) => {
      if (p.id !== id) return p;
      const next = p.status === "판매중" ? "숨김" as const : "판매중" as const;
      return { ...p, status: next };
    }));
  }

  function openEdit(p: Product) { setEditing({ ...p, images: [...p.images], ingredients: [...p.ingredients], nutrition: [...p.nutrition], marketplaceLinks: [...p.marketplaceLinks] }); }

  /* ── render ──────────────────────────────── */
  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-brand-dark">제품 관리</h1>
          <p className="text-sm text-brand-gray mt-1">제품 추가, 수정, 이미지, 성분, 영양정보, 마켓플레이스 링크 관리</p>
        </div>
        <button onClick={() => { setEditing(emptyProduct()); setShowNew(true); }} className="flex items-center gap-2 px-5 py-3 bg-brand-green text-white rounded-xl text-sm font-bold hover:bg-brand-dark-green transition-colors shadow-lg shadow-brand-green/20">
          <Plus className="w-4 h-4" /> 제품 추가
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="p-4 border-b border-brand-beige flex items-center gap-4 flex-wrap">
          <div className="relative max-w-xs flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-gray/40" />
            <input placeholder="제품 검색..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full pl-10 pr-3 py-2 bg-brand-beige/50 rounded-lg text-sm outline-none" />
          </div>
          <span className="text-xs text-brand-gray">{filtered.length}개 제품</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-brand-beige text-left">
                {["제품명","중량","가격","이미지","상태","수정일",""].map((h)=>(
                  <th key={h} className="px-5 py-3 text-xs font-semibold text-brand-gray uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.id} className="border-b border-brand-beige/60 hover:bg-brand-beige/20 transition-colors">
                  <td className="px-5 py-4 text-sm font-semibold text-brand-dark">{p.name}</td>
                  <td className="px-5 py-4 text-sm text-brand-gray">{p.weight}</td>
                  <td className="px-5 py-4 text-sm text-brand-gray">{p.price}</td>
                  <td className="px-5 py-4 text-sm text-brand-gray">{p.images.length}장</td>
                  <td className="px-5 py-4">
                    <button onClick={() => toggleStatus(p.id)} className={`text-xs px-2 py-1 rounded-full font-medium flex items-center gap-1 ${
                      p.status === "판매중" ? "bg-brand-green/10 text-brand-green" :
                      p.status === "품절" ? "bg-brand-orange/10 text-brand-orange" :
                      "bg-brand-gray/10 text-brand-gray"
                    }`}>
                      {p.status === "판매중" ? <Eye className="w-3 h-3" /> : p.status === "품절" ? <AlertCircle className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                      {p.status}
                    </button>
                  </td>
                  <td className="px-5 py-4 text-sm text-brand-gray">{p.updated}</td>
                  <td className="px-5 py-4">
                    <div className="flex gap-1">
                      <button onClick={() => openEdit(p)} className="p-1.5 rounded-lg hover:bg-brand-beige text-brand-gray" title="수정"><Edit2 className="w-4 h-4" /></button>
                      <button onClick={() => setDeleteId(p.id)} className="p-1.5 rounded-lg hover:bg-red-50 text-brand-gray hover:text-red-500" title="삭제"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Edit / Add Modal ─────────────────── */}
      <AnimatePresence>
        {(editing || showNew) && editing && (
          <ProductModal
            product={editing}
            isNew={showNew}
            onSave={saveProduct}
            onClose={() => { setEditing(null); setShowNew(false); }}
          />
        )}
      </AnimatePresence>

      {/* ── Delete Confirm ──────────────────── */}
      <AnimatePresence>
        {deleteId && (
          <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 z-[300] bg-black/50 flex items-center justify-center p-4" onClick={()=>setDeleteId(null)}>
            <motion.div initial={{scale:0.95}} animate={{scale:1}} exit={{scale:0.95}} className="bg-white rounded-3xl p-8 max-w-sm w-full text-center" onClick={e=>e.stopPropagation()}>
              <Trash2 className="w-12 h-12 text-red-400 mx-auto mb-4" />
              <h3 className="text-xl font-extrabold text-brand-dark mb-2">제품 삭제</h3>
              <p className="text-sm text-brand-gray mb-6">정말 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.</p>
              <div className="flex gap-3">
                <button onClick={()=>setDeleteId(null)} className="flex-1 py-3 rounded-xl bg-brand-beige text-brand-dark font-semibold text-sm hover:bg-brand-beige/80 transition-colors">취소</button>
                <button onClick={()=>deleteProduct(deleteId!)} className="flex-1 py-3 rounded-xl bg-red-500 text-white font-semibold text-sm hover:bg-red-600 transition-colors">삭제</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ── Product Modal Component ───────────────── */
function ProductModal({ product, isNew, onSave, onClose }: {
  product: Product; isNew: boolean; onSave: (p: Product) => void; onClose: () => void;
}) {
  const [p, setP] = useState<Product>({ ...product });
  const [tab, setTab] = useState<"basic"|"images"|"ingredients"|"nutrition"|"marketplace">("basic");

  const TABS = [
    { key: "basic" as const, label: "기본 정보", icon: Package },
    { key: "images" as const, label: `이미지 (${p.images.length})`, icon: Image },
    { key: "ingredients" as const, label: `원료 (${p.ingredients.length})`, icon: Leaf },
    { key: "nutrition" as const, label: "영양 정보", icon: PieChart },
    { key: "marketplace" as const, label: `마켓플레이스 (${p.marketplaceLinks.length})`, icon: Store },
  ];

  function update(field: string, value: unknown) { setP((prev) => ({ ...prev, [field]: value })); }

  /* image helpers */
  function addImage() { update("images", [...p.images, { id: crypto.randomUUID(), url: "", label: "", order: p.images.length + 1 }]); }
  function updateImage(id: string, field: string, value: string) {
    update("images", p.images.map((img) => (img.id === id ? { ...img, [field]: value } : img)));
  }
  function removeImage(id: string) { update("images", p.images.filter((img) => img.id !== id)); }
  function moveImage(id: string, dir: "up" | "down") {
    const imgs = [...p.images];
    const idx = imgs.findIndex((i) => i.id === id);
    if (dir === "up" && idx > 0) { [imgs[idx], imgs[idx - 1]] = [imgs[idx - 1], imgs[idx]]; }
    if (dir === "down" && idx < imgs.length - 1) { [imgs[idx], imgs[idx + 1]] = [imgs[idx + 1], imgs[idx]]; }
    update("images", imgs.map((img, i) => ({ ...img, order: i + 1 })));
  }

  /* ingredient helpers */
  function addIngredient() { update("ingredients", [...p.ingredients, { name: "", percentage: "" }]); }
  function updateIngredient(idx: number, field: string, value: string) {
    const list = [...p.ingredients];
    list[idx] = { ...list[idx], [field]: value };
    update("ingredients", list);
  }
  function removeIngredient(idx: number) { update("ingredients", p.ingredients.filter((_, i) => i !== idx)); }

  /* nutrition helpers */
  function addNutrition() { update("nutrition", [...p.nutrition, { nutrient: "", per100g: "", perServing: "" }]); }
  function updateNutrition(idx: number, field: string, value: string) {
    const list = [...p.nutrition];
    list[idx] = { ...list[idx], [field]: value };
    update("nutrition", list);
  }
  function removeNutrition(idx: number) { update("nutrition", p.nutrition.filter((_, i) => i !== idx)); }

  /* marketplace helpers */
  function addLink() { update("marketplaceLinks", [...p.marketplaceLinks, { name: "", url: "" }]); }
  function updateLink(idx: number, field: string, value: string) {
    const list = [...p.marketplaceLinks];
    list[idx] = { ...list[idx], [field]: value };
    update("marketplaceLinks", list);
  }
  function removeLink(idx: number) { update("marketplaceLinks", p.marketplaceLinks.filter((_, i) => i !== idx)); }

  return (
    <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 z-[300] bg-black/50 flex items-start justify-center pt-12 pb-12 px-4 overflow-y-auto" onClick={onClose}>
      <motion.div initial={{scale:0.95, y:20}} animate={{scale:1, y:0}} exit={{scale:0.95, y:20}} className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl max-h-full overflow-y-auto" onClick={e=>e.stopPropagation()}>
        {/* Modal header */}
        <div className="sticky top-0 bg-white z-10 flex items-center justify-between p-6 border-b border-brand-beige rounded-t-3xl">
          <h2 className="text-xl font-extrabold text-brand-dark">{isNew ? "새 제품 추가" : "제품 수정"}</h2>
          <button onClick={onClose} className="p-2 rounded-xl hover:bg-brand-beige text-brand-gray"><X className="w-5 h-5" /></button>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 px-6 pt-4 border-b border-brand-beige overflow-x-auto">
          {TABS.map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className={`flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold whitespace-nowrap border-b-2 transition-all ${
                  tab === t.key ? "border-brand-green text-brand-green" : "border-transparent text-brand-gray hover:text-brand-dark"
                }`}
              >
                <Icon className="w-4 h-4" /> {t.label}
              </button>
            );
          })}
        </div>

        <div className="p-6 space-y-5">
          {/* BASIC INFO TAB */}
          {tab === "basic" && (
            <>
              <div>
                <label className="block text-sm font-semibold text-brand-dark mb-1.5">제품명</label>
                <input value={p.name} onChange={(e) => update("name", e.target.value)} className="w-full px-4 py-3 bg-brand-beige/50 rounded-xl text-sm text-brand-dark border border-transparent focus:border-brand-green/30 focus:ring-4 focus:ring-brand-green/5 outline-none transition-all" placeholder="예: 네이처독 오리지널" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-brand-dark mb-1.5">부제목</label>
                <input value={p.subtitle} onChange={(e) => update("subtitle", e.target.value)} className="w-full px-4 py-3 bg-brand-beige/50 rounded-xl text-sm text-brand-dark border border-transparent focus:border-brand-green/30 focus:ring-4 focus:ring-brand-green/5 outline-none transition-all" placeholder="예: 식물성 프리미엄 도그푸드" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-brand-dark mb-1.5">설명</label>
                <textarea value={p.description} onChange={(e) => update("description", e.target.value)} rows={3} className="w-full px-4 py-3 bg-brand-beige/50 rounded-xl text-sm text-brand-dark border border-transparent focus:border-brand-green/30 focus:ring-4 focus:ring-brand-green/5 outline-none transition-all resize-none" placeholder="제품 설명을 입력하세요" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-brand-dark mb-1.5">중량</label>
                  <input value={p.weight} onChange={(e) => update("weight", e.target.value)} className="w-full px-4 py-3 bg-brand-beige/50 rounded-xl text-sm text-brand-dark border border-transparent focus:border-brand-green/30 focus:ring-4 focus:ring-brand-green/5 outline-none transition-all" placeholder="예: 2kg / 5kg / 10kg" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-brand-dark mb-1.5">가격</label>
                  <input value={p.price} onChange={(e) => update("price", e.target.value)} className="w-full px-4 py-3 bg-brand-beige/50 rounded-xl text-sm text-brand-dark border border-transparent focus:border-brand-green/30 focus:ring-4 focus:ring-brand-green/5 outline-none transition-all" placeholder="예: 35,000원 (2kg)" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-brand-dark mb-1.5">상태</label>
                <select value={p.status} onChange={(e) => update("status", e.target.value)} className="w-full px-4 py-3 bg-brand-beige/50 rounded-xl text-sm text-brand-dark border border-transparent focus:border-brand-green/30 focus:ring-4 focus:ring-brand-green/5 outline-none transition-all">
                  {STATUS_OPTIONS.map((s) => (
                    <option key={s} value={s}>{s === "판매중" ? "🟢 판매중" : s === "품절" ? "🟠 품절" : "⚫ 숨김"}</option>
                  ))}
                </select>
              </div>
            </>
          )}

          {/* IMAGES TAB */}
          {tab === "images" && (
            <div className="space-y-3">
              {p.images.map((img) => (
                <div key={img.id} className="flex items-center gap-3 bg-brand-beige/30 rounded-xl p-3">
                  <div className="flex flex-col gap-0.5">
                    <button onClick={() => moveImage(img.id, "up")} className="p-1 text-brand-gray/40 hover:text-brand-green"><ChevronUp className="w-4 h-4" /></button>
                    <span className="text-[10px] text-brand-gray/30 text-center">{img.order}</span>
                    <button onClick={() => moveImage(img.id, "down")} className="p-1 text-brand-gray/40 hover:text-brand-green"><ChevronDown className="w-4 h-4" /></button>
                  </div>
                  <div className="w-12 h-12 rounded-lg bg-brand-beige flex items-center justify-center flex-shrink-0">
                    <Image className="w-5 h-5 text-brand-gray/30" />
                  </div>
                  <div className="flex-1 space-y-1.5">
                    <input value={img.url} onChange={(e) => updateImage(img.id, "url", e.target.value)} className="w-full px-3 py-2 bg-white rounded-lg text-xs text-brand-dark outline-none" placeholder="이미지 URL" />
                    <input value={img.label} onChange={(e) => updateImage(img.id, "label", e.target.value)} className="w-full px-3 py-2 bg-white rounded-lg text-xs text-brand-dark outline-none" placeholder="라벨 (예: 제품 정면)" />
                  </div>
                  <button onClick={() => removeImage(img.id)} className="p-2 text-brand-gray/30 hover:text-red-500 flex-shrink-0"><Trash2 className="w-4 h-4" /></button>
                </div>
              ))}
              <button onClick={addImage} className="w-full flex items-center justify-center gap-2 py-3 border-2 border-dashed border-brand-beige rounded-xl text-sm font-medium text-brand-gray/50 hover:text-brand-green hover:border-brand-green/30 transition-colors">
                <Plus className="w-4 h-4" /> 이미지 추가
              </button>
              <div className="flex items-center gap-2 px-3 py-2 bg-brand-orange/5 rounded-xl text-xs text-brand-gray">
                <Upload className="w-3.5 h-3.5 text-brand-orange" />
                드래그 앤 드롭 또는 URL 입력으로 이미지를 추가하세요. 위/아래 화살표로 순서를 정렬할 수 있습니다.
              </div>
            </div>
          )}

          {/* INGREDIENTS TAB */}
          {tab === "ingredients" && (
            <div className="space-y-3">
              {p.ingredients.map((ing, i) => (
                <div key={i} className="flex items-center gap-2 bg-brand-beige/30 rounded-xl p-3">
                  <span className="text-xs text-brand-gray/40 w-6 text-center">{i + 1}</span>
                  <input value={ing.name} onChange={(e) => updateIngredient(i, "name", e.target.value)} className="flex-1 px-3 py-2 bg-white rounded-lg text-xs text-brand-dark outline-none" placeholder="원료명" />
                  <input value={ing.percentage} onChange={(e) => updateIngredient(i, "percentage", e.target.value)} className="w-20 px-3 py-2 bg-white rounded-lg text-xs text-brand-dark outline-none" placeholder="%" />
                  <button onClick={() => removeIngredient(i)} className="p-1 text-brand-gray/30 hover:text-red-500"><Trash2 className="w-3.5 h-3.5" /></button>
                </div>
              ))}
              <button onClick={addIngredient} className="w-full flex items-center justify-center gap-2 py-3 border-2 border-dashed border-brand-beige rounded-xl text-sm font-medium text-brand-gray/50 hover:text-brand-green hover:border-brand-green/30 transition-colors">
                <Plus className="w-4 h-4" /> 원료 추가
              </button>
            </div>
          )}

          {/* NUTRITION TAB */}
          {tab === "nutrition" && (
            <div className="space-y-3">
              <div className="grid grid-cols-12 gap-2 px-3 text-[11px] font-semibold text-brand-gray/50 uppercase">
                <span className="col-span-4">영양 성분</span><span className="col-span-3">100g 당</span><span className="col-span-3">1일 급여량</span><span className="col-span-2"></span>
              </div>
              {p.nutrition.map((row, i) => (
                <div key={i} className="grid grid-cols-12 gap-2 items-center bg-brand-beige/30 rounded-xl p-3">
                  <input value={row.nutrient} onChange={(e) => updateNutrition(i, "nutrient", e.target.value)} className="col-span-4 px-2 py-2 bg-white rounded-lg text-xs text-brand-dark outline-none" placeholder="영양 성분명" />
                  <input value={row.per100g} onChange={(e) => updateNutrition(i, "per100g", e.target.value)} className="col-span-3 px-2 py-2 bg-white rounded-lg text-xs text-brand-dark outline-none" placeholder="100g 당" />
                  <input value={row.perServing} onChange={(e) => updateNutrition(i, "perServing", e.target.value)} className="col-span-3 px-2 py-2 bg-white rounded-lg text-xs text-brand-dark outline-none" placeholder="급여량" />
                  <button onClick={() => removeNutrition(i)} className="col-span-2 justify-self-center p-1 text-brand-gray/30 hover:text-red-500"><Trash2 className="w-3.5 h-3.5" /></button>
                </div>
              ))}
              <button onClick={addNutrition} className="w-full flex items-center justify-center gap-2 py-3 border-2 border-dashed border-brand-beige rounded-xl text-sm font-medium text-brand-gray/50 hover:text-brand-green hover:border-brand-green/30 transition-colors">
                <Plus className="w-4 h-4" /> 영양 정보 추가
              </button>
            </div>
          )}

          {/* MARKETPLACE TAB */}
          {tab === "marketplace" && (
            <div className="space-y-3">
              {p.marketplaceLinks.map((link, i) => (
                <div key={i} className="flex items-center gap-2 bg-brand-beige/30 rounded-xl p-3">
                  <Link2 className="w-4 h-4 text-brand-gray/30 flex-shrink-0" />
                  <input value={link.name} onChange={(e) => updateLink(i, "name", e.target.value)} className="w-32 px-3 py-2 bg-white rounded-lg text-xs text-brand-dark outline-none flex-shrink-0" placeholder="플랫폼명" />
                  <input value={link.url} onChange={(e) => updateLink(i, "url", e.target.value)} className="flex-1 px-3 py-2 bg-white rounded-lg text-xs text-brand-dark outline-none" placeholder="URL" />
                  <button onClick={() => removeLink(i)} className="p-1 text-brand-gray/30 hover:text-red-500"><Trash2 className="w-3.5 h-3.5" /></button>
                </div>
              ))}
              <button onClick={addLink} className="w-full flex items-center justify-center gap-2 py-3 border-2 border-dashed border-brand-beige rounded-xl text-sm font-medium text-brand-gray/50 hover:text-brand-green hover:border-brand-green/30 transition-colors">
                <Plus className="w-4 h-4" /> 마켓플레이스 링크 추가
              </button>
            </div>
          )}
        </div>

        {/* Footer buttons */}
        <div className="sticky bottom-0 bg-white border-t border-brand-beige p-6 flex gap-3 rounded-b-3xl">
          <button onClick={onClose} className="flex-1 py-3 rounded-xl bg-brand-beige text-brand-dark font-semibold text-sm hover:bg-brand-beige/80 transition-colors">취소</button>
          <button onClick={() => onSave(p)} className="flex-1 py-3 rounded-xl bg-brand-green text-white font-bold text-sm hover:bg-brand-dark-green transition-colors shadow-lg shadow-brand-green/20 flex items-center justify-center gap-2">
            <Save className="w-4 h-4" /> {isNew ? "제품 추가" : "저장"}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
