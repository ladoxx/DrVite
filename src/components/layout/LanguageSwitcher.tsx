"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { useTransition } from "react";
import { Globe } from "lucide-react";
import { cn } from "@/lib/utils";

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  function switchTo(next: "ko" | "en") {
    if (next === locale) return;
    startTransition(() => {
      router.replace(pathname, { locale: next });
    });
  }

  return (
    <div className="flex items-center gap-1 text-sm font-semibold">
      <button
        onClick={() => switchTo("ko")}
        disabled={isPending}
        className={cn(
          "px-2 py-1 rounded-lg transition-all",
          locale === "ko"
            ? "bg-brand-green/10 text-brand-green"
            : "text-brand-gray/40 hover:text-brand-gray"
        )}
      >
        KR
      </button>
      <span className="text-brand-gray/20">|</span>
      <button
        onClick={() => switchTo("en")}
        disabled={isPending}
        className={cn(
          "px-2 py-1 rounded-lg transition-all",
          locale === "en"
            ? "bg-brand-green/10 text-brand-green"
            : "text-brand-gray/40 hover:text-brand-gray"
        )}
      >
        EN
      </button>
    </div>
  );
}
