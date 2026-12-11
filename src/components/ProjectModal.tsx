"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Cpu,
  ExternalLink,
  FolderGit2,
  Github,
  Layers,
  Link2,
  Sparkles,
  Target,
  X,
} from "lucide-react";
import type { ProjectItem } from "@/i18n/translations";
import { useLanguage } from "./LanguageProvider";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onPlaceholderLink?: (label: string, projectName: string) => void;
}

export function ProjectModal({
  project,
  onClose,
  onPlaceholderLink,
}: ProjectModalProps) {
  const { t } = useLanguage();

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  const isPlaceholderUrl = (url?: string) =>
    !url || url.startsWith("#") || url.startsWith("[");

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#090B10]/75 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            key="project-modal-panel"
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[#E5E3DB] bg-white shadow-2xl dark:border-[#1E2538] dark:bg-[#121622]"
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#E5E3DB] bg-[#F7F6F2]/80 px-6 py-5 dark:border-[#1E2538] dark:bg-[#0D111B]">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#0284C7]/20 bg-[#0284C7]/[0.08] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#0284C7] dark:border-[#38BDF8]/20 dark:bg-[#38BDF8]/10 dark:text-[#38BDF8]">
                    <FolderGit2 className="h-3.5 w-3.5" />
                    {project.badge}
                  </span>
                  {project.featured && (
                    <span className="inline-flex items-center gap-1 rounded-lg border border-[#881337]/25 bg-[#881337]/10 px-2.5 py-1 text-[11px] font-semibold text-[#881337] dark:border-[#9F1239]/40 dark:bg-[#9F1239]/20 dark:text-[#FDA4AF]">
                      <Sparkles className="h-3 w-3" />
                      {t.projects.featuredBadge}
                    </span>
                  )}
                  <span className="font-mono text-xs text-[#475569] dark:text-[#94A3B8]">
                    {project.categoryLabel}
                  </span>
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-3 text-xl font-bold tracking-tight text-[#0F172A] sm:text-2xl dark:text-[#F8FAFC]"
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={t.modal.closeAria}
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#E5E3DB] bg-white text-[#475569] transition-colors hover:border-[#881337]/40 hover:text-[#881337] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7] dark:border-[#1E2538] dark:bg-[#121622] dark:text-[#94A3B8] dark:hover:border-[#9F1239]/60 dark:hover:text-[#FDA4AF] dark:focus-visible:outline-[#38BDF8]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Modal Scrollable Body */}
            <div className="space-y-6 overflow-y-auto px-6 py-6">
              {/* 1. Problem Solved */}
              <section className="rounded-xl border border-[#E5E3DB] bg-[#F7F6F2]/70 p-4 sm:p-5 dark:border-[#1E2538] dark:bg-[#0D111B]">
                <div className="mb-2.5 flex items-center gap-2">
                  <Target className="h-4 w-4 text-[#881337] dark:text-[#FDA4AF]" />
                  <h4 className="font-mono text-xs font-semibold tracking-wider text-[#0F172A] uppercase dark:text-[#F8FAFC]">
                    {t.modal.problemHeading}
                  </h4>
                </div>
                <p className="text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                  {project.caseStudy.problem}
                </p>
              </section>

              {/* 2. Architecture & Technical Details */}
              <section>
                <div className="mb-2.5 flex items-center gap-2">
                  <Cpu className="h-4 w-4 text-[#0284C7] dark:text-[#38BDF8]" />
                  <h4 className="font-mono text-xs font-semibold tracking-wider text-[#0F172A] uppercase dark:text-[#F8FAFC]">
                    {t.modal.architectureHeading}
                  </h4>
                </div>
                <p className="text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                  {project.caseStudy.architectureSummary}
                </p>
                <ul className="mt-3 space-y-2">
                  {project.caseStudy.architecturePoints.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-[#0F172A] dark:text-[#F8FAFC]/90"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0284C7] dark:bg-[#38BDF8]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[#0284C7]/20 bg-[#0284C7]/[0.08] px-2.5 py-1 font-mono text-[11px] font-medium text-[#0284C7] dark:border-[#38BDF8]/20 dark:bg-[#38BDF8]/10 dark:text-[#38BDF8]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </section>

              {/* 3. Key Features */}
              <section>
                <div className="mb-2.5 flex items-center gap-2">
                  <Layers className="h-4 w-4 text-[#0284C7] dark:text-[#38BDF8]" />
                  <h4 className="font-mono text-xs font-semibold tracking-wider text-[#0F172A] uppercase dark:text-[#F8FAFC]">
                    {t.modal.highlightsHeading}
                  </h4>
                </div>
                <ul className="space-y-2 rounded-xl border border-[#E5E3DB] bg-[#F7F6F2]/70 p-4 dark:border-[#1E2538] dark:bg-[#0D111B]">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#0F172A] dark:text-[#F8FAFC]/90"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7] dark:text-[#38BDF8]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* 4. Links */}
              <section className="border-t border-[#E5E3DB] pt-5 dark:border-[#1E2538]">
                <div className="mb-3 flex items-center gap-2">
                  <Link2 className="h-4 w-4 text-[#0284C7] dark:text-[#38BDF8]" />
                  <h4 className="font-mono text-xs font-semibold tracking-wider text-[#0F172A] uppercase dark:text-[#F8FAFC]">
                    {t.modal.linksHeading}
                  </h4>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href={
                        isPlaceholderUrl(project.githubUrl)
                          ? "#projeler"
                          : project.githubUrl
                      }
                      target={
                        isPlaceholderUrl(project.githubUrl) ? undefined : "_blank"
                      }
                      rel={
                        isPlaceholderUrl(project.githubUrl)
                          ? undefined
                          : "noopener noreferrer"
                      }
                      onClick={(e) => {
                        if (isPlaceholderUrl(project.githubUrl)) {
                          e.preventDefault();
                          onPlaceholderLink?.(
                            t.projects.githubLabel,
                            project.shortTitle
                          );
                        }
                      }}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#881337] px-4 py-2.5 text-xs font-semibold text-[#F8FAFC] shadow-xs transition-colors hover:bg-[#9F1239] dark:bg-[#9F1239] dark:hover:bg-[#BE123C]"
                    >
                      <Github className="h-4 w-4" />
                      {t.modal.githubRepoButton}
                    </a>

                    {project.demoUrl && (
                      <a
                        href={
                          isPlaceholderUrl(project.demoUrl)
                            ? "#projeler"
                            : project.demoUrl
                        }
                        target={
                          isPlaceholderUrl(project.demoUrl) ? undefined : "_blank"
                        }
                        rel={
                          isPlaceholderUrl(project.demoUrl)
                            ? undefined
                            : "noopener noreferrer"
                        }
                        onClick={(e) => {
                          if (isPlaceholderUrl(project.demoUrl)) {
                            e.preventDefault();
                            onPlaceholderLink?.(
                              t.projects.liveDemoLabel,
                              project.shortTitle
                            );
                          }
                        }}
                        className="inline-flex items-center gap-2 rounded-xl border border-[#0284C7]/30 bg-[#0284C7]/10 px-4 py-2.5 text-xs font-semibold text-[#0284C7] transition-colors hover:border-[#0284C7]/60 hover:bg-[#0284C7]/15 dark:border-[#38BDF8]/30 dark:bg-[#38BDF8]/10 dark:text-[#38BDF8] dark:hover:border-[#38BDF8]/60 dark:hover:bg-[#38BDF8]/20"
                      >
                        <ExternalLink className="h-4 w-4" />
                        {t.modal.liveDemoButton}
                      </a>
                    )}
                  </div>

                  <span className="font-mono text-[11px] text-[#475569] dark:text-[#64748B]">
                    {t.modal.escHint}
                  </span>
                </div>
              </section>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
