"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { SHARED_CONFIG } from "@/i18n/translations";
import { useLanguage } from "./LanguageProvider";
import { LanguageToggle } from "./LanguageToggle";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const { t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleBrandClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-200 ${
        scrolled
          ? "border-b border-[#E5E3DB]/90 bg-[#F7F6F2]/85 shadow-xs backdrop-blur-md dark:border-[#1E2538]/90 dark:bg-[#090B10]/85"
          : "border-b border-transparent bg-[#F7F6F2]/70 backdrop-blur-sm dark:bg-[#090B10]/70"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#"
          onClick={handleBrandClick}
          className="group flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0284C7] dark:focus-visible:outline-[#38BDF8]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#881337] font-mono text-xs font-bold tracking-tight text-[#F8FAFC] shadow-xs transition-all group-hover:scale-105 group-hover:bg-[#9F1239] dark:bg-[#9F1239] dark:group-hover:bg-[#BE123C]">
            {SHARED_CONFIG.initials}
          </span>
          <span className="text-sm font-semibold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
            {SHARED_CONFIG.name}
          </span>
        </a>

        {/* Desktop Nav */}
        <nav
          aria-label={t.nav.mainNavLabel}
          className="hidden items-center gap-1 md:flex"
        >
          {t.nav.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-[#475569] transition-colors hover:bg-[#0284C7]/8 hover:text-[#0284C7] dark:text-[#94A3B8] dark:hover:bg-[#38BDF8]/10 dark:hover:text-[#38BDF8]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions: Language Switcher + Theme Toggle + Mobile Menu */}
        <div className="flex items-center gap-2">
          <LanguageToggle />
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#E5E3DB] bg-white text-[#0F172A] transition-colors hover:border-[#0284C7]/40 hover:text-[#0284C7] md:hidden dark:border-[#1E2538] dark:bg-[#121622] dark:text-[#F8FAFC] dark:hover:border-[#38BDF8]/50 dark:hover:text-[#38BDF8]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            aria-label={t.nav.mobileNavLabel}
            className="overflow-hidden border-t border-[#E5E3DB] bg-[#F7F6F2]/95 backdrop-blur-md md:hidden dark:border-[#1E2538] dark:bg-[#090B10]/95"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3 sm:px-6">
              {t.nav.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#475569] transition-colors hover:bg-[#0284C7]/8 hover:text-[#0284C7] dark:text-[#94A3B8] dark:hover:bg-[#38BDF8]/10 dark:hover:text-[#38BDF8]"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
