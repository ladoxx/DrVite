"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [showPw, setShowPw] = useState(false);

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    router.push("/admin/dashboard");
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-brand-beige via-white to-brand-green/5 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-sm bg-white rounded-3xl shadow-2xl shadow-brand-dark/[0.04] p-8 md:p-10"
      >
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-xl bg-brand-green flex items-center justify-center mx-auto mb-4">
            <span className="text-white font-extrabold">D</span>
          </div>
          <h1 className="text-2xl font-extrabold text-brand-dark">관리자 로그인</h1>
          <p className="text-sm text-brand-gray mt-1">Dr.Vite Admin</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-gray/40" />
            <input
              type="email"
              placeholder="이메일"
              defaultValue="admin@Dr.Vite.kr"
              className="w-full pl-11 pr-4 py-3.5 bg-brand-beige/50 rounded-xl text-sm text-brand-dark placeholder:text-brand-gray/40 border border-transparent focus:border-brand-green/30 focus:ring-4 focus:ring-brand-green/5 outline-none transition-all"
            />
          </div>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-gray/40" />
            <input
              type={showPw ? "text" : "password"}
              placeholder="비밀번호"
              defaultValue="password"
              className="w-full pl-11 pr-12 py-3.5 bg-brand-beige/50 rounded-xl text-sm text-brand-dark placeholder:text-brand-gray/40 border border-transparent focus:border-brand-green/30 focus:ring-4 focus:ring-brand-green/5 outline-none transition-all"
            />
            <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-gray/40 hover:text-brand-gray">
              {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          <button
            type="submit"
            className="w-full py-3.5 bg-brand-green text-white rounded-xl text-sm font-bold hover:bg-brand-dark-green transition-colors shadow-lg shadow-brand-green/25"
          >
            로그인
          </button>
        </form>
      </motion.div>
    </div>
  );
}
