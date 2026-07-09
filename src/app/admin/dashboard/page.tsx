"use client";

import { motion } from "framer-motion";
import { Package, Award, Factory, ShoppingBag, TrendingUp, Users, Eye, ArrowUpRight } from "lucide-react";

const STATS = [
  { label: "제품", value: "1", icon: Package, change: "+0", color: "bg-brand-green/10 text-brand-green" },
  { label: "인증서", value: "12", icon: Award, change: "+3", color: "bg-brand-orange/10 text-brand-orange" },
  { label: "OEM 문의", value: "24", icon: Factory, change: "+8", color: "bg-purple-500/10 text-purple-500" },
  { label: "페이지 뷰", value: "12,847", icon: Eye, change: "+23%", color: "bg-amber-500/10 text-amber-600" },
];

const RECENT = [
  { action: "인증서 추가", detail: "FSSC 22000", time: "10분 전" },
  { action: "OEM 문의", detail: "펫푸드컴퍼니(주) - 10톤", time: "1시간 전" },
  { action: "제품 수정", detail: "네이처독 오리지널 - 가격", time: "3시간 전" },
  { action: "마켓플레이스 링크 수정", detail: "컬리 링크 업데이트", time: "어제" },
  { action: "새 관리자 추가", detail: "marketing@Dr.Vite.kr", time: "2일 전" },
];

export default function DashboardPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-brand-dark">대시보드</h1>
        <p className="text-sm text-brand-gray mt-1">네이처독 관리자 대시보드입니다.</p>
      </div>

      {/* Stats */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {STATS.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-10 h-10 rounded-xl ${stat.color} flex items-center justify-center`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-xs font-medium text-brand-green flex items-center gap-0.5">
                  {stat.change}
                  <ArrowUpRight className="w-3 h-3" />
                </span>
              </div>
              <div className="text-2xl md:text-3xl font-extrabold text-brand-dark">{stat.value}</div>
              <div className="text-xs text-brand-gray mt-1">{stat.label}</div>
            </motion.div>
          );
        })}
      </div>

      {/* Recent activity */}
      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <h2 className="text-lg font-bold text-brand-dark mb-4">최근 활동</h2>
        <div className="space-y-0">
          {RECENT.map((item, i) => (
            <div key={i} className={`flex items-center justify-between py-3 ${i < RECENT.length - 1 ? "border-b border-brand-beige/60" : ""}`}>
              <div>
                <span className="text-sm font-medium text-brand-dark">{item.action}</span>
                <span className="text-sm text-brand-gray ml-2">{item.detail}</span>
              </div>
              <span className="text-xs text-brand-gray/50 flex-shrink-0">{item.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
