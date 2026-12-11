"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Download,
  Mail,
  MapPin,
  CheckCircle2,
} from "lucide-react";
import { SHARED_CONFIG } from "@/i18n/translations";
import { useLanguage } from "./LanguageProvider";
import { InteractiveTerminal } from "./InteractiveTerminal";

export function Hero() {
  const { t } = useLanguage();
  const [cvNotice, setCvNotice] = useState(false);

  const handleCvClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (SHARED_CONFIG.cvUrl.startsWith("#")) {
      e.preventDefault();
      setCvNotice(true);
      window.setTimeout(() => setCvNotice(false), 4500);
    }
  };

  return (
    <section className="relative overflow-hidden border-b border-[#E5E3DB] dark:border-[#1E2538]">
      {/* Ambient Radial Glows (Top-left Burgundy + Top-right Ice Blue, 10-12% opacity) */}
      <div
        aria-hidden="true"
        className="hero-ambient-glow pointer-events-none absolute inset-0"
      />

      {/* Subtle Engineering Dot Grid Backdrop */}
      <div
        aria-hidden="true"
        className="bg-engineering-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_55%,transparent_100%)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Main Content */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            {/* Status & Location Pill */}
            <div className="mb-6 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E5E3DB] bg-white px-3 py-1 text-xs font-medium text-[#0F172A] shadow-2xs dark:border-[#1E2538] dark:bg-[#121622] dark:text-[#F8FAFC]">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#38BDF8] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#0284C7] dark:bg-[#38BDF8]" />
                </span>
                {t.hero.availability}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E3DB] bg-white/80 px-3 py-1 font-mono text-xs text-[#475569] dark:border-[#1E2538] dark:bg-[#121622]/80 dark:text-[#94A3B8]">
                <MapPin className="h-3.5 w-3.5 text-[#0284C7] dark:text-[#38BDF8]" />
                {t.hero.location}
              </span>
            </div>

            {/* Name */}
            <h1 className="text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl lg:text-6xl dark:text-[#F8FAFC]">
              {SHARED_CONFIG.name}
            </h1>

            {/* Role / Title */}
            <p className="mt-4 text-lg font-semibold text-[#0284C7] sm:text-xl dark:text-[#38BDF8]">
              {t.hero.role}
            </p>

            {/* Summary */}
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg dark:text-[#94A3B8]">
              {t.hero.summary}
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {/* Primary Action: Burgundy Accent */}
              <a
                href="#projeler"
                className="inline-flex items-center gap-2 rounded-xl bg-[#881337] px-5 py-3 text-sm font-semibold text-[#F8FAFC] shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#9F1239] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7] dark:bg-[#9F1239] dark:hover:bg-[#BE123C] dark:focus-visible:outline-[#38BDF8]"
              >
                {t.hero.viewProjects}
                <ArrowRight className="h-4 w-4" />
              </a>

              {/* Secondary Action */}
              <a
                href={SHARED_CONFIG.cvUrl}
                onClick={handleCvClick}
                download={SHARED_CONFIG.cvUrl.endsWith(".pdf") ? true : undefined}
                className="inline-flex items-center gap-2 rounded-xl border border-[#E5E3DB] bg-white px-5 py-3 text-sm font-semibold text-[#0F172A] shadow-2xs transition-all hover:-translate-y-0.5 hover:border-[#0284C7]/50 hover:text-[#0284C7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7] dark:border-[#1E2538] dark:bg-[#121622] dark:text-[#F8FAFC] dark:hover:border-[#38BDF8]/50 dark:hover:text-[#38BDF8] dark:focus-visible:outline-[#38BDF8]"
              >
                <Download className="h-4 w-4 text-[#0284C7] dark:text-[#38BDF8]" />
                {t.hero.downloadCv}
              </a>

              {/* Tertiary Inline Link */}
              <a
                href="#iletisim"
                className="inline-flex items-center gap-2 rounded-xl border border-transparent px-4 py-3 text-sm font-semibold text-[#0284C7] transition-colors hover:bg-[#0284C7]/8 dark:text-[#38BDF8] dark:hover:bg-[#38BDF8]/10"
              >
                <Mail className="h-4 w-4" />
                {t.hero.contactMe}
              </a>
            </div>

            {/* Placeholder Notice for CV PDF */}
            {cvNotice && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                role="status"
                className="mt-4 inline-flex items-center gap-2 rounded-lg border border-[#0284C7]/25 bg-[#0284C7]/10 px-3.5 py-2 text-xs font-medium text-[#0284C7] dark:border-[#38BDF8]/25 dark:bg-[#38BDF8]/10 dark:text-[#38BDF8]"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>
                  {t.hero.cvNoticePrefix}
                  <code className="font-mono font-semibold">public/</code>
                  {t.hero.cvNoticeMid}
                  <code className="font-mono font-semibold">
                    src/i18n/translations.ts
                  </code>
                  {t.hero.cvNoticeSuffix}
                </span>
              </motion.div>
            )}
          </motion.div>

          {/* Right Interactive Engineering Terminal Card */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <InteractiveTerminal />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
