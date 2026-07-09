"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Upload, Image, Trash2, Search, X, Plus, Folder, FolderOpen, Tag,
  Zap, HardDrive, CheckCircle2, AlertCircle, Download, Copy
} from "lucide-react";

/* ── types ─────────────────────────────────── */
interface MediaItem {
  id: string; name: string; size: string; dimensions: string;
  format: string; optimized: boolean; folder: string; tags: string[]; uploaded: string;
}

const FOLDERS = ["전체", "제품 이미지", "인증서", "공장 갤러리", "원료", "기타"];

const INITIAL_MEDIA: MediaItem[] = [
  { id:"1", name:"hero-product.png", size:"1.2MB", dimensions:"1200×1600", format:"PNG", optimized:true, folder:"제품 이미지", tags:["hero","제품"], uploaded:"2024.07.01" },
  { id:"2", name:"haccp-cert.jpg", size:"856KB", dimensions:"2000×1500", format:"JPEG", optimized:true, folder:"인증서", tags:["haccp","인증"], uploaded:"2024.06.15" },
  { id:"3", name:"iso22000-cert.jpg", size:"920KB", dimensions:"2000×1500", format:"JPEG", optimized:false, folder:"인증서", tags:["iso","인증"], uploaded:"2024.06.15" },
  { id:"4", name:"factory-line-01.jpg", size:"2.1MB", dimensions:"4000×3000", format:"JPEG", optimized:false, folder:"공장 갤러리", tags:["공장","생산라인"], uploaded:"2024.07.05" },
  { id:"5", name:"ingredient-pea.jpg", size:"1.5MB", dimensions:"2400×1800", format:"JPEG", optimized:true, folder:"원료", tags:["완두콩","원료"], uploaded:"2024.06.28" },
  { id:"6", name:"packaging-mockup.png", size:"3.4MB", dimensions:"3000×3000", format:"PNG", optimized:false, folder:"제품 이미지", tags:["패키지","목업"], uploaded:"2024.07.08" },
  { id:"7", name:"front-package.jpg", size:"1.8MB", dimensions:"2400×2400", format:"JPEG", optimized:true, folder:"제품 이미지", tags:["제품","정면"], uploaded:"2024.07.09" },
  { id:"8", name:"vegan-cert.jpg", size:"780KB", dimensions:"1600×1200", format:"JPEG", optimized:true, folder:"인증서", tags:["비건","인증"], uploaded:"2024.06.20" },
  { id:"9", name:"sweet-potato.jpg", size:"2.4MB", dimensions:"3000×2000", format:"JPEG", optimized:false, folder:"원료", tags:["고구마","원료"], uploaded:"2024.06.28" },
  { id:"10", name:"team-photo.jpg", size:"3.1MB", dimensions:"4000×2667", format:"JPEG", optimized:false, folder:"기타", tags:["팀","R&D"], uploaded:"2024.07.03" },
];

/* ── helpers ───────────────────────────────── */
const FORMAT_COLORS: Record<string, string> = {
  PNG: "bg-blue-50 text-blue-600",
  JPEG: "bg-amber-50 text-amber-600",
  WEBP: "bg-green-50 text-green-600",
};

function formatBytes(kb: string): string { return kb; }

