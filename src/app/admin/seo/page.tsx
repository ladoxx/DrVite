"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Save, Globe, Search, FileText, Image, Link2, Bot, Network,
  Eye, CheckCircle2, AlertCircle, ChevronDown, ExternalLink
} from "lucide-react";

/* ── types ─────────────────────────────────── */
interface PageSEO {
  id: string;
  route: string;
  title: string;
  description: string;
  keywords: string;
  ogImage: string;
  canonical: string;
  robots: string;
  priority: string;
  changefreq: string;
}

const INITIAL_SEO: PageSEO[] = [
  {
    id: "home", route: "/ (홈페이지)",
    title: "네이처독 | 비건 도그푸드 - 자연에서 온 건강한 선택",
    description: "100% 식물성 원료로 만든 프리미엄 비건 도그푸드. 반려견의 건강과 지구 환경을 함께 생각합니다.",
    keywords: "비건 도그푸드, 강아지 비건 사료, 채식 강아지 사료, 식물성 도그푸드, 프리미엄 강아지 사료",
    ogImage: "/og-home.jpg",
    canonical: "https://Dr.Vite.kr",
    robots: "index, follow",
    priority: "1.0",
    changefreq: "weekly",
  },
  {
    id: "products", route: "/products (제품)",
    title: "제품 | 네이처독 - 식물성 프리미엄 도그푸드",
    description: "완두콩 단백질 28%, 글루텐 프리, 저온 압출 공법의 프리미엄 비건 도그푸드.",
    keywords: "비건 도그푸드 제품, 강아지 사료 추천, 식물성 사료",
    ogImage: "/og-products.jpg",
    canonical: "https://Dr.Vite.kr/products",
    robots: "index, follow",
    priority: "0.9",
    changefreq: "weekly",
  },
  {
    id: "ingredients", route: "/ingredients (원료)",
    title: "원료 | 네이처독 - 자연이 선물한 최고의 원료",
    description: "네이처독의 6가지 핵심 원료. 완두콩 단백질, 현미 & 귀리, 아마씨, 블루베리 & 크랜베리.",
    keywords: "비건 사료 원료, 식물성 단백질, 강아지 사료 성분",
    ogImage: "/og-ingredients.jpg",
    canonical: "https://Dr.Vite.kr/ingredients",
    robots: "index, follow",
    priority: "0.8",
    changefreq: "monthly",
  },
  {
    id: "certificates", route: "/certificates (인증서)",
    title: "인증서 | 네이처독 - 신뢰의 증거",
    description: "HACCP, ISO 22000, Vegan Certified, Non-GMO 등 국내외 공인 인증서.",
    keywords: "HACCP 인증, ISO 22000, 비건 인증, 도그푸드 인증",
    ogImage: "/og-certificates.jpg",
    canonical: "https://Dr.Vite.kr/certificates",
    robots: "index, follow",
    priority: "0.7",
    changefreq: "monthly",
  },
  {
    id: "b2b", route: "/b2b (OEM·B2B)",
    title: "OEM·Private Label | 네이처독 - 당신의 브랜드로",
    description: "프리미엄 비건 도그푸드 OEM 솔루션. 패키지 디자인부터 생산, 물류까지 원스톱.",
    keywords: "도그푸드 OEM, Private Label, 강아지 사료 제조, 위탁 생산",
    ogImage: "/og-b2b.jpg",
    canonical: "https://Dr.Vite.kr/b2b",
    robots: "index, follow",
    priority: "0.8",
    changefreq: "monthly",
  },
  {
    id: "company", route: "/company (회사 소개)",
    title: "브랜드 | 네이처독 - 반려견과 지구를 함께 생각합니다",
    description: "네이처독의 미션, 비전, 핵심 가치, 연혁. 지속 가능한 반려동물 식문화를 만듭니다.",
    keywords: "네이처독, 비건 펫푸드 회사, 강아지 사료 브랜드",
    ogImage: "/og-company.jpg",
    canonical: "https://Dr.Vite.kr/company",
    robots: "index, follow",
    priority: "0.6",
    changefreq: "monthly",
  },
  {
    id: "contact", route: "/contact (문의하기)",
    title: "문의하기 | 네이처독 - 언제든 문의하세요",
    description: "네이처독에 대한 모든 문의를 환영합니다. 이메일, 전화, 방문 상담.",
    keywords: "네이처독 문의, 도그푸드 문의, 강아지 사료 상담",
    ogImage: "/og-contact.jpg",
    canonical: "https://Dr.Vite.kr/contact",
    robots: "index, follow",
    priority: "0.5",
    changefreq: "monthly",
  },
  {
    id: "buy", route: "/buy (구매처)",
    title: "구매처 | 네이처독 - 어디서 구매하나요?",
    description: "쿠팡, 네이버, 11번가, 컬리에서 네이처독을 만나보세요.",
    keywords: "네이처독 구매, 비건 도그푸드 구매처, 강아지 사료 쇼핑",
    ogImage: "/og-buy.jpg",
    canonical: "https://Dr.Vite.kr/buy",
    robots: "index, follow",
    priority: "0.9",
    changefreq: "weekly",
  },
];

