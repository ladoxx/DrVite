"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard, Columns3, List, Plus, Search, X, Save, RefreshCw,
  TrendingUp, Users, Package, DollarSign, Clock, CheckCircle2, AlertCircle,
  Phone, Mail, Globe, Building2, Tag, Calendar, MessageSquare, Paperclip,
  UserPlus, Bell, Download, FileText, Filter, ChevronDown, ArrowUpRight,
  GripVertical, MoreHorizontal, Eye, Send, Ban, Sparkles, ShoppingBag,
  Factory, Truck
} from "lucide-react";
import {
  getCRMStats, getInquiries, getInquiry, updateInquiryStatus,
  assignInquiry, addNote, seedCRMData, getStaff,
} from "@/lib/crm-actions";
import { PIPELINE_STAGES, type InquiryStatus } from "@/lib/crm-constants";

/* ── types ─────────────────────────────────── */
interface Inquiry {
  id: string; companyName: string; contactPerson: string; email: string;
  phone: string | null; country: string; website: string | null;
  businessType: string | null; interestedProduct: string | null;
  moq: string | null; requestedQty: string | null; packagingOption: string | null;
  privateLabel: boolean; oem: boolean; odm: boolean; targetMarket: string | null;
  message: string | null; attachments: string | null;
  priority: string; status: string; assignedToId: string | null;
  dueDate: string | null; tags: string | null; revenueEstimate: number | null;
  createdAt: string; updatedAt: string;
  assignedTo: { id: string; name: string; email: string } | null;
  activities?: any[]; notes?: any[]; quotations?: any[]; samples?: any[];
}

interface CRMStats {
  total: number; todayCount: number; monthCount: number;
  newCount: number; negotiating: number; samplesSent: number;
  quotationsSent: number; production: number; completed: number; cancelled: number;
  conversionRate: number; revenueEstimate: number;
}

/* ── helpers ───────────────────────────────── */
const PRIORITY_COLORS: Record<string, string> = {
  URGENT: "bg-red-100 text-red-700 border-red-300",
  HIGH: "bg-orange-100 text-orange-700 border-orange-300",
  MEDIUM: "bg-blue-100 text-blue-700 border-blue-300",
  LOW: "bg-gray-100 text-gray-600 border-gray-300",
};

const PRIORITY_LABELS: Record<string, string> = {
  URGENT: "긴급", HIGH: "높음", MEDIUM: "보통", LOW: "낮음",
};

const STATUS_ICONS: Record<string, string> = {
  NEW: "🟢", CONTACTED: "🟡", NEGOTIATING: "🟠", SAMPLE_SENT: "🔵",
  QUOTATION_SENT: "🟣", WAITING_CUSTOMER: "🟤", PRODUCTION: "⚙",
  SHIPPING: "🚚", COMPLETED: "✅", CANCELLED: "❌",
};

function formatKRW(v: number): string {
  if (v >= 1e8) return `${(v / 1e8).toFixed(1)}억원`;
  if (v >= 1e4) return `${Math.round(v / 1e4).toLocaleString()}만원`;
  return `${v.toLocaleString()}원`;
}

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}분 전`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}시간 전`;
  const days = Math.floor(hrs / 24);
  if (days < 30) return `${days}일 전`;
  return `${Math.floor(days / 30)}달 전`;
}