/* ── main ──────────────────────────────────── */
export default function AdminMediaPage() {
  const [media, setMedia] = useState<MediaItem[]>(INITIAL_MEDIA);
  const [search, setSearch] = useState("");
  const [activeFolder, setActiveFolder] = useState("전체");
  const [selected, setSelected] = useState<string[]>([]);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [toast, setToast] = useState<string | null>(null);

  const filtered = media.filter((m) => {
    const matchFolder = activeFolder === "전체" || m.folder === activeFolder;
    const q = search.toLowerCase();
    const matchSearch = !q || m.name.toLowerCase().includes(q) || m.tags.some((t) => t.toLowerCase().includes(q));
    return matchFolder && matchSearch;
  });

  function handleUpload(files: FileList | null) {
    if (!files || files.length === 0) return;
    const uploaded = new Date().toISOString().slice(0, 10).replace(/-/g, ".");
    const newItems: MediaItem[] = Array.from(files).map((file, i) => ({
      id: crypto.randomUUID(),
      name: file.name,
      size: `${(file.size / 1024 / 1024).toFixed(1)}MB`,
      dimensions: "—×—",
      format: file.name.split(".").pop()?.toUpperCase() || "UNKNOWN",
      optimized: false,
      folder: activeFolder === "전체" ? "기타" : activeFolder,
      tags: [],
      uploaded,
    }));
    setMedia([...newItems, ...media]);
    showToast(`${files.length}개 파일 업로드 완료`);
  }

  function deleteMedia(id: string) {
    setMedia(media.filter((m) => m.id !== id));
    setSelected(selected.filter((s) => s !== id));
    setDeleteId(null);
    showToast("파일이 삭제되었습니다");
  }

  function deleteSelected() {
    setMedia(media.filter((m) => !selected.includes(m.id)));
    setSelected([]);
    showToast(`${selected.length}개 파일 삭제 완료`);
  }

  function toggleSelect(id: string) {
    setSelected((prev) => prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]);
  }

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  }

  function optimizeItem(id: string) {
    setMedia(media.map((m) => m.id === id ? { ...m, optimized: true, size: (parseFloat(m.size) * 0.6).toFixed(1) + "MB" } : m));
    showToast("이미지 최적화 완료 (약 40% 용량 감소)");
  }

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-brand-dark">미디어 관리자</h1>
          <p className="text-sm text-brand-gray mt-1">이미지 업로드, 폴더, 태그, 최적화 관리</p>
        </div>
        <div className="flex gap-2">
          {selected.length > 0 && (
            <button onClick={deleteSelected} className="flex items-center gap-2 px-4 py-3 bg-red-50 text-red-600 rounded-xl text-sm font-bold hover:bg-red-100 transition-colors">
              <Trash2 className="w-4 h-4" /> {selected.length}개 삭제
            </button>
          )}
          <button onClick={() => fileInputRef.current?.click()} className="flex items-center gap-2 px-5 py-3 bg-brand-green text-white rounded-xl text-sm font-bold hover:bg-brand-dark-green transition-colors shadow-lg shadow-brand-green/20">
            <Upload className="w-4 h-4" /> 업로드
          </button>
          <input ref={fileInputRef} type="file" accept="image/*" multiple className="hidden" onChange={(e) => { handleUpload(e.target.files); e.target.value = ""; }} />
        </div>
      </div>

      <div className="flex gap-6">
        {/* Sidebar — Folders */}
        <div className="hidden lg:block w-56 flex-shrink-0">
          <div className="bg-white rounded-2xl p-4 shadow-sm sticky top-24">
            <h3 className="text-xs font-semibold text-brand-gray uppercase tracking-wider mb-3">폴더</h3>
            <nav className="space-y-0.5">
              {FOLDERS.map((folder) => {
                const Icon = activeFolder === folder ? FolderOpen : Folder;
                const count = folder === "전체" ? media.length : media.filter((m) => m.folder === folder).length;
                return (
                  <button
                    key={folder}
                    onClick={() => { setActiveFolder(folder); setSelected([]); }}
                    className={`w-full flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-all ${
                      activeFolder === folder
                        ? "bg-brand-green/10 text-brand-green"
                        : "text-brand-gray hover:bg-brand-beige hover:text-brand-dark"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="flex-1 text-left">{folder}</span>
                    <span className="text-xs opacity-50">{count}</span>
                  </button>
                );
              })}
            </nav>

            <button className="w-full flex items-center gap-2 px-3 py-2 mt-3 rounded-xl text-sm font-medium text-brand-gray/50 hover:text-brand-green transition-colors">
              <Plus className="w-4 h-4" /> 새 폴더
            </button>
          </div>
        </div>

        {/* Main content */}
        <div className="flex-1 min-w-0">
          {/* Search bar */}
          <div className="flex items-center gap-3 mb-4 flex-wrap">
            <div className="relative flex-1 min-w-[200px] max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-gray/40" />
              <input
                placeholder="파일명 또는 태그 검색..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-8 py-2.5 bg-white rounded-xl text-sm outline-none border border-brand-beige focus:border-brand-green/30"
              />
              {search && (
                <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-gray/40"><X className="w-3.5 h-3.5" /></button>
              )}
            </div>
            <span className="text-xs text-brand-gray">{filtered.length}개 파일</span>
            {/* Mobile folder selector */}
            <select value={activeFolder} onChange={(e) => setActiveFolder(e.target.value)} className="lg:hidden px-3 py-2 bg-white rounded-xl text-xs text-brand-dark border border-brand-beige">
              {FOLDERS.map((f) => (<option key={f} value={f}>{f}</option>))}
            </select>
          </div>

          {/* Drag & Drop Upload Zone */}
          <div
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => { e.preventDefault(); setIsDragging(false); handleUpload(e.dataTransfer.files); }}
            className={`border-2 border-dashed rounded-2xl p-6 mb-6 text-center transition-all cursor-pointer bg-white ${
              isDragging ? "border-brand-green bg-brand-green/5 scale-[1.01]" : "border-brand-beige hover:border-brand-green/30"
            }`}
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload className={`w-8 h-8 mx-auto mb-2 transition-colors ${isDragging ? "text-brand-green" : "text-brand-gray/30"}`} />
            <p className="text-sm text-brand-gray mb-1">이미지를 드래그하거나 클릭하여 업로드</p>
            <p className="text-xs text-brand-gray/50">PNG, JPG, WEBP, AVIF — 최대 20MB</p>
          </div>

          {/* Media Grid */}
          {filtered.length === 0 ? (
            <div className="text-center py-16">
              <Image className="w-12 h-12 text-brand-gray/20 mx-auto mb-3" />
              <p className="text-sm text-brand-gray">파일이 없습니다</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-3">
              {filtered.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className={`group bg-white rounded-xl shadow-sm overflow-hidden transition-all cursor-pointer ${
                    selected.includes(item.id) ? "ring-2 ring-brand-green" : "hover:shadow-md"
                  }`}
                  onClick={() => toggleSelect(item.id)}
                >
                  {/* Thumbnail */}
                  <div className="aspect-[4/3] bg-brand-beige/30 flex items-center justify-center relative overflow-hidden">
                    <Image className="w-10 h-10 text-brand-gray/20 group-hover:scale-110 transition-transform" />
                    {/* Selection check */}
                    {selected.includes(item.id) && (
                      <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-brand-green flex items-center justify-center">
                        <CheckCircle2 className="w-4 h-4 text-white" />
                      </div>
                    )}
                    {/* Optimized badge */}
                    {item.optimized && (
                      <div className="absolute bottom-2 left-2 flex items-center gap-1 bg-black/60 backdrop-blur-sm rounded-lg px-1.5 py-0.5 text-[10px] text-white">
                        <Zap className="w-3 h-3 text-yellow-400" />
                        최적화됨
                      </div>
                    )}
                  </div>

                  {/* Info */}
                  <div className="p-3">
                    <p className="text-xs font-semibold text-brand-dark truncate mb-1">{item.name}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] text-brand-gray/50">{item.size} · {item.dimensions}</span>
                      <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${FORMAT_COLORS[item.format] || "bg-gray-50 text-gray-500"}`}>
                        {item.format}
                      </span>
                    </div>
                    {/* Tags */}
                    {item.tags.length > 0 && (
                      <div className="flex gap-1 mt-2 flex-wrap">
                        {item.tags.map((tag) => (
                          <span key={tag} className="text-[10px] px-1.5 py-0.5 rounded-md bg-brand-beige text-brand-gray/60">{tag}</span>
                        ))}
                      </div>
                    )}
                    {/* Actions */}
                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-brand-beige/50 opacity-0 group-hover:opacity-100 transition-opacity">
                      {!item.optimized && (
                        <button onClick={(e) => { e.stopPropagation(); optimizeItem(item.id); }} className="text-[10px] text-brand-orange font-medium hover:text-brand-orange/80 flex items-center gap-1">
                          <Zap className="w-3 h-3" /> 최적화
                        </button>
                      )}
                      {item.optimized && <span />}
                      <div className="flex gap-0.5">
                        <button onClick={(e) => { e.stopPropagation(); navigator.clipboard.writeText(item.name); showToast("이름 복사됨"); }} className="p-1 rounded-md hover:bg-brand-beige text-brand-gray/30"><Copy className="w-3.5 h-3.5" /></button>
                        <button onClick={(e) => { e.stopPropagation(); setDeleteId(item.id); }} className="p-1 rounded-md hover:bg-red-50 text-brand-gray/30 hover:text-red-500"><Trash2 className="w-3.5 h-3.5" /></button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Delete Confirmation */}
      <AnimatePresence>
        {deleteId && (
          <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 z-[300] bg-black/50 flex items-center justify-center p-4" onClick={()=>setDeleteId(null)}>
            <motion.div initial={{scale:0.95}} animate={{scale:1}} exit={{scale:0.95}} className="bg-white rounded-3xl p-8 max-w-sm w-full text-center" onClick={e=>e.stopPropagation()}>
              <Trash2 className="w-12 h-12 text-red-400 mx-auto mb-4" />
              <h3 className="text-xl font-extrabold text-brand-dark mb-2">파일 삭제</h3>
              <p className="text-sm text-brand-gray mb-6">이 파일을 정말 삭제하시겠습니까?</p>
              <div className="flex gap-3">
                <button onClick={()=>setDeleteId(null)} className="flex-1 py-3 rounded-xl bg-brand-beige text-brand-dark font-semibold text-sm">취소</button>
                <button onClick={()=>deleteMedia(deleteId!)} className="flex-1 py-3 rounded-xl bg-red-500 text-white font-semibold text-sm">삭제</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div initial={{opacity:0, y:40}} animate={{opacity:1, y:0}} exit={{opacity:0, y:40}} className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[400] bg-brand-dark text-white px-6 py-3 rounded-2xl text-sm font-medium shadow-2xl flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-brand-green" />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
