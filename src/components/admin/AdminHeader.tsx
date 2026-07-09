"use client";

import { Bell, LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { logoutAdmin } from "@/lib/admin-auth";

export default function AdminHeader() {
  const router = useRouter();

  async function handleLogout() {
    await logoutAdmin();
    router.push("/admin/login");
  }

  return (
    <header className="h-16 flex items-center justify-end gap-3 px-6 bg-white border-b border-brand-beige">
      <button className="relative p-2 rounded-xl hover:bg-brand-beige text-brand-gray transition-colors">
        <Bell className="w-5 h-5" />
        <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-brand-orange" />
      </button>
      <div className="w-8 h-8 rounded-lg bg-brand-beige flex items-center justify-center text-xs font-bold text-brand-gray">
        A
      </div>
      <span className="text-sm font-medium text-brand-dark">관리자</span>
      <button onClick={handleLogout} className="p-2 rounded-xl hover:bg-red-50 text-brand-gray hover:text-red-500 transition-colors ml-2" title="로그아웃">
        <LogOut className="w-4 h-4" />
      </button>
    </header>
  );
}
