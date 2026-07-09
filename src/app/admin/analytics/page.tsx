"use client";

import { motion } from "framer-motion";
import { TrendingUp, Users, ShoppingBag, MousePointerClick, BarChart3 } from "lucide-react";

const METRICS = [
  { label: "총 페이지 뷰", value: "12,847", change: "+23%", icon: BarChart3, color:"bg-brand-green/10 text-brand-green" },
  { label: "순 방문자", value: "8,921", change: "+18%", icon: Users, color:"bg-blue-500/10 text-blue-500" },
  { label: "구매 링크 클릭", value: "2,345", change: "+31%", icon: MousePointerClick, color:"bg-brand-orange/10 text-brand-orange" },
  { label: "전환율", value: "18.2%", change: "+5%", icon: TrendingUp, color:"bg-purple-500/10 text-purple-500" },
];

const TOP_PAGES = [
  { page: "홈페이지 (/ )", views: "5,230", pct: "41%" },
  { page: "제품 상세 (/products)", views: "3,120", pct: "24%" },
  { page: "구매처 (/buy)", views: "1,890", pct: "15%" },
  { page: "OEM / B2B (/b2b)", views: "1,240", pct: "10%" },
  { page: "인증서 (/certificates)", views: "890", pct: "7%" },
];

const REFERRERS = [
  { source: "쿠팡", visits: "4,200" },
  { source: "네이버 검색", visits: "3,150" },
  { source: "인스타그램", visits: "1,870" },
  { source: "직접 방문", visits: "1,540" },
  { source: "블로그", visits: "1,080" },
];

export default function AdminAnalyticsPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-brand-dark">분석</h1>
        <p className="text-sm text-brand-gray mt-1">사이트 트래픽과 사용자 행동을 분석합니다.</p>
      </div>

      {/* Period selector */}
      <div className="flex gap-2 mb-6">
        {["7일","30일","90일","1년"].map((p)=>(
          <button key={p} className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${p==="30일"?"bg-brand-green text-white":"bg-white text-brand-gray hover:bg-brand-beige"}`}>{p}</button>
        ))}
      </div>

      {/* Metric cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {METRICS.map((m, i) => {
          const Icon = m.icon;
          return (
            <motion.div
              key={m.label}
              initial={{ opacity:0, y:20 }}
              animate={{ opacity:1, y:0 }}
              transition={{ delay:i*0.05 }}
              className="bg-white rounded-2xl p-5 shadow-sm"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-10 h-10 rounded-xl ${m.color} flex items-center justify-center`}><Icon className="w-5 h-5" /></div>
                <span className="text-xs font-semibold text-brand-green">{m.change}</span>
              </div>
              <div className="text-2xl font-extrabold text-brand-dark">{m.value}</div>
              <div className="text-xs text-brand-gray mt-1">{m.label}</div>
            </motion.div>
          );
        })}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Top Pages */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h3 className="text-base font-bold text-brand-dark mb-4">인기 페이지</h3>
          <div className="space-y-3">
            {TOP_PAGES.map((p,i)=>(
              <div key={i} className="flex items-center gap-3">
                <span className="text-xs font-bold text-brand-gray/40 w-6">{i+1}</span>
                <span className="text-sm text-brand-dark flex-1">{p.page}</span>
                <span className="text-sm font-semibold text-brand-gray">{p.views}</span>
                <div className="w-16 h-1.5 bg-brand-beige rounded-full overflow-hidden">
                  <div className="h-full bg-brand-green rounded-full" style={{ width: p.pct }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Referrers */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h3 className="text-base font-bold text-brand-dark mb-4">유입 경로</h3>
          <div className="space-y-3">
            {REFERRERS.map((r,i)=>(
              <div key={i} className="flex items-center justify-between">
                <span className="text-sm text-brand-dark">{r.source}</span>
                <span className="text-sm font-semibold text-brand-gray">{r.visits.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
