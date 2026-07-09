"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Save, Plus, Trash2, Upload, Image, Heart, Building2, Camera, X, Edit2,
  CheckCircle2, RefreshCw, GripVertical, ExternalLink
} from "lucide-react";
import {
  getImpactData, saveWelfareOrg, getShelters, saveShelter, deleteShelter,
  addShelterImage, deleteShelterImage, getGallery, addGalleryImage,
  deleteGalleryImage, saveImpactSettings, seedImpactData
} from "@/lib/impact-actions";

type Tab = "org" | "shelters" | "gallery" | "settings";

export default function AdminImpactPage() {
  const [tab, setTab] = useState<Tab>("org");
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState(false);
  const [seeding, setSeeding] = useState(false);

  const load = useCallback(async () => {
    const d = await getImpactData();
    setData(d);
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  async function handleSeed() {
    setSeeding(true);
    const r = await seedImpactData();
    if (r.seeded) await load();
    setSeeding(false);
  }

  function showSaved() { setSaved(true); setTimeout(() => setSaved(false), 2000); }

  if (loading) return <div className="flex items-center justify-center py-32"><RefreshCw className="w-8 h-8 text-brand-green animate-spin" /></div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-brand-dark">Our Impact 관리</h1>
          <p className="text-sm text-brand-gray mt-1">복지 단체, 보호소, 갤러리, 메시지 관리</p>
        </div>
        <div className="flex gap-2">
          <button onClick={handleSeed} disabled={seeding} className="flex items-center gap-2 px-4 py-2.5 bg-brand-beige rounded-xl text-sm font-medium hover:bg-brand-beige/80 disabled:opacity-50 transition-all">
            <RefreshCw className={`w-4 h-4 ${seeding ? "animate-spin" : ""}`} /> {seeding ? "시딩 중..." : "데이터 생성"}
          </button>
        </div>
      </div>

      <div className="flex gap-1 bg-white rounded-2xl p-1.5 shadow-sm mb-6 overflow-x-auto">
        {[
          { key: "org" as Tab, label: "복지 단체", icon: Building2 },
          { key: "shelters" as Tab, label: "보호소", icon: Heart },
          { key: "gallery" as Tab, label: "갤러리", icon: Camera },
          { key: "settings" as Tab, label: "설정", icon: Save },
        ].map(t => { const Icon = t.icon; return (
          <button key={t.key} onClick={() => setTab(t.key)} className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${tab === t.key ? "bg-brand-green text-white shadow-md" : "text-brand-gray hover:text-brand-dark hover:bg-brand-beige/50"}`}><Icon className="w-4 h-4" />{t.label}</button>
        );})}
      </div>

      {/* Org Tab */}
      {tab === "org" && <OrgEditor org={data?.org} onSave={async (d) => { await saveWelfareOrg(d); await load(); showSaved(); }} />}

      {/* Shelters Tab */}
      {tab === "shelters" && <SheltersEditor shelters={data?.shelters || []} onSave={async (d) => { await saveShelter(d); await load(); showSaved(); }} onDelete={async (id) => { await deleteShelter(id); await load(); }} onAddImage={async (sId, url, cap) => { await addShelterImage(sId, url, cap); await load(); }} onDeleteImage={async (id) => { await deleteShelterImage(id); await load(); }} />}

      {/* Gallery Tab */}
      {tab === "gallery" && <GalleryEditor gallery={data?.gallery || []} onAdd={async (url, cap) => { await addGalleryImage(url, cap); await load(); }} onDelete={async (id) => { await deleteGalleryImage(id); await load(); }} />}

      {/* Settings Tab */}
      {tab === "settings" && <SettingsEditor settings={data?.settings} onSave={async (d) => { await saveImpactSettings(d); await load(); showSaved(); }} />}

      {/* Toast */}
      <AnimatePresence>
        {saved && <motion.div initial={{opacity:0,y:40}} animate={{opacity:1,y:0}} exit={{opacity:0,y:40}} className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-brand-dark text-white px-6 py-3 rounded-2xl text-sm font-medium shadow-2xl flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-brand-green" />저장되었습니다</motion.div>}
      </AnimatePresence>
    </div>
  );
}

/* ── Org Editor ──────────────────────────── */
function OrgEditor({ org, onSave }: { org: any; onSave: (d: any) => void }) {
  const [form, setForm] = useState({ name: org?.name || "", description: org?.description || "", logo: org?.logo || "", coverImage: org?.coverImage || "", website: org?.website || "", published: org?.published ?? true });
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm space-y-4 max-w-2xl">
      <h3 className="text-lg font-bold text-brand-dark flex items-center gap-2"><Building2 className="w-5 h-5 text-brand-green" />동물 복지 단체</h3>
      {[
        { label: "단체명", key: "name" },
        { label: "설명", key: "description", textarea: true },
        { label: "로고 URL", key: "logo" },
        { label: "커버 이미지 URL", key: "coverImage" },
        { label: "웹사이트 URL", key: "website" },
      ].map(f => (
        <div key={f.key}><label className="block text-sm font-semibold text-brand-dark mb-1.5">{f.label}</label>
          {f.textarea ? <textarea value={(form as any)[f.key]} onChange={e => setForm({...form, [f.key]: e.target.value})} rows={3} className="w-full px-4 py-3 bg-brand-beige/50 rounded-xl text-sm outline-none border border-transparent focus:border-brand-green/30 transition-all resize-none" /> :
            <input value={(form as any)[f.key]} onChange={e => setForm({...form, [f.key]: e.target.value})} className="w-full px-4 py-3 bg-brand-beige/50 rounded-xl text-sm outline-none border border-transparent focus:border-brand-green/30 transition-all" />}
        </div>
      ))}
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.published} onChange={e => setForm({...form, published: e.target.checked})} className="accent-brand-green" />게시됨</label>
      <button onClick={() => onSave(form)} className="flex items-center gap-2 px-6 py-3 bg-brand-green text-white rounded-xl text-sm font-bold hover:bg-brand-dark-green transition-colors shadow-lg"><Save className="w-4 h-4" />저장</button>
    </div>
  );
}

/* ── Shelters Editor ────────────────────── */
function SheltersEditor({ shelters, onSave, onDelete, onAddImage, onDeleteImage }: { shelters: any[]; onSave: (d: any) => void; onDelete: (id: string) => void; onAddImage: (sId: string, url: string, cap: string) => void; onDeleteImage: (id: string) => void }) {
  const [editing, setEditing] = useState<any>(null);
  const [imgUrl, setImgUrl] = useState("");
  const [imgCap, setImgCap] = useState("");
  return (
    <div className="space-y-4">
      <button onClick={() => setEditing({ name: "", location: "", description: "", coverImage: "", published: true })} className="flex items-center gap-2 px-5 py-3 bg-brand-green text-white rounded-xl text-sm font-bold hover:bg-brand-dark-green transition-colors shadow-lg"><Plus className="w-4 h-4" />보호소 추가</button>
      <div className="grid md:grid-cols-2 gap-4">
        {shelters.map((s: any) => (
          <div key={s.id} className="bg-white rounded-2xl p-5 shadow-sm">
            <div className="flex items-start justify-between mb-2">
              <div><h4 className="text-base font-bold text-brand-dark">{s.name}</h4><p className="text-xs text-brand-gray">{s.location}</p></div>
              <div className="flex gap-1">
                <button onClick={() => setEditing({...s})} className="p-1.5 rounded-lg hover:bg-brand-beige text-brand-gray"><Edit2 className="w-4 h-4" /></button>
                <button onClick={() => onDelete(s.id)} className="p-1.5 rounded-lg hover:bg-red-50 text-brand-gray hover:text-red-500"><Trash2 className="w-4 h-4" /></button>
              </div>
            </div>
            <p className="text-sm text-brand-gray mb-3">{s.description}</p>
            {s.images?.length > 0 && (
              <div className="flex gap-2 flex-wrap mb-3">
                {s.images.map((img: any) => (
                  <div key={img.id} className="relative w-16 h-16 rounded-lg bg-brand-beige/30 flex items-center justify-center group/img">
                    {img.url ? <img src={img.url} alt="" className="w-full h-full object-cover rounded-lg" /> : <Image className="w-5 h-5 text-brand-gray/20" />}
                    <button onClick={() => onDeleteImage(img.id)} className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-500 text-white flex items-center justify-center opacity-0 group-hover/img:opacity-100 transition-opacity"><X className="w-3 h-3" /></button>
                  </div>
                ))}
              </div>
            )}
            <div className="flex gap-2">
              <input value={imgUrl} onChange={e => setImgUrl(e.target.value)} placeholder="이미지 URL" className="flex-1 px-3 py-1.5 bg-brand-beige/50 rounded-lg text-xs outline-none" />
              <button onClick={() => { if (imgUrl) { onAddImage(s.id, imgUrl, imgCap); setImgUrl(""); setImgCap(""); } }} className="px-3 py-1.5 bg-brand-green text-white rounded-lg text-xs font-bold"><Plus className="w-3 h-3" /></button>
            </div>
          </div>
        ))}
      </div>
      <AnimatePresence>
        {editing && (
          <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 z-[300] bg-black/50 flex items-center justify-center p-4" onClick={() => setEditing(null)}>
            <motion.div initial={{scale:.95}} animate={{scale:1}} exit={{scale:.95}} className="bg-white rounded-3xl p-6 max-w-md w-full space-y-4" onClick={e => e.stopPropagation()}>
              <h3 className="text-lg font-bold text-brand-dark">{editing.id ? "보호소 수정" : "새 보호소"}</h3>
              {[
                { label: "이름", key: "name" },
                { label: "위치", key: "location" },
                { label: "설명", key: "description", textarea: true },
                { label: "커버 이미지 URL", key: "coverImage" },
              ].map(f => (
                <div key={f.key}><label className="block text-xs font-semibold text-brand-dark mb-1">{f.label}</label>
                  {f.textarea ? <textarea value={editing[f.key]} onChange={e => setEditing({...editing, [f.key]: e.target.value})} rows={2} className="w-full px-3 py-2 bg-brand-beige/50 rounded-xl text-sm outline-none resize-none" /> :
                    <input value={editing[f.key]} onChange={e => setEditing({...editing, [f.key]: e.target.value})} className="w-full px-3 py-2 bg-brand-beige/50 rounded-xl text-sm outline-none" />}
                </div>
              ))}
              <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={editing.published} onChange={e => setEditing({...editing, published: e.target.checked})} className="accent-brand-green" />게시됨</label>
              <div className="flex gap-2">
                <button onClick={() => setEditing(null)} className="flex-1 py-2.5 bg-brand-beige rounded-xl text-sm font-semibold">취소</button>
                <button onClick={() => { onSave(editing); setEditing(null); }} className="flex-1 py-2.5 bg-brand-green text-white rounded-xl text-sm font-bold"><Save className="w-4 h-4 inline mr-1" />저장</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ── Gallery Editor ─────────────────────── */
function GalleryEditor({ gallery, onAdd, onDelete }: { gallery: any[]; onAdd: (url: string, caption: string) => void; onDelete: (id: string) => void }) {
  const [url, setUrl] = useState("");
  const [caption, setCaption] = useState("");
  return (
    <div className="space-y-4">
      <div className="flex gap-2 max-w-xl">
        <input value={url} onChange={e => setUrl(e.target.value)} placeholder="이미지 URL" className="flex-1 px-4 py-3 bg-white rounded-xl text-sm outline-none border border-brand-beige" />
        <input value={caption} onChange={e => setCaption(e.target.value)} placeholder="설명" className="w-40 px-4 py-3 bg-white rounded-xl text-sm outline-none border border-brand-beige" />
        <button onClick={() => { if (url) { onAdd(url, caption); setUrl(""); setCaption(""); } }} className="px-5 py-3 bg-brand-green text-white rounded-xl text-sm font-bold hover:bg-brand-dark-green transition-colors"><Plus className="w-4 h-4" /></button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {gallery.map((img: any) => (
          <div key={img.id} className="group relative bg-white rounded-2xl overflow-hidden shadow-sm">
            <div className="aspect-[4/3] bg-brand-beige/30 flex items-center justify-center">
              {img.url ? <img src={img.url} alt={img.caption} className="w-full h-full object-cover" /> : <Image className="w-8 h-8 text-brand-gray/20" />}
            </div>
            <div className="p-2 flex items-center justify-between">
              <span className="text-xs text-brand-gray truncate">{img.caption || `#${img.sortOrder}`}</span>
              <button onClick={() => onDelete(img.id)} className="p-1 text-brand-gray/30 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"><Trash2 className="w-3.5 h-3.5" /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Settings Editor ────────────────────── */
function SettingsEditor({ settings, onSave }: { settings: any; onSave: (d: any) => void }) {
  const [form, setForm] = useState({
    heroTitle: settings?.heroTitle || "Our Impact",
    heroSubtitle: settings?.heroSubtitle || "",
    supportMessage: settings?.supportMessage || "",
    published: settings?.published ?? true,
  });
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm space-y-4 max-w-2xl">
      <h3 className="text-lg font-bold text-brand-dark">설정</h3>
      {[
        { label: "Hero 제목", key: "heroTitle" },
        { label: "Hero 설명", key: "heroSubtitle", textarea: true },
        { label: "서포트 메시지", key: "supportMessage", textarea: true },
      ].map(f => (
        <div key={f.key}><label className="block text-sm font-semibold text-brand-dark mb-1.5">{f.label}</label>
          {f.textarea ? <textarea value={(form as any)[f.key]} onChange={e => setForm({...form, [f.key]: e.target.value})} rows={3} className="w-full px-4 py-3 bg-brand-beige/50 rounded-xl text-sm outline-none border border-transparent focus:border-brand-green/30 transition-all resize-none" /> :
            <input value={(form as any)[f.key]} onChange={e => setForm({...form, [f.key]: e.target.value})} className="w-full px-4 py-3 bg-brand-beige/50 rounded-xl text-sm outline-none border border-transparent focus:border-brand-green/30 transition-all" />}
        </div>
      ))}
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.published} onChange={e => setForm({...form, published: e.target.checked})} className="accent-brand-green" />게시됨</label>
      <button onClick={() => onSave(form)} className="flex items-center gap-2 px-6 py-3 bg-brand-green text-white rounded-xl text-sm font-bold hover:bg-brand-dark-green transition-colors shadow-lg"><Save className="w-4 h-4" />저장</button>
    </div>
  );
}
