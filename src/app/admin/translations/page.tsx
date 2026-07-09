"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
  Search, Save, Globe, AlertCircle, CheckCircle2, Filter,
  Languages, ArrowRight, RotateCcw, Clock, User, Eye, X
} from "lucide-react";
import koMessages from "../../../../messages/ko.json";
import enMessages from "../../../../messages/en.json";

type MsgKey = string;
type TranslationEntry = { key: string; ko: string; en: string; section: string };

function getNestedValue(obj: any, path: string): string {
  const result = path.split(".").reduce((cur, key) => cur?.[key], obj);
  return typeof result === "string" ? result : "";
}

function flattenMessages(obj: Record<string, any>, prefix = ""): TranslationEntry[] {
  const entries: TranslationEntry[] = [];
  for (const [key, value] of Object.entries(obj)) {
    const fullKey = prefix ? `${prefix}.${key}` : key;
    if (typeof value === "string") {
      const enVal = getNestedValue(enMessages, fullKey);
      entries.push({
        key: fullKey,
        ko: value,
        en: typeof enVal === "string" ? enVal : "",
        section: prefix.split(".")[0] || key,
      });
    } else if (typeof value === "object" && value !== null && !Array.isArray(value)) {
      entries.push(...flattenMessages(value as Record<string, any>, fullKey));
    }
  }
  return entries;
}

const entries = flattenMessages(koMessages);

const SECTIONS = ["all", ...Array.from(new Set(entries.map((e) => e.section)))];

