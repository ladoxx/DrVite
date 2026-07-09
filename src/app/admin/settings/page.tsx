"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Save, Globe, Bell, Palette, Image, Upload, Link2, Phone, Mail,
  MapPin, Clock, Building2, FileText, BarChart3, Camera,
  Play, MessageCircle, Plus, X, CheckCircle2
} from "lucide-react";

/* ── main ──────────────────────────────────── */
export default function AdminSettingsPage() {
  const [saved, setSaved] = useState(false);
  const [tab, setTab] = useState<"general"|"brand"|"social"|"footer"|"business"|"analytics">("general");

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  const TABS = [
    { key: "general" as const, label: "일반", icon: Globe },
    { key: "brand" as const, label: "브랜드", icon: Palette },
    { key: "social" as const, label: "소셜", icon: MessageCircle },
    { key: "footer" as const, label: "푸터", icon: FileText },
    { key: "business" as const, label: "사업자", icon: Building2 },
    { key: "analytics" as const, label: "분석", icon: BarChart3 },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-brand-dark">웹사이트 설정</h1>
          <p className="text-sm text-brand-gray mt-1">로고, 파비콘, 색상, 소셜 링크, 푸터, 사업자 정보, 분석</p>
        </div>
        <button
          onClick={handleSave}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all shadow-lg ${
            saved ? "bg-brand-green/10 text-brand-green" : "bg-brand-green text-white hover:bg-brand-dark-green shadow-brand-green/20"
          }`}
        >
          {saved ? <><CheckCircle2 className="w-4 h-4" /> 저장됨</> : <><Save className="w-4 h-4" /> 모든 설정 저장</>}
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-white rounded-2xl p-1.5 shadow-sm mb-6 overflow-x-auto">
        {TABS.map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${
                tab === t.key ? "bg-brand-green text-white shadow-md" : "text-brand-gray hover:text-brand-dark hover:bg-brand-beige/50"
              }`}
            >
              <Icon className="w-4 h-4" /> {t.label}
            </button>
          );
        })}
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* ── General Tab ───────────────────── */}
        {tab === "general" && (
          <div className="bg-white rounded-2xl p-6 shadow-sm space-y-5">
            <h2 className="text-lg font-bold text-brand-dark flex items-center gap-2"><Globe className="w-5 h-5 text-brand-green" />일반 설정</h2>
            {[
              { label: "사이트 이름", value: "네이처독 (Dr.Vite)" },
              { label: "사이트 설명", value: "100% 식물성 프리미엄 비건 도그푸드" },
              { label: "관리자 이메일", value: "admin@Dr.Vite.kr" },
              { label: "기본 언어", value: "ko_KR" },
            ].map((f) => (
              <div key={f.label}>
                <label className="block text-sm font-semibold text-brand-dark mb-1.5">{f.label}</label>
                <input defaultValue={f.value} className="w-full px-4 py-3 bg-brand-beige/50 rounded-xl text-sm outline-none border border-transparent focus:border-brand-green/30 focus:ring-4 focus:ring-brand-green/5 transition-all" />
              </div>
            ))}
            <div className="flex items-center justify-between py-2">
              <span className="text-sm font-semibold text-brand-dark">유지보수 모드</span>
              <button type="button" className="w-12 h-7 rounded-full bg-brand-gray/30 relative"><div className="absolute top-1 left-1 w-5 h-5 rounded-full bg-white shadow" /></button>
            </div>
          </div>
        )}

        {/* ── Brand Tab ─────────────────────── */}
        {tab === "brand" && (
          <div className="space-y-6">
            {/* Logo */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h2 className="text-lg font-bold text-brand-dark flex items-center gap-2 mb-5"><Image className="w-5 h-5 text-brand-green" />로고</h2>
              <div className="flex gap-6 items-start flex-wrap">
                <div className="w-32 h-16 bg-brand-dark rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-extrabold text-lg">Dr.<span className="text-brand-green">Vite</span></span>
                </div>
                <div className="flex-1 space-y-3 min-w-[200px]">
                  <div className="flex items-center gap-2 px-3 py-2 bg-brand-orange/5 rounded-xl text-xs text-brand-gray">
                    <Upload className="w-3.5 h-3.5 text-brand-orange" />
                    권장: SVG 또는 PNG, 200×60px, 다크/라이트 버전 각각
                  </div>
                  <button type="button" className="flex items-center gap-2 px-4 py-2.5 bg-brand-beige rounded-xl text-sm font-medium text-brand-gray hover:bg-brand-beige/80 transition-colors">
                    <Upload className="w-4 h-4" /> 로고 업로드
                  </button>
                </div>
              </div>
            </div>

            {/* Favicon */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h2 className="text-lg font-bold text-brand-dark flex items-center gap-2 mb-5"><Camera className="w-5 h-5 text-brand-green" />파비콘 (Favicon)</h2>
              <div className="flex gap-6 items-start flex-wrap">
                <div className="w-16 h-16 rounded-2xl bg-brand-green flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-extrabold text-sm">D</span>
                </div>
                <div className="flex-1 space-y-3 min-w-[200px]">
                  <p className="text-xs text-brand-gray/60">권장: 512×512 PNG (ICO 자동 생성), 브라우저 탭에 표시됩니다.</p>
                  <button type="button" className="flex items-center gap-2 px-4 py-2.5 bg-brand-beige rounded-xl text-sm font-medium text-brand-gray hover:bg-brand-beige/80">
                    <Upload className="w-4 h-4" /> 파비콘 업로드
                  </button>
                </div>
              </div>
            </div>

            {/* Colors */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h2 className="text-lg font-bold text-brand-dark flex items-center gap-2 mb-5"><Palette className="w-5 h-5 text-brand-green" />브랜드 색상</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                  { label:"Primary Green", hex:"#7CB342" },
                  { label:"Dark Green", hex:"#2E5A1E" },
                  { label:"Accent Orange", hex:"#F4811F" },
                  { label:"Warm Beige", hex:"#F5F0EB" },
                  { label:"Dark Text", hex:"#1A1A1A" },
                  { label:"Gray", hex:"#6B7280" },
                  { label:"White", hex:"#FFFFFF" },
                  { label:"Success", hex:"#22C55E" },
                ].map((c) => (
                  <div key={c.label} className="flex items-center gap-3 bg-brand-beige/30 rounded-xl p-3">
                    <div className="w-10 h-10 rounded-xl flex-shrink-0 shadow-md ring-1 ring-black/5" style={{ backgroundColor: c.hex }} />
                    <div>
                      <div className="text-xs font-semibold text-brand-dark">{c.label}</div>
                      <input defaultValue={c.hex} className="text-[10px] text-brand-gray bg-transparent outline-none w-20 font-mono" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── Social Tab ────────────────────── */}
        {tab === "social" && (
          <div className="bg-white rounded-2xl p-6 shadow-sm space-y-5">
            <h2 className="text-lg font-bold text-brand-dark flex items-center gap-2"><MessageCircle className="w-5 h-5 text-brand-green" />소셜 미디어 링크</h2>
            <p className="text-sm text-brand-gray/60">빈 칸은 자동으로 숨겨집니다.</p>
            {[
              { icon: Camera, label: "인스타그램", value: "https://instagram.com/Dr.Vite_kr", color: "text-pink-500" },
              { icon: Play, label: "유튜브", value: "https://youtube.com/@Dr.Vite", color: "text-red-500" },
              { icon: MessageCircle, label: "블로그", value: "https://blog.naver.com/Dr.Vite", color: "text-brand-green" },
              { icon: Globe, label: "카카오톡 채널", value: "https://pf.kakao.com/Dr.Vite", color: "text-yellow-500" },
              { icon: Link2, label: "기타", value: "", color: "text-brand-gray" },
            ].map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.label} className="flex items-center gap-3">
                  <Icon className={`w-5 h-5 ${s.color} flex-shrink-0`} />
                  <span className="text-sm text-brand-dark w-28 flex-shrink-0">{s.label}</span>
                  <input defaultValue={s.value} placeholder="URL 입력..." className="flex-1 px-4 py-2.5 bg-brand-beige/50 rounded-xl text-sm outline-none border border-transparent focus:border-brand-green/30 transition-all" />
                </div>
              );
            })}
          </div>
        )}

        {/* ── Footer Tab ────────────────────── */}
        {tab === "footer" && (
          <div className="bg-white rounded-2xl p-6 shadow-sm space-y-5">
            <h2 className="text-lg font-bold text-brand-dark flex items-center gap-2"><FileText className="w-5 h-5 text-brand-green" />푸터 설정</h2>
            <div>
              <label className="block text-sm font-semibold text-brand-dark mb-1.5">푸터 소개 문구</label>
              <textarea defaultValue="100% 식물성 프리미엄 비건 도그푸드. 반려견의 건강과 지구 환경을 함께 생각하는 네이처독입니다." rows={2} className="w-full px-4 py-3 bg-brand-beige/50 rounded-xl text-sm outline-none border border-transparent focus:border-brand-green/30 focus:ring-4 focus:ring-brand-green/5 transition-all resize-none" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-brand-dark mb-1.5">저작권 문구</label>
              <input defaultValue="© 2024 Dr.Vite. All rights reserved." className="w-full px-4 py-3 bg-brand-beige/50 rounded-xl text-sm outline-none border border-transparent focus:border-brand-green/30 focus:ring-4 focus:ring-brand-green/5 transition-all" />
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-brand-dark mb-1.5">개인정보처리방침 링크</label>
                <input defaultValue="/privacy" className="w-full px-4 py-3 bg-brand-beige/50 rounded-xl text-sm outline-none border border-transparent focus:border-brand-green/30 focus:ring-4 focus:ring-brand-green/5 transition-all" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-brand-dark mb-1.5">이용약관 링크</label>
                <input defaultValue="/terms" className="w-full px-4 py-3 bg-brand-beige/50 rounded-xl text-sm outline-none border border-transparent focus:border-brand-green/30 focus:ring-4 focus:ring-brand-green/5 transition-all" />
              </div>
            </div>
          </div>
        )}

        {/* ── Business Tab ──────────────────── */}
        {tab === "business" && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm space-y-5">
              <h2 className="text-lg font-bold text-brand-dark flex items-center gap-2"><Building2 className="w-5 h-5 text-brand-green" />사업자 정보</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  { label: "회사명", value: "주식회사 네이처독", icon: Building2 },
                  { label: "사업자 등록번호", value: "XXX-XX-XXXXX", icon: FileText },
                  { label: "통신판매업 신고번호", value: "제 2024-서울강남-XXXXX 호", icon: FileText },
                  { label: "대표자명", value: "홍길동", icon: Building2 },
                ].map((f) => (
                  <div key={f.label}>
                    <label className="block text-sm font-semibold text-brand-dark mb-1.5">{f.label}</label>
                    <input defaultValue={f.value} className="w-full px-4 py-3 bg-brand-beige/50 rounded-xl text-sm outline-none border border-transparent focus:border-brand-green/30 transition-all" />
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm space-y-5">
              <h2 className="text-lg font-bold text-brand-dark flex items-center gap-2"><Phone className="w-5 h-5 text-brand-green" />연락처 정보</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  { label: "대표 이메일", value: "hello@Dr.Vite.kr", icon: Mail },
                  { label: "대표 전화", value: "02-XXXX-XXXX", icon: Phone },
                  { label: "사업장 주소", value: "서울특별시 강남구 테헤란로 XXX", icon: MapPin },
                  { label: "운영 시간", value: "평일 09:00 - 18:00 (주말·공휴일 휴무)", icon: Clock },
                ].map((f) => {
                  const Icon = f.icon;
                  return (
                    <div key={f.label}>
                      <label className="flex items-center gap-1.5 text-sm font-semibold text-brand-dark mb-1.5">
                        <Icon className="w-3.5 h-3.5 text-brand-gray" /> {f.label}
                      </label>
                      <input defaultValue={f.value} className="w-full px-4 py-3 bg-brand-beige/50 rounded-xl text-sm outline-none border border-transparent focus:border-brand-green/30 transition-all" />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ── Analytics Tab ──────────────────── */}
        {tab === "analytics" && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm space-y-5">
              <h2 className="text-lg font-bold text-brand-dark flex items-center gap-2"><BarChart3 className="w-5 h-5 text-brand-green" />분석 & 추적</h2>
              <div>
                <label className="block text-sm font-semibold text-brand-dark mb-1.5">Google Analytics 측정 ID</label>
                <input defaultValue="G-XXXXXXXXXX" placeholder="G-XXXXXXXXXX" className="w-full px-4 py-3 bg-brand-beige/50 rounded-xl text-sm font-mono outline-none border border-transparent focus:border-brand-green/30 transition-all" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-brand-dark mb-1.5">Google Tag Manager ID</label>
                <input defaultValue="GTM-XXXXXXX" placeholder="GTM-XXXXXXX" className="w-full px-4 py-3 bg-brand-beige/50 rounded-xl text-sm font-mono outline-none border border-transparent focus:border-brand-green/30 transition-all" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-brand-dark mb-1.5">네이버 서치어드바이저</label>
                <input defaultValue="" placeholder="메타 태그 인증 코드" className="w-full px-4 py-3 bg-brand-beige/50 rounded-xl text-sm font-mono outline-none border border-transparent focus:border-brand-green/30 transition-all" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-brand-dark mb-1.5">카카오 애널리틱스</label>
                <input defaultValue="" placeholder="사이트 ID" className="w-full px-4 py-3 bg-brand-beige/50 rounded-xl text-sm font-mono outline-none border border-transparent focus:border-brand-green/30 transition-all" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-brand-dark mb-1.5">커스텀 Head 스크립트</label>
                <textarea rows={4} placeholder="<script>...</script>" className="w-full px-4 py-3 bg-brand-beige/50 rounded-xl text-sm font-mono outline-none border border-transparent focus:border-brand-green/30 focus:ring-4 focus:ring-brand-green/5 transition-all resize-none" />
                <p className="text-[11px] text-brand-gray/40 mt-1">모든 페이지의 &lt;head&gt;에 삽입됩니다.</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h2 className="text-lg font-bold text-brand-dark flex items-center gap-2 mb-5"><Bell className="w-5 h-5 text-brand-orange" />알림 설정</h2>
              <div className="space-y-3">
                {["OEM 문의 이메일 알림", "주간 트래픽 리포트", "사이트 오류 알림"].map((item) => (
                  <label key={item} className="flex items-center justify-between py-2">
                    <span className="text-sm text-brand-dark">{item}</span>
                    <input type="checkbox" defaultChecked className="w-5 h-5 rounded accent-brand-green" />
                  </label>
                ))}
              </div>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
