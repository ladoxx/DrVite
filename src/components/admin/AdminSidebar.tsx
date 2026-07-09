"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard, Package, Award, Leaf, Factory, FileText,
  Image, Link2, Users, Settings, BarChart3, ChevronLeft, Store,
  Briefcase, Search, Languages, Heart
} from "lucide-react";
import { useState } from "react";

const NAV_ITEMS = [
  { href: "/admin/dashboard", label: "대시보드", icon: LayoutDashboard },
  { href: "/admin/products", label: "제품 관리", icon: Package },
  { href: "/admin/certificates", label: "인증서 관리", icon: Award },
  { href: "/admin/ingredients", label: "원료 관리", icon: Leaf },
  { href: "/admin/crm", label: "B2B CRM", icon: Briefcase },
  { href: "/admin/oem", label: "OEM 문의", icon: Factory },
  { href: "/admin/seo", label: "SEO 관리", icon: Search },
  { href: "/admin/impact", label: "Our Impact", icon: Heart },
  { href: "/admin/translations", label: "번역 관리", icon: Languages },
  { href: "/admin/pages", label: "페이지 관리", icon: FileText },
  { href: "/admin/media", label: "미디어", icon: Image },
  { href: "/admin/marketplace", label: "마켓플레이스", icon: Store },
  { href: "/admin/users", label: "사용자", icon: Users },
  { href: "/admin/analytics", label: "분석", icon: BarChart3 },
  { href: "/admin/settings", label: "설정", icon: Settings },
];

export default function AdminSidebar({ collapsed, onToggle }: { collapsed: boolean; onToggle: () => void }) {
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 h-full bg-white border-r border-brand-beige z-30 transition-all duration-300 flex flex-col",
        collapsed ? "w-[72px]" : "w-[260px]"
      )}
    >
      {/* Logo */}
      <div className="h-16 flex items-center gap-3 px-4 border-b border-brand-beige">
        <Link href="/admin/dashboard" className="flex items-center gap-3 overflow-hidden">
          <div className="w-8 h-8 rounded-lg bg-brand-green flex items-center justify-center flex-shrink-0">
            <span className="text-white text-xs font-extrabold">D</span>
          </div>
          {!collapsed && (
            <span className="text-sm font-extrabold text-brand-dark whitespace-nowrap">
              Dr.<span className="text-brand-green">Vite</span>
            </span>
          )}
        </Link>
        <button
          onClick={onToggle}
          className={cn(
            "ml-auto p-1.5 rounded-lg hover:bg-brand-beige text-brand-gray transition-colors flex-shrink-0",
            collapsed && "ml-0 absolute -right-3 top-4 bg-white border border-brand-beige rounded-full shadow-sm"
          )}
        >
          <ChevronLeft className={cn("w-4 h-4 transition-transform", collapsed && "rotate-180")} />
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-0.5">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200",
                active
                  ? "bg-brand-green/10 text-brand-green"
                  : "text-brand-gray hover:bg-brand-beige hover:text-brand-dark"
              )}
              title={collapsed ? item.label : undefined}
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              {!collapsed && <span className="whitespace-nowrap">{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="p-3 border-t border-brand-beige">
        <Link
          href="/"
          className={cn(
            "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-brand-gray/50 hover:text-brand-gray hover:bg-brand-beige transition-all"
          )}
        >
          <ChevronLeft className="w-5 h-5 rotate-180" />
          {!collapsed && <span>사이트로 돌아가기</span>}
        </Link>
      </div>
    </aside>
  );
}
