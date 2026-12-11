"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { useLanguage } from "./LanguageProvider";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const { t } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div
        className="h-9 w-9 rounded-lg border border-[#E5E3DB] bg-white/90 dark:border-[#1E2538] dark:bg-[#121622]"
        aria-hidden="true"
      />
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? t.nav.switchToLight : t.nav.switchToDark}
      title={isDark ? t.nav.lightThemeTitle : t.nav.darkThemeTitle}
      className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#E5E3DB] bg-white text-[#0284C7] shadow-2xs transition-colors hover:border-[#0284C7]/40 hover:bg-[#0284C7]/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7] dark:border-[#1E2538] dark:bg-[#121622] dark:text-[#38BDF8] dark:hover:border-[#38BDF8]/50 dark:hover:bg-[#38BDF8]/10 dark:focus-visible:outline-[#38BDF8]"
    >
      {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}
