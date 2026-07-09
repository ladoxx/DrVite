"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ShoppingBag } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Navbar() {
  const t = useTranslations("nav");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const NAV_LINKS = [
    { href: "/products", label: t("products") },
    { href: "/certificates", label: t("certificates") },
    { href: "/company", label: t("company") },
    { href: "/b2b", label: t("b2b") },
    { href: "/impact", label: "Impact" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          scrolled
            ? "bg-white/80 backdrop-blur-xl shadow-[0_1px_0_0_rgba(0,0,0,0.04)]"
            : "bg-transparent"
        )}
      >
        <nav className="section-padding flex items-center justify-between h-16 md:h-20 max-w-[1400px] mx-auto">
          <Link href="/" className="text-xl md:text-2xl font-extrabold tracking-tight text-brand-dark-green">
            Dr.<span className="text-brand-green">Vite</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <ul className="flex items-center gap-8 text-[15px] font-medium">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href as any}
                    className="text-brand-dark/80 hover:text-brand-green transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <LanguageSwitcher />
          </div>

          <button
            onClick={() => setMobileOpen(true)}
            className="md:hidden p-2 -mr-2 text-brand-dark/70 hover:text-brand-dark"
            aria-label="메뉴 열기"
          >
            <Menu className="w-6 h-6" />
          </button>
        </nav>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] bg-white flex flex-col"
          >
            <div className="flex items-center justify-between h-16 md:h-20 section-padding">
              <Link href="/" className="text-xl font-extrabold text-brand-dark-green" onClick={() => setMobileOpen(false)}>
                Dr.<span className="text-brand-green">Vite</span>
              </Link>
              <button
                onClick={() => setMobileOpen(false)}
                className="p-2 -mr-2 text-brand-dark/70"
                aria-label="메뉴 닫기"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="px-6 pt-4 flex justify-start">
              <LanguageSwitcher />
            </div>
            <ul className="flex flex-col gap-2 px-6 pt-4 text-2xl font-semibold text-brand-dark">
              {NAV_LINKS.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.05 }}
                >
                  <Link
                    href={link.href as any}
                    onClick={() => setMobileOpen(false)}
                    className="block py-3 hover:text-brand-green transition-colors"
                  >
                    {link.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
