"use client";

import { useLanguage } from "./LanguageProvider";

export function LanguageToggle() {
  const { locale, setLocale, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.nav.languageSwitchLabel}
      className="inline-flex h-9 items-center rounded-lg border border-[#E5E3DB] bg-white p-0.5 font-mono text-xs font-semibold shadow-2xs dark:border-[#1E2538] dark:bg-[#121622] dark:shadow-none"
    >
      <button
        type="button"
        onClick={() => setLocale("tr")}
        aria-pressed={locale === "tr"}
        className={`h-7 cursor-pointer rounded-md px-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0284C7] dark:focus-visible:outline-[#38BDF8] ${
          locale === "tr"
            ? "bg-[#881337] text-[#F8FAFC] dark:bg-[#9F1239]"
            : "text-[#475569] hover:text-[#0284C7] dark:text-[#94A3B8] dark:hover:text-[#38BDF8]"
        }`}
      >
        TR
      </button>
      <span
        aria-hidden="true"
        className="px-0.5 text-[10px] text-[#CBD5E1] dark:text-[#1E2538]"
      >
        |
      </span>
      <button
        type="button"
        onClick={() => setLocale("en")}
        aria-pressed={locale === "en"}
        className={`h-7 cursor-pointer rounded-md px-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0284C7] dark:focus-visible:outline-[#38BDF8] ${
          locale === "en"
            ? "bg-[#881337] text-[#F8FAFC] dark:bg-[#9F1239]"
            : "text-[#475569] hover:text-[#0284C7] dark:text-[#94A3B8] dark:hover:text-[#38BDF8]"
        }`}
      >
        EN
      </button>
    </div>
  );
}
