"use client";

import { ArrowUp } from "lucide-react";
import { SHARED_CONFIG } from "@/i18n/translations";
import { useLanguage } from "./LanguageProvider";

export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-[#E5E3DB] bg-[#F1EFE9]/60 dark:border-[#1E2538] dark:bg-[#090B10]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-xs text-[#475569] sm:flex-row sm:px-6 lg:px-8 dark:text-[#94A3B8]">
        <div className="flex flex-col items-center gap-1 sm:flex-row sm:gap-3">
          <span className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
            © {year} {SHARED_CONFIG.name}
          </span>
          <span className="hidden text-[#CBD5E1] sm:inline dark:text-[#1E2538]">
            •
          </span>
          <span>{t.footer.builtWith}</span>
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#E5E3DB] bg-white px-3 py-1.5 font-medium text-[#0F172A] shadow-2xs transition-colors hover:border-[#0284C7]/45 hover:text-[#0284C7] dark:border-[#1E2538] dark:bg-[#121622] dark:text-[#F8FAFC] dark:shadow-none dark:hover:border-[#38BDF8]/50 dark:hover:text-[#38BDF8]"
        >
          {t.footer.backToTop}
          <ArrowUp className="h-3.5 w-3.5 text-[#0284C7] dark:text-[#38BDF8]" />
        </button>
      </div>
    </footer>
  );
}
