"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  TRANSLATIONS,
  type Locale,
  type TranslationBundle,
} from "@/i18n/translations";

const STORAGE_KEY = "portfolio-locale";

interface LanguageContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  t: TranslationBundle;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("tr");
  const [hydrated, setHydrated] = useState(false);

  // Hydrate saved locale from localStorage on client mount
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "tr" || saved === "en") {
        setLocaleState(saved);
      }
    } catch {
      // Ignore storage access errors
    } finally {
      setHydrated(true);
    }
  }, []);

  // Sync <html lang>, document.title, and localStorage whenever locale changes
  useEffect(() => {
    const nextTitle = TRANSLATIONS[locale].meta.title;
    document.documentElement.lang = locale;
    document.title = nextTitle;

    // Next.js App Router metadata reconciliation can overwrite <title> right after hydration
    const frameId = window.requestAnimationFrame(() => {
      document.documentElement.lang = locale;
      document.title = nextTitle;
    });

    if (hydrated) {
      try {
        window.localStorage.setItem(STORAGE_KEY, locale);
      } catch {
        // Ignore storage write errors
      }
    }

    return () => window.cancelAnimationFrame(frameId);
  }, [locale, hydrated]);

  const setLocale = (next: Locale) => {
    setLocaleState(next);
  };

  const toggleLocale = () => {
    setLocaleState((prev) => (prev === "tr" ? "en" : "tr"));
  };

  return (
    <LanguageContext.Provider
      value={{
        locale,
        setLocale,
        toggleLocale,
        t: TRANSLATIONS[locale],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
