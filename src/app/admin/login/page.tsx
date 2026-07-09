"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { Mail, Lock, Eye, EyeOff, Shield, ArrowRight, AlertCircle, CheckCircle2, RefreshCw } from "lucide-react";
import { checkAdminExists, createFirstAdmin, loginAdmin } from "@/lib/admin-auth";

export default function AdminLoginPage() {
  const router = useRouter();
  const [showPw, setShowPw] = useState(false);
  const [isSetup, setIsSetup] = useState<boolean | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPw, setConfirmPw] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    checkAdminExists().then(setIsSetup).catch(() => setIsSetup(true));
  }, []);

  async function handleSetup(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (password !== confirmPw) { setError("Passwords do not match"); return; }
    if (password.length < 8) { setError("Password must be at least 8 characters"); return; }
    setLoading(true);
    const result = await createFirstAdmin(email, password);
    setLoading(false);
    if (result.success) {
      setIsSetup(false);
      setPassword("");
      setConfirmPw("");
    } else {
      setError(result.error || "Setup failed");
    }
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const result = await loginAdmin(email, password);
    setLoading(false);
    if (result.success) {
      router.push("/admin/dashboard");
    } else {
      setError(result.error || "Login failed");
    }
  }

  if (isSetup === null) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-brand-beige via-white to-brand-green/5">
        <RefreshCw className="w-8 h-8 text-brand-green animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-brand-beige via-white to-brand-green/5 p-4">
      <motion.div
        key={isSetup ? "setup" : "login"}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-sm bg-white rounded-3xl shadow-2xl shadow-brand-dark/[0.04] p-8 md:p-10"
      >
        <div className="text-center mb-8">
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4 ${isSetup ? "bg-brand-orange" : "bg-brand-green"}`}>
            {isSetup ? <Shield className="w-6 h-6 text-white" /> : <span className="text-white font-extrabold">D</span>}
          </div>
          <h1 className="text-2xl font-extrabold text-brand-dark">
            {isSetup ? "초기 관리자 설정" : "관리자 로그인"}
          </h1>
          <p className="text-sm text-brand-gray mt-1">
            {isSetup ? "최초 1회만 진행됩니다" : "Dr.Vite Admin"}
          </p>
        </div>

        {isSetup && (
          <div className="mb-6 p-4 bg-brand-orange/5 rounded-2xl border border-brand-orange/10 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-brand-orange flex-shrink-0 mt-0.5" />
            <div className="text-xs text-brand-gray leading-relaxed">
              <p className="font-semibold text-brand-dark mb-1">최초 설치 안내</p>
              <p>관리자 계정이 없습니다. 아래 정보를 입력하여 최고 관리자 계정을 생성하세요. 이 설정은 단 한 번만 진행됩니다.</p>
            </div>
          </div>
        )}

        <form onSubmit={isSetup ? handleSetup : handleLogin} className="space-y-4">
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-gray/40" />
            <input
              type="email"
              placeholder="이메일"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoFocus
              className="w-full pl-11 pr-4 py-3.5 bg-brand-beige/50 rounded-xl text-sm text-brand-dark placeholder:text-brand-gray/40 border border-transparent focus:border-brand-green/30 focus:ring-4 focus:ring-brand-green/5 outline-none transition-all"
            />
          </div>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-gray/40" />
            <input
              type={showPw ? "text" : "password"}
              placeholder={isSetup ? "비밀번호 (8자 이상)" : "비밀번호"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full pl-11 pr-12 py-3.5 bg-brand-beige/50 rounded-xl text-sm text-brand-dark placeholder:text-brand-gray/40 border border-transparent focus:border-brand-green/30 focus:ring-4 focus:ring-brand-green/5 outline-none transition-all"
            />
            <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-gray/40 hover:text-brand-gray">
              {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>

          {isSetup && (
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-gray/40" />
              <input
                type={showPw ? "text" : "password"}
                placeholder="비밀번호 확인"
                value={confirmPw}
                onChange={(e) => setConfirmPw(e.target.value)}
                required
                className="w-full pl-11 pr-4 py-3.5 bg-brand-beige/50 rounded-xl text-sm text-brand-dark placeholder:text-brand-gray/40 border border-transparent focus:border-brand-green/30 focus:ring-4 focus:ring-brand-green/5 outline-none transition-all"
              />
            </div>
          )}

          {error && (
            <motion.div initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2 text-sm text-red-500 bg-red-50 rounded-xl px-4 py-3">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />{error}
            </motion.div>
          )}

          {isSetup && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2 text-xs text-brand-gray/50 bg-brand-beige/50 rounded-xl px-4 py-3">
              <CheckCircle2 className="w-4 h-4 text-brand-green flex-shrink-0" />
              비밀번호는 SHA-512 + salt로 안전하게 암호화되어 저장됩니다
            </motion.div>
          )}

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3.5 rounded-xl text-sm font-bold transition-all shadow-lg flex items-center justify-center gap-2 ${
              isSetup
                ? "bg-brand-orange text-white hover:bg-brand-orange/90 shadow-brand-orange/25"
                : "bg-brand-green text-white hover:bg-brand-dark-green shadow-brand-green/25"
            } disabled:opacity-50`}
          >
            {loading ? (
              <RefreshCw className="w-4 h-4 animate-spin" />
            ) : isSetup ? (
              <>관리자 계정 생성 <Shield className="w-4 h-4" /></>
            ) : (
              <>로그인 <ArrowRight className="w-4 h-4" /></>
            )}
          </button>
        </form>

        {!isSetup && (
          <p className="text-center text-xs text-brand-gray/40 mt-6">
            계정 관련 문의는 시스템 관리자에게 연락하세요
          </p>
        )}
      </motion.div>
    </div>
  );
}