/* ── main component ────────────────────────── */
export default function CRMPage() {
  const [tab, setTab] = useState<"dashboard" | "pipeline" | "list">("dashboard");
  const [stats, setStats] = useState<CRMStats | null>(null);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [filterStatus, setFilterStatus] = useState<string>("");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Inquiry | null>(null);
  const [detailInquiry, setDetailInquiry] = useState<any>(null);
  const [noteText, setNoteText] = useState("");
  const [loading, setLoading] = useState(true);
  const [seeding, setSeeding] = useState(false);

  const loadData = useCallback(async () => {
    try {
      const [s, inqs] = await Promise.all([getCRMStats(), getInquiries()]);
      setStats(s); setInquiries(inqs as unknown as Inquiry[]);
    } catch (e) { console.error(e); }
    setLoading(false);
  }, []);

  useEffect(() => { loadData(); }, [loadData]);

  async function handleSeed() {
    setSeeding(true);
    const r = await seedCRMData();
    if (r.seeded) await loadData();
    setSeeding(false);
  }

  async function moveInquiry(id: string, status: InquiryStatus) {
    await updateInquiryStatus(id, status);
    await loadData();
  }

  async function handleAddNote() {
    if (!noteText.trim() || !detailInquiry) return;
    await addNote(detailInquiry.id, noteText);
    setNoteText("");
    const d = await getInquiry(detailInquiry.id);
    setDetailInquiry(d);
  }

  async function openDetail(id: string) {
    const d = await getInquiry(id);
    setDetailInquiry(d);
  }

  const filtered = inquiries.filter((inq) => {
    if (filterStatus && inq.status !== filterStatus) return false;
    if (search) {
      const q = search.toLowerCase();
      return inq.companyName.toLowerCase().includes(q) || inq.contactPerson.toLowerCase().includes(q) || inq.email.toLowerCase().includes(q) || (inq.country || "").toLowerCase().includes(q);
    }
    return true;
  });

  const inquiriesByStage = (status: string) => filtered.filter((inq) => inq.status === status);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-32">
        <RefreshCw className="w-8 h-8 text-brand-green animate-spin" />
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-brand-dark">B2B CRM</h1>
          <p className="text-sm text-brand-gray mt-1">OEM · Private Label 문의 관리 시스템</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <button onClick={handleSeed} disabled={seeding} className="flex items-center gap-2 px-4 py-2.5 bg-brand-beige rounded-xl text-sm font-medium text-brand-gray hover:bg-brand-beige/80 disabled:opacity-50 transition-all">
            <RefreshCw className={`w-4 h-4 ${seeding ? "animate-spin" : ""}`} />
            {seeding ? "시딩 중..." : "데이터 생성"}
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-brand-green text-white rounded-xl text-sm font-bold hover:bg-brand-dark-green transition-colors shadow-lg shadow-brand-green/20">
            <Download className="w-4 h-4" /> 내보내기
          </button>
        </div>
      </div>

      {/* Tab bar */}
      <div className="flex gap-1 bg-white rounded-2xl p-1.5 shadow-sm mb-6 overflow-x-auto">
        {([
          { key: "dashboard" as const, label: "대시보드", icon: LayoutDashboard },
          { key: "pipeline" as const, label: "파이프라인", icon: Columns3 },
          { key: "list" as const, label: "문의 목록", icon: List },
        ]).map((t) => {
          const Icon = t.icon;
          return (
            <button key={t.key} onClick={() => setTab(t.key)} className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${tab === t.key ? "bg-brand-green text-white shadow-md" : "text-brand-gray hover:text-brand-dark hover:bg-brand-beige/50"}`}><Icon className="w-4 h-4" />{t.label}</button>
          );
        })}
      </div>

      {/* ── DASHBOARD ─────────────────────── */}
      {tab === "dashboard" && stats && (
        <div className="space-y-6">
          {/* Stat cards */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              { label: "신규 문의", value: stats.newCount, icon: Bell, color: "bg-emerald-50 text-emerald-600" },
              { label: "협상/견적 중", value: stats.negotiating, icon: MessageSquare, color: "bg-amber-50 text-amber-600" },
              { label: "샘플 발송", value: stats.samplesSent, icon: Package, color: "bg-blue-50 text-blue-600" },
              { label: "생산 중", value: stats.production, icon: Factory, color: "bg-gray-100 text-gray-700" },
              { label: "완료", value: stats.completed, icon: CheckCircle2, color: "bg-green-50 text-green-600" },
              { label: "취소", value: stats.cancelled, icon: Ban, color: "bg-red-50 text-red-600" },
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

          {/* Metrics */}
          <div className="grid md:grid-cols-4 gap-4">
            {[
              { label: "오늘의 문의", value: `${stats.todayCount}건`, icon: Clock },
              { label: "이번 달", value: `${stats.monthCount}건`, icon: Calendar },
              { label: "전환율", value: `${stats.conversionRate}%`, icon: TrendingUp },
              { label: "예상 매출", value: formatKRW(stats.revenueEstimate), icon: DollarSign },
            ].map((m) => {
              const Icon = m.icon;
              return (
                <div key={m.label} className="bg-white rounded-2xl p-5 shadow-sm flex items-center gap-4">
                  <Icon className="w-8 h-8 text-brand-green/40" />
                  <div>
                    <div className="text-xs text-brand-gray">{m.label}</div>
                    <div className="text-xl font-extrabold text-brand-dark">{m.value}</div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Recent inquiries */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <h3 className="text-base font-bold text-brand-dark mb-4">최근 문의</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-brand-beige text-left">
                    {["상태","회사명","담당자","국가","우선순위","예상금액","날짜"].map((h)=>(<th key={h} className="px-4 py-2.5 text-xs font-semibold text-brand-gray uppercase">{h}</th>))}
                  </tr>
                </thead>
                <tbody>
                  {inquiries.slice(0, 10).map((inq) => (
                    <tr key={inq.id} className="border-b border-brand-beige/50 hover:bg-brand-beige/20 cursor-pointer transition-colors" onClick={() => openDetail(inq.id)}>
                      <td className="px-4 py-3 text-sm">{STATUS_ICONS[inq.status]} {PIPELINE_STAGES.find(s=>s.key===inq.status)?.label}</td>
                      <td className="px-4 py-3 text-sm font-semibold text-brand-dark">{inq.companyName}</td>
                      <td className="px-4 py-3 text-sm text-brand-gray">{inq.contactPerson}</td>
                      <td className="px-4 py-3 text-sm text-brand-gray">{inq.country}</td>
                      <td className="px-4 py-3"><span className={`text-[10px] px-2 py-0.5 rounded-full font-medium border ${PRIORITY_COLORS[inq.priority]}`}>{PRIORITY_LABELS[inq.priority]}</span></td>
                      <td className="px-4 py-3 text-sm text-brand-gray font-medium">{inq.revenueEstimate ? formatKRW(inq.revenueEstimate) : "-"}</td>
                      <td className="px-4 py-3 text-xs text-brand-gray/50">{timeAgo(inq.createdAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ── PIPELINE (KANBAN) ─────────────── */}
      {tab === "pipeline" && (
        <div className="overflow-x-auto pb-4">
          <div className="flex gap-4" style={{ minWidth: "1800px" }}>
            {PIPELINE_STAGES.map((stage) => {
              const items = inquiriesByStage(stage.key);
              return (
                <div key={stage.key} className="w-[200px] flex-shrink-0">
                  <div className="flex items-center justify-between mb-3 px-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm">{stage.icon}</span>
                      <span className="text-xs font-bold text-brand-dark">{stage.label}</span>
                    </div>
                    <span className="text-xs text-brand-gray/50 bg-brand-beige px-2 py-0.5 rounded-full">{items.length}</span>
                  </div>
                  <div className="space-y-3">
                    {items.map((inq) => (
                      <motion.div
                        key={inq.id}
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-white rounded-xl p-3 shadow-sm hover:shadow-md cursor-pointer transition-all border border-transparent hover:border-brand-green/20 group"
                        onClick={() => openDetail(inq.id)}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <span className="text-xs font-bold text-brand-dark line-clamp-1">{inq.companyName}</span>
                          <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-medium border ${PRIORITY_COLORS[inq.priority]}`}>{PRIORITY_LABELS[inq.priority]}</span>
                        </div>
                        <div className="text-[11px] text-brand-gray mb-2">{inq.contactPerson} · {inq.country}</div>
                        {inq.revenueEstimate && (
                          <div className="text-[11px] font-semibold text-brand-green">{formatKRW(inq.revenueEstimate)}</div>
                        )}
                        {/* Quick status change */}
                        <div className="mt-2 pt-2 border-t border-brand-beige/50 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          {PIPELINE_STAGES.filter((s) => s.key !== stage.key).slice(0, 3).map((s) => (
                            <button key={s.key} onClick={(e) => { e.stopPropagation(); moveInquiry(inq.id, s.key); }} className="text-[10px] px-1.5 py-0.5 rounded-md bg-brand-beige hover:bg-brand-green/10 text-brand-gray hover:text-brand-green transition-colors" title={s.label}>
                              {s.icon}
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ── LIST ─────────────────────────── */}
      {tab === "list" && (
        <div>
          <div className="flex items-center gap-3 mb-4 flex-wrap">
            <div className="relative flex-1 min-w-[200px] max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-gray/40" />
              <input placeholder="회사명, 담당자, 이메일 검색..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full pl-10 pr-8 py-2.5 bg-white rounded-xl text-sm outline-none border border-brand-beige focus:border-brand-green/30" />
              {search && <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-gray/40"><X className="w-3.5 h-3.5" /></button>}
            </div>
            <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="px-4 py-2.5 bg-white rounded-xl text-sm text-brand-dark border border-brand-beige outline-none">
              <option value="">모든 상태</option>
              {PIPELINE_STAGES.map((s) => (<option key={s.key} value={s.key}>{s.label}</option>))}
            </select>
            <span className="text-xs text-brand-gray">{filtered.length}개</span>
          </div>

          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-brand-beige text-left">
                    {["상태","회사명","담당자","이메일","국가","우선순위","예상금액","날짜",""].map((h)=>(<th key={h} className="px-3 py-3 text-xs font-semibold text-brand-gray uppercase">{h}</th>))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((inq) => (
                    <tr key={inq.id} className="border-b border-brand-beige/50 hover:bg-brand-beige/20 transition-colors">
                      <td className="px-3 py-3">
                        <select value={inq.status} onChange={(e) => moveInquiry(inq.id, e.target.value as InquiryStatus)} className="text-xs px-1.5 py-1 rounded-lg border border-brand-beige bg-brand-beige/30 outline-none cursor-pointer">
                          {PIPELINE_STAGES.map((s) => (<option key={s.key} value={s.key}>{s.icon} {s.label}</option>))}
                        </select>
                      </td>
                      <td className="px-3 py-3 text-sm font-semibold text-brand-dark">{inq.companyName}</td>
                      <td className="px-3 py-3 text-sm text-brand-gray">{inq.contactPerson}</td>
                      <td className="px-3 py-3 text-sm text-brand-gray">{inq.email}</td>
                      <td className="px-3 py-3 text-sm text-brand-gray">{inq.country}</td>
                      <td className="px-3 py-3"><span className={`text-[10px] px-2 py-0.5 rounded-full font-medium border ${PRIORITY_COLORS[inq.priority]}`}>{PRIORITY_LABELS[inq.priority]}</span></td>
                      <td className="px-3 py-3 text-sm text-brand-gray">{inq.revenueEstimate ? formatKRW(inq.revenueEstimate) : "-"}</td>
                      <td className="px-3 py-3 text-xs text-brand-gray/50">{timeAgo(inq.createdAt)}</td>
                      <td className="px-3 py-3"><button onClick={() => openDetail(inq.id)} className="p-1.5 rounded-lg hover:bg-brand-beige text-brand-gray"><Eye className="w-4 h-4" /></button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ── INQUIRY DETAIL MODAL ──────────── */}
      <AnimatePresence>
        {detailInquiry && (
          <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 z-[300] bg-black/50 flex items-start justify-center pt-10 pb-10 px-4 overflow-y-auto" onClick={() => setDetailInquiry(null)}>
            <motion.div initial={{scale:0.95, y:20}} animate={{scale:1, y:0}} exit={{scale:0.95, y:20}} className="bg-white rounded-3xl max-w-3xl w-full shadow-2xl max-h-full overflow-y-auto" onClick={e=>e.stopPropagation()}>
              {/* Header */}
              <div className="sticky top-0 bg-white z-10 flex items-center justify-between p-6 border-b border-brand-beige rounded-t-3xl">
                <div>
                  <div className="flex items-center gap-3">
                    <h2 className="text-xl font-extrabold text-brand-dark">{detailInquiry.companyName}</h2>
                    <span className={`text-xs px-2 py-1 rounded-full font-medium border ${PRIORITY_COLORS[detailInquiry.priority]}`}>{PRIORITY_LABELS[detailInquiry.priority]}</span>
                    <span className="text-xs px-2 py-1 rounded-full bg-brand-beige text-brand-gray">{PIPELINE_STAGES.find(s=>s.key===detailInquiry.status)?.icon} {PIPELINE_STAGES.find(s=>s.key===detailInquiry.status)?.label}</span>
                  </div>
                  <p className="text-sm text-brand-gray mt-1">{detailInquiry.contactPerson} · {detailInquiry.email} · {detailInquiry.phone || "연락처 없음"}</p>
                </div>
                <button onClick={() => setDetailInquiry(null)} className="p-2 rounded-xl hover:bg-brand-beige"><X className="w-5 h-5 text-brand-gray" /></button>
              </div>

              <div className="p-6 space-y-6">
                {/* Status change */}
                <div>
                  <label className="block text-xs font-semibold text-brand-gray uppercase mb-2">상태 변경</label>
                  <select
                    value={detailInquiry.status}
                    onChange={(e) => { moveInquiry(detailInquiry.id, e.target.value as InquiryStatus); setDetailInquiry({...detailInquiry, status: e.target.value}); }}
                    className="w-full px-4 py-3 bg-brand-beige/50 rounded-xl text-sm font-semibold outline-none border border-transparent focus:border-brand-green/30"
                  >
                    {PIPELINE_STAGES.map((s) => (<option key={s.key} value={s.key}>{s.icon} {s.label}</option>))}
                  </select>
                </div>

                {/* Info grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {[
                    { icon: Globe, label: "국가", value: detailInquiry.country || "-" },
                    { icon: Building2, label: "비즈니스 유형", value: detailInquiry.businessType || "-" },
                    { icon: Package, label: "관심 제품", value: detailInquiry.interestedProduct || "-" },
                    { icon: ShoppingBag, label: "요청 수량", value: detailInquiry.requestedQty || "-" },
                    { icon: Tag, label: "MOQ", value: detailInquiry.moq || "-" },
                    { icon: Factory, label: "OEM", value: detailInquiry.oem ? "OEM ✓" : detailInquiry.odm ? "ODM ✓" : "-" },
                    { icon: Truck, label: "타겟 시장", value: detailInquiry.targetMarket || "-" },
                    { icon: DollarSign, label: "예상 금액", value: detailInquiry.revenueEstimate ? formatKRW(detailInquiry.revenueEstimate) : "-" },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.label} className="bg-brand-beige/30 rounded-xl p-3">
                        <div className="flex items-center gap-1.5 text-[10px] text-brand-gray/50 mb-1"><Icon className="w-3 h-3" />{item.label}</div>
                        <div className="text-sm font-semibold text-brand-dark">{item.value}</div>
                      </div>
                    );
                  })}
                </div>

                {/* Message */}
                {detailInquiry.message && (
                  <div>
                    <label className="block text-xs font-semibold text-brand-gray uppercase mb-2">문의 내용</label>
                    <div className="bg-brand-beige/30 rounded-xl p-4 text-sm text-brand-gray leading-relaxed">{detailInquiry.message}</div>
                  </div>
                )}

                {/* Activity Timeline */}
                {detailInquiry.activities && detailInquiry.activities.length > 0 && (
                  <div>
                    <label className="block text-xs font-semibold text-brand-gray uppercase mb-3">활동 타임라인</label>
                    <div className="space-y-2">
                      {detailInquiry.activities.slice(0, 15).map((a: any) => (
                        <div key={a.id} className="flex items-start gap-3 text-sm">
                          <div className="w-1.5 h-1.5 rounded-full bg-brand-green/40 mt-1.5 flex-shrink-0" />
                          <div>
                            <span className="text-brand-dark font-medium">{a.type === "STATUS_CHANGE" ? "상태 변경" : a.type === "NOTE" ? "메모" : a.type}</span>
                            <span className="text-brand-gray/50 ml-2">{a.content}</span>
                            <span className="text-[10px] text-brand-gray/30 ml-2">{timeAgo(a.createdAt)}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Add Note */}
                <div>
                  <label className="block text-xs font-semibold text-brand-gray uppercase mb-2">내부 메모 추가</label>
                  <div className="flex gap-2">
                    <input value={noteText} onChange={(e) => setNoteText(e.target.value)} onKeyDown={(e) => e.key === "Enter" && handleAddNote()} placeholder="메모 입력..." className="flex-1 px-4 py-3 bg-brand-beige/50 rounded-xl text-sm outline-none" />
                    <button onClick={handleAddNote} className="px-5 py-3 bg-brand-green text-white rounded-xl text-sm font-bold hover:bg-brand-dark-green transition-colors"><Send className="w-4 h-4" /></button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