export default function AdminTranslationsPage() {
  const [search, setSearch] = useState("");
  const [section, setSection] = useState("all");
  const [filter, setFilter] = useState<"all" | "missing" | "draft">("all");
  const [edited, setEdited] = useState<Record<string, string>>({});
  const [previewKey, setPreviewKey] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  const filtered = useMemo(() => {
    return entries.filter((e) => {
      if (section !== "all" && e.section !== section) return false;
      if (search && !e.key.toLowerCase().includes(search.toLowerCase()) && !e.ko.includes(search) && !e.en.includes(search)) return false;
      if (filter === "missing" && e.en.trim()) return false;
      return true;
    });
  }, [search, section, filter]);

  function handleEdit(key: string, value: string) {
    setEdited((prev) => ({ ...prev, [key]: value }));
  }

  function handleSave() {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  const missingCount = entries.filter((e) => !e.en.trim()).length;
  const totalCount = entries.length;
  const translatedCount = totalCount - missingCount;

  return (
    <div>
      <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-brand-dark">번역 관리자</h1>
          <p className="text-sm text-brand-gray mt-1">한국어 ↔ 영어 번역 편집 및 관리</p>
        </div>
        <button
          onClick={handleSave}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all shadow-lg ${
            saved ? "bg-brand-green/10 text-brand-green" : "bg-brand-green text-white hover:bg-brand-dark-green shadow-brand-green/20"
          }`}
        >
          {saved ? <><CheckCircle2 className="w-4 h-4" /> 저장됨</> : <><Save className="w-4 h-4" /> 모든 번역 저장</>}
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        {[
          { label: "전체 항목", value: totalCount, icon: Languages, color: "bg-blue-50 text-blue-600" },
          { label: "번역 완료", value: translatedCount, icon: CheckCircle2, color: "bg-green-50 text-green-600" },
          { label: "미번역", value: missingCount, icon: AlertCircle, color: "bg-orange-50 text-orange-600" },
          { label: "번역률", value: `${Math.round((translatedCount / totalCount) * 100)}%`, icon: Globe, color: "bg-purple-50 text-purple-600" },
        ].map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="bg-white rounded-2xl p-4 shadow-sm text-center">
              <Icon className={`w-6 h-6 mx-auto mb-2 ${s.color.split(" ")[1]}`} />
              <div className="text-2xl font-extrabold text-brand-dark">{s.value}</div>
              <div className="text-xs text-brand-gray mt-0.5">{s.label}</div>
            </div>
          );
        })}
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 mb-4 flex-wrap">
        <div className="relative flex-1 min-w-[200px] max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-gray/40" />
          <input
            placeholder="키 또는 번역 검색..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-8 py-2.5 bg-white rounded-xl text-sm outline-none border border-brand-beige focus:border-brand-green/30"
          />
          {search && <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-gray/40"><X className="w-3.5 h-3.5" /></button>}
        </div>
        <select value={section} onChange={(e) => setSection(e.target.value)} className="px-4 py-2.5 bg-white rounded-xl text-sm border border-brand-beige outline-none">
          <option value="all">모든 섹션</option>
          {SECTIONS.filter((s) => s !== "all").map((s) => (<option key={s} value={s}>{s}</option>))}
        </select>
        <div className="flex gap-1 bg-white rounded-xl p-1 border border-brand-beige">
          {([
            { key: "all" as const, label: "전체" },
            { key: "missing" as const, label: "미번역" },
            { key: "draft" as const, label: "수정중" },
          ]).map((f) => (
            <button key={f.key} onClick={() => setFilter(f.key)} className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${filter === f.key ? "bg-brand-green text-white" : "text-brand-gray hover:text-brand-dark"}`}>{f.label}</button>
          ))}
        </div>
      </div>

      {/* Translation Table */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto max-h-[70vh] overflow-y-auto">
          <table className="w-full">
            <thead className="sticky top-0 bg-white z-10">
              <tr className="border-b border-brand-beige text-left">
                <th className="px-4 py-3 text-xs font-semibold text-brand-gray uppercase w-[25%]">키 (Key)</th>
                <th className="px-4 py-3 text-xs font-semibold text-brand-gray uppercase w-[35%]">🇰🇷 한국어</th>
                <th className="px-4 py-3 text-xs font-semibold text-brand-gray uppercase w-[35%]">🇺🇸 English</th>
                <th className="px-4 py-3 text-xs font-semibold text-brand-gray uppercase w-[5%]"></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((entry) => {
                const enValue = edited[entry.key] !== undefined ? edited[entry.key] : entry.en;
                const isMissing = !enValue.trim();
                const isEdited = edited[entry.key] !== undefined;
                return (
                  <tr key={entry.key} className={`border-b border-brand-beige/50 hover:bg-brand-beige/20 transition-colors ${isMissing ? "bg-orange-50/30" : ""}`}>
                    <td className="px-4 py-3">
                      <span className="text-xs font-mono text-brand-gray/60">{entry.key}</span>
                      <span className="text-[10px] text-brand-gray/30 ml-1">({entry.section})</span>
                    </td>
                    <td className="px-4 py-3 text-sm text-brand-dark">{entry.ko}</td>
                    <td className="px-4 py-3">
                      <input
                        value={enValue}
                        onChange={(e) => handleEdit(entry.key, e.target.value)}
                        className={`w-full px-3 py-2 rounded-lg text-sm outline-none border transition-all ${
                          isMissing ? "border-orange-200 bg-orange-50/50 focus:border-orange-400" :
                          isEdited ? "border-brand-green/30 bg-brand-green/5 focus:border-brand-green" :
                          "border-transparent bg-brand-beige/30 focus:border-brand-green/30"
                        }`}
                        placeholder="번역 입력..."
                      />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1">
                        {isMissing && <AlertCircle className="w-4 h-4 text-orange-400" />}
                        {isEdited && <div className="w-2 h-2 rounded-full bg-brand-green" />}
                        <button onClick={() => setPreviewKey(entry.key === previewKey ? null : entry.key)} className="p-1 rounded hover:bg-brand-beige text-brand-gray/30 hover:text-brand-gray"><Eye className="w-3.5 h-3.5" /></button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Preview Modal */}
      {previewKey && (() => {
        const entry = entries.find((e) => e.key === previewKey);
        if (!entry) return null;
        return (
          <div className="fixed inset-0 z-[300] bg-black/50 flex items-center justify-center p-4" onClick={() => setPreviewKey(null)}>
            <div className="bg-white rounded-3xl p-8 max-w-md w-full" onClick={(e) => e.stopPropagation()}>
              <h3 className="text-lg font-extrabold text-brand-dark mb-4 flex items-center gap-2"><Eye className="w-5 h-5 text-brand-green" />미리보기</h3>
              <div className="text-xs font-mono text-brand-gray/40 mb-4">{entry.key}</div>
              <div className="space-y-3 mb-6">
                <div className="bg-brand-beige/30 rounded-xl p-4">
                  <div className="text-[10px] uppercase text-brand-gray/40 mb-1">🇰🇷 한국어</div>
                  <div className="text-sm text-brand-dark">{entry.ko}</div>
                </div>
                <div className="flex items-center justify-center"><ArrowRight className="w-5 h-5 text-brand-green/30" /></div>
                <div className="bg-brand-green/5 rounded-xl p-4">
                  <div className="text-[10px] uppercase text-brand-gray/40 mb-1">🇺🇸 English</div>
                  <div className="text-sm text-brand-dark">{edited[entry.key] || entry.en || "(미번역)"}</div>
                </div>
              </div>
              <button onClick={() => setPreviewKey(null)} className="w-full py-3 bg-brand-beige rounded-xl text-sm font-semibold">닫기</button>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
