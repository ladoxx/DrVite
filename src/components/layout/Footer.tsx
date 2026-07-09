"use client";

import { Link } from "@/i18n/navigation";
import { ShoppingBag } from "lucide-react";
import { useTranslations } from "next-intl";

export default function Footer() {
  const t = useTranslations("footer");
  const tn = useTranslations("nav");

  const columns = [
    { category: t("products"), links: [
      { label: t("productIntro"), href: "/products" },
      { label: t("productIngredients"), href: "/products" },
      { label: t("productCert"), href: "/certificates" },
    ]},
    { category: t("brand"), links: [
      { label: t("brandStory"), href: "/company" },
      { label: t("manufacturing"), href: "/company" },
      { label: t("notice"), href: "#" },
    ]},
    { category: t("b2b"), links: [
      { label: t("oemIntro"), href: "/b2b" },
      { label: t("privateLabel"), href: "/b2b" },
      { label: t("shop"), href: "/buy" },
    ]},
  ];

  const marketplaces = [
    { name: "쿠팡", href: "#" },
    { name: "네이버", href: "#" },
    { name: "11번가", href: "#" },
    { name: "컬리", href: "#" },
  ];

  return (
    <footer className="bg-brand-dark text-white">
      <div className="section-padding max-w-[1400px] mx-auto pt-20 md:pt-28 pb-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
          <div className="lg:col-span-2">
            <Link href="/" className="text-2xl font-extrabold tracking-tight inline-block mb-6">
              Dr.<span className="text-brand-green">Vite</span>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed max-w-sm mb-8">{t("description")}</p>
            <div className="flex flex-wrap gap-2">
              {marketplaces.map((mp) => (
                <a key={mp.name} href={mp.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-white/70 hover:text-white px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-300">
                  <ShoppingBag className="w-3 h-3" />{mp.name}
                </a>
              ))}
            </div>
          </div>
          {columns.map((col) => (
            <div key={col.category}>
              <h4 className="text-sm font-semibold text-white/40 uppercase tracking-wider mb-4">{col.category}</h4>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href as any} className="text-sm text-white/60 hover:text-brand-green transition-colors duration-300">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="section-padding max-w-[1400px] mx-auto py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs">{t("copyright", { year: new Date().getFullYear() })}</p>
          <div className="flex gap-6">
            <Link href="#" className="text-white/30 text-xs hover:text-white/50 transition-colors">{t("privacy")}</Link>
            <Link href="#" className="text-white/30 text-xs hover:text-white/50 transition-colors">{t("terms")}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