/* ── main ──────────────────────────────────── */
export default function AdminSEOPage() {
  const [pages, setPages] = useState<PageSEO[]>(INITIAL_SEO);
  const [activePage, setActivePage] = useState<string>("home");
  const [saved, setSaved] = useState(false);
  const [previewTab, setPreviewTab] = useState<"google" | "og" | "twitter">("google");

  const current = pages.find((p) => p.id === activePage) || pages[0];

  function update(field: string, value: string) {
    setPages((prev) =>
      prev.map((p) => (p.id === activePage ? { ...p, [field]: value } : p))
    );
  }

  function handleSave() {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-brand-dark">SEO 관리자</h1>
          <p className="text-sm text-brand-gray mt-1">메타 태그, OG 이미지, 사이트맵, robots.txt 관리</p>
        </div>
        <button
          onClick={handleSave}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all shadow-lg ${
            saved
              ? "bg-brand-green/10 text-brand-green"
              : "bg-brand-green text-white hover:bg-brand-dark-green shadow-brand-green/20"
          }`}
        >
          {saved ? (
            <><CheckCircle2 className="w-4 h-4" /> 저장되었습니다</>
          ) : (
            <><Save className="w-4 h-4" /> SEO 저장</>
          )}
        </button>
      </div>

      <div className="grid lg:grid-cols-[280px_1fr] gap-6">
        {/* Page Selector Sidebar */}
        <div className="bg-white rounded-2xl p-4 shadow-sm h-fit sticky top-24">
          <h3 className="text-xs font-semibold text-brand-gray uppercase tracking-wider mb-3 px-2">페이지 선택</h3>
          <nav className="space-y-0.5">
            {pages.map((page) => (
              <button
                key={page.id}
                onClick={() => setActivePage(page.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all text-left ${
                  activePage === page.id
                    ? "bg-brand-green/10 text-brand-green"
                    : "text-brand-gray hover:bg-brand-beige hover:text-brand-dark"
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-current opacity-40 flex-shrink-0" />
                <span className="truncate">{page.route}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Main editor */}
        <div className="space-y-6">
          {/* Preview Cards */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* SERP Preview */}
            <div className="bg-white rounded-2xl p-5 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Search className="w-4 h-4 text-brand-green" />
                  <h3 className="text-sm font-bold text-brand-dark">검색 결과 미리보기</h3>
                </div>
                <div className="flex gap-1">
                  {(["google", "og", "twitter"] as const).map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setPreviewTab(tab)}
                      className={`text-[10px] px-2 py-1 rounded-lg font-medium transition-all ${
                        previewTab === tab ? "bg-brand-green/10 text-brand-green" : "text-brand-gray/40 hover:text-brand-gray"
                      }`}
                    >
                      {tab === "google" ? "Google" : tab === "og" ? "OG" : "X"}
                    </button>
                  ))}
                </div>
              </div>

              {previewTab === "google" && (
                <div className="space-y-1">
                  <div className="text-xl text-blue-700 font-medium leading-tight truncate">
                    {current.title || "페이지 제목"}
                  </div>
                  <div className="text-sm text-green-700 truncate">{current.canonical || "https://Dr.Vite.kr"}</div>
                  <div className="text-sm text-gray-600 leading-relaxed line-clamp-2">
                    {current.description || "페이지 설명이 여기에 표시됩니다."}
                  </div>
                </div>
              )}

              {previewTab === "og" && (
                <div className="border border-gray-200 rounded-xl overflow-hidden">
                  <div className="aspect-[1.91/1] bg-brand-beige flex items-center justify-center">
                    {current.ogImage ? (
                      <div className="text-xs text-brand-gray/40">{current.ogImage}</div>
                    ) : (
                      <Image className="w-8 h-8 text-brand-gray/20" />
                    )}
                  </div>
                  <div className="p-3 bg-gray-50">
                    <div className="text-xs text-gray-400 uppercase">{new URL(current.canonical || "https://Dr.Vite.kr").hostname}</div>
                    <div className="text-sm font-semibold text-gray-900 mt-0.5 truncate">{current.title}</div>
                    <div className="text-xs text-gray-500 line-clamp-2 mt-0.5">{current.description}</div>
                  </div>
                </div>
              )}

              {previewTab === "twitter" && (
                <div className="border border-gray-200 rounded-2xl overflow-hidden">
                  <div className="aspect-[2/1] bg-brand-beige flex items-center justify-center">
                    <div className="text-xs text-brand-gray/40">Summary Card</div>
                  </div>
                  <div className="p-3">
                    <div className="text-sm font-bold text-gray-900 truncate">{current.title}</div>
                    <div className="text-xs text-gray-500 line-clamp-2 mt-0.5">{current.description}</div>
                  </div>
                </div>
              )}
            </div>

            {/* Quick SEO Score */}
            <div className="bg-white rounded-2xl p-5 shadow-sm">
              <h3 className="flex items-center gap-2 text-sm font-bold text-brand-dark mb-4">
                <AlertCircle className="w-4 h-4 text-brand-orange" />
                SEO 점검
              </h3>
              <div className="space-y-2">
                {[
                  { label: "제목 길이", value: current.title.length, min: 30, max: 60, ok: current.title.length >= 30 && current.title.length <= 60 },
                  { label: "설명 길이", value: current.description.length, min: 70, max: 160, ok: current.description.length >= 70 && current.description.length <= 160 },
                  { label: "키워드", value: current.keywords.split(",").length, min: 3, max: 10, ok: current.keywords.split(",").length >= 3 },
                  { label: "OG 이미지", value: current.ogImage ? "설정됨" : "미설정", min: 0, max: 0, ok: !!current.ogImage },
                  { label: "Canonical URL", value: current.canonical ? "설정됨" : "미설정", min: 0, max: 0, ok: !!current.canonical },
                ].map((check) => (
                  <div key={check.label} className="flex items-center justify-between py-1.5">
                    <span className="text-xs text-brand-gray">{check.label}</span>
                    <span className="flex items-center gap-1.5">
                      <span className="text-xs text-brand-gray/60">{typeof check.value === "number" ? `${check.value}자` : check.value}</span>
                      {check.ok ? (
                        <CheckCircle2 className="w-4 h-4 text-brand-green" />
                      ) : (
                        <AlertCircle className="w-4 h-4 text-brand-orange" />
                      )}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Edit Fields */}
          <div className="bg-white rounded-2xl p-6 shadow-sm space-y-5">
            <h3 className="text-base font-bold text-brand-dark flex items-center gap-2">
              <FileText className="w-4 h-4 text-brand-green" />
              메타 태그 편집 — {current.route}
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-brand-dark mb-1.5">
                  Title <span className="text-[11px] text-brand-gray/50 font-normal">({current.title.length}자)</span>
                </label>
                <input
                  value={current.title}
                  onChange={(e) => update("title", e.target.value)}
                  className="w-full px-4 py-3 bg-brand-beige/50 rounded-xl text-sm outline-none border border-transparent focus:border-brand-green/30 focus:ring-4 focus:ring-brand-green/5 transition-all"
                />
                {current.title.length > 60 && (
                  <p className="text-[11px] text-brand-orange mt-1">⚠️ 60자를 초과했습니다. 검색 결과에서 잘릴 수 있습니다.</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-brand-dark mb-1.5">
                  Description <span className="text-[11px] text-brand-gray/50 font-normal">({current.description.length}자)</span>
                </label>
                <textarea
                  value={current.description}
                  onChange={(e) => update("description", e.target.value)}
                  rows={3}
                  className="w-full px-4 py-3 bg-brand-beige/50 rounded-xl text-sm outline-none border border-transparent focus:border-brand-green/30 focus:ring-4 focus:ring-brand-green/5 transition-all resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-brand-dark mb-1.5">Keywords</label>
                <input
                  value={current.keywords}
                  onChange={(e) => update("keywords", e.target.value)}
                  className="w-full px-4 py-3 bg-brand-beige/50 rounded-xl text-sm outline-none border border-transparent focus:border-brand-green/30 focus:ring-4 focus:ring-brand-green/5 transition-all"
                  placeholder="쉼표로 구분된 키워드"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-brand-dark mb-1.5 flex items-center gap-1.5">
                    <Image className="w-3.5 h-3.5 text-brand-gray" />
                    OG Image URL
                  </label>
                  <input
                    value={current.ogImage}
                    onChange={(e) => update("ogImage", e.target.value)}
                    className="w-full px-4 py-3 bg-brand-beige/50 rounded-xl text-sm outline-none border border-transparent focus:border-brand-green/30 focus:ring-4 focus:ring-brand-green/5 transition-all"
                    placeholder="/og-image.jpg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-brand-dark mb-1.5 flex items-center gap-1.5">
                    <Link2 className="w-3.5 h-3.5 text-brand-gray" />
                    Canonical URL
                  </label>
                  <input
                    value={current.canonical}
                    onChange={(e) => update("canonical", e.target.value)}
                    className="w-full px-4 py-3 bg-brand-beige/50 rounded-xl text-sm outline-none border border-transparent focus:border-brand-green/30 focus:ring-4 focus:ring-brand-green/5 transition-all"
                    placeholder="https://Dr.Vite.kr/..."
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-brand-dark mb-1.5 flex items-center gap-1.5">
                    <Bot className="w-3.5 h-3.5 text-brand-gray" />
                    Robots
                  </label>
                  <select
                    value={current.robots}
                    onChange={(e) => update("robots", e.target.value)}
                    className="w-full px-4 py-3 bg-brand-beige/50 rounded-xl text-sm outline-none border border-transparent focus:border-brand-green/30 focus:ring-4 focus:ring-brand-green/5 transition-all"
                  >
                    <option value="index, follow">index, follow</option>
                    <option value="noindex, follow">noindex, follow</option>
                    <option value="index, nofollow">index, nofollow</option>
                    <option value="noindex, nofollow">noindex, nofollow</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-brand-dark mb-1.5 flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-brand-gray" />
                    우선순위 (Priority)
                  </label>
                  <select
                    value={current.priority}
                    onChange={(e) => update("priority", e.target.value)}
                    className="w-full px-4 py-3 bg-brand-beige/50 rounded-xl text-sm outline-none border border-transparent focus:border-brand-green/30 focus:ring-4 focus:ring-brand-green/5 transition-all"
                  >
                    {["1.0", "0.9", "0.8", "0.7", "0.6", "0.5"].map((v) => (
                      <option key={v} value={v}>{v}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-brand-dark mb-1.5">변경 빈도 (Changefreq)</label>
                <select
                  value={current.changefreq}
                  onChange={(e) => update("changefreq", e.target.value)}
                  className="w-full px-4 py-3 bg-brand-beige/50 rounded-xl text-sm outline-none border border-transparent focus:border-brand-green/30 focus:ring-4 focus:ring-brand-green/5 transition-all"
                >
                  {["always", "hourly", "daily", "weekly", "monthly", "yearly", "never"].map((v) => (
                    <option key={v} value={v}>{v}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Sitemap Preview */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-bold text-brand-dark flex items-center gap-2">
                <Network className="w-4 h-4 text-brand-green" />
                사이트맵 미리보기
              </h3>
              <a href="#" target="_blank" className="text-xs text-brand-green flex items-center gap-1 hover:underline">
                sitemap.xml <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <div className="bg-brand-beige/30 rounded-xl p-4 font-mono text-xs text-brand-gray/70 leading-relaxed overflow-x-auto">
              {`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url>
    <loc>${p.canonical}</loc>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`).join("\n")}
</urlset>`}
            </div>
          </div>

          {/* robots.txt */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <h3 className="text-base font-bold text-brand-dark flex items-center gap-2 mb-4">
              <Bot className="w-4 h-4 text-brand-green" />
              robots.txt
            </h3>
            <textarea
              defaultValue={`User-agent: *
Allow: /
Disallow: /admin
Disallow: /api

Sitemap: https://Dr.Vite.kr/sitemap.xml`}
              rows={6}
              className="w-full px-4 py-3 bg-brand-beige/50 rounded-xl text-sm font-mono outline-none border border-transparent focus:border-brand-green/30 focus:ring-4 focus:ring-brand-green/5 transition-all resize-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
