"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  ExternalLink,
  FolderGit2,
  Github,
  Info,
  Sparkles,
} from "lucide-react";
import type { ProjectCategoryId, ProjectItem } from "@/i18n/translations";
import { useLanguage } from "./LanguageProvider";
import { Reveal, SectionHeader } from "./MotionWrapper";
import { ProjectModal } from "./ProjectModal";

export function Projects() {
  const { t } = useLanguage();
  const [activeCategoryId, setActiveCategoryId] =
    useState<ProjectCategoryId>("all");
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    null
  );
  const [linkNotice, setLinkNotice] = useState<string | null>(null);

  const filteredProjects =
    activeCategoryId === "all"
      ? t.projects.items
      : t.projects.items.filter(
          (project) => project.categoryId === activeCategoryId
        );

  const selectedProject =
    selectedProjectId !== null
      ? t.projects.items.find((p) => p.id === selectedProjectId) ?? null
      : null;

  const isPlaceholderUrl = (url?: string) =>
    !url || url.startsWith("#") || url.startsWith("[");

  const showPlaceholderNotice = (label: string, projectName: string) => {
    setLinkNotice(t.projects.placeholderNotice(projectName, label));
    window.setTimeout(() => setLinkNotice(null), 4500);
  };

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    url: string | undefined,
    label: string,
    projectName: string
  ) => {
    e.stopPropagation();
    if (isPlaceholderUrl(url)) {
      e.preventDefault();
      showPlaceholderNotice(label, projectName);
    }
  };

  return (
    <section
      id="projeler"
      className="border-b border-[#E5E3DB] py-20 sm:py-24 dark:border-[#1E2538]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            index="03"
            eyebrow={t.projects.eyebrow}
            title={t.projects.title}
            description={t.projects.description}
          />

          {/* Category Filter Tabs */}
          <Reveal className="mb-10 flex flex-wrap gap-2">
            {t.projects.categories.map((category) => {
              const isActive = activeCategoryId === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategoryId(category.id)}
                  aria-pressed={isActive}
                  className={`cursor-pointer rounded-xl px-3.5 py-2 text-xs font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7] dark:focus-visible:outline-[#38BDF8] ${
                    isActive
                      ? "bg-[#881337] text-[#F8FAFC] shadow-xs hover:bg-[#9F1239] dark:bg-[#9F1239] dark:hover:bg-[#BE123C]"
                      : "border border-[#E5E3DB] bg-white text-[#475569] hover:border-[#0284C7]/40 hover:text-[#0284C7] dark:border-[#1E2538] dark:bg-[#121622] dark:text-[#94A3B8] dark:hover:border-[#38BDF8]/50 dark:hover:text-[#38BDF8]"
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </Reveal>
        </div>

        {/* Optional Placeholder Link Notice */}
        <AnimatePresence>
          {linkNotice && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              role="status"
              className="mb-6 flex items-center gap-2.5 rounded-xl border border-[#0284C7]/25 bg-[#0284C7]/10 px-4 py-3 text-xs font-medium text-[#0284C7] dark:border-[#38BDF8]/25 dark:bg-[#38BDF8]/10 dark:text-[#38BDF8]"
            >
              <Info className="h-4 w-4 shrink-0" />
              <span>{linkNotice}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Projects Bento Grid */}
        <motion.div layout className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project: ProjectItem) => {
              const hoverAccentClass = project.featured
                ? "hover:border-[#881337] dark:hover:border-[#9F1239]"
                : "hover:border-[#0284C7] dark:hover:border-[#38BDF8]";

              return (
                <motion.article
                  layout
                  key={project.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => setSelectedProjectId(project.id)}
                  className={`group flex cursor-pointer flex-col justify-between rounded-2xl border border-[#E5E3DB] bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-7 dark:border-[#1E2538] dark:bg-[#121622] dark:shadow-none ${hoverAccentClass}`}
                >
                  <div>
                    {/* Top Row: Badges */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#0284C7]/20 bg-[#0284C7]/[0.08] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#0284C7] dark:border-[#38BDF8]/20 dark:bg-[#38BDF8]/10 dark:text-[#38BDF8]">
                          <FolderGit2 className="h-3.5 w-3.5" />
                          {project.badge}
                        </span>
                        {project.featured && (
                          <span className="inline-flex items-center gap-1 rounded-lg border border-[#881337]/25 bg-[#881337]/10 px-2.5 py-1 text-[11px] font-semibold text-[#881337] dark:border-[#9F1239]/40 dark:bg-[#9F1239]/18 dark:text-[#FDA4AF]">
                            <Sparkles className="h-3 w-3" />
                            {t.projects.featuredBadge}
                          </span>
                        )}
                      </div>
                      <span className="font-mono text-xs text-[#475569] dark:text-[#94A3B8]">
                        {project.categoryLabel}
                      </span>
                    </div>

                    {/* Title & Description */}
                    <h3 className="mt-4 text-xl font-bold tracking-tight text-[#0F172A] transition-colors group-hover:text-[#0284C7] dark:text-[#F8FAFC] dark:group-hover:text-[#38BDF8]">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#475569] sm:text-base dark:text-[#94A3B8]">
                      {project.description}
                    </p>

                    {/* Highlights */}
                    <div className="mt-5 rounded-xl border border-[#E5E3DB]/80 bg-[#F7F6F2] p-4 dark:border-[#1E2538] dark:bg-[#0D111B]">
                      <p className="mb-3 font-mono text-[11px] font-semibold tracking-wider text-[#475569] uppercase dark:text-[#94A3B8]">
                        {t.projects.highlightsLabel}
                      </p>
                      <ul className="grid grid-cols-1 gap-2 text-sm text-[#0F172A] dark:text-[#F8FAFC]/90">
                        {project.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7] dark:text-[#38BDF8]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Footer: Tech Stack + Actions */}
                  <div className="mt-6 space-y-4 border-t border-[#E5E3DB] pt-5 dark:border-[#1E2538]">
                    {/* Ice-Blue Tech Tags */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[#0284C7]/20 bg-[#0284C7]/[0.08] px-2.5 py-1 font-mono text-[11px] font-medium text-[#0284C7] dark:border-[#38BDF8]/20 dark:bg-[#38BDF8]/10 dark:text-[#38BDF8]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap items-center justify-between gap-2.5">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedProjectId(project.id);
                        }}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#881337] px-3.5 py-2 text-xs font-semibold text-[#F8FAFC] transition-colors hover:bg-[#9F1239] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7] dark:bg-[#9F1239] dark:hover:bg-[#BE123C] dark:focus-visible:outline-[#38BDF8]"
                      >
                        {t.projects.viewDetails}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>

                      <div className="flex flex-wrap items-center gap-2">
                        <a
                          href={
                            isPlaceholderUrl(project.githubUrl)
                              ? "#projeler"
                              : project.githubUrl
                          }
                          target={
                            isPlaceholderUrl(project.githubUrl)
                              ? undefined
                              : "_blank"
                          }
                          rel={
                            isPlaceholderUrl(project.githubUrl)
                              ? undefined
                              : "noopener noreferrer"
                          }
                          onClick={(e) =>
                            handleLinkClick(
                              e,
                              project.githubUrl,
                              t.projects.githubLabel,
                              project.shortTitle
                            )
                          }
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E3DB] bg-[#F7F6F2] px-3 py-2 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#0284C7]/50 hover:text-[#0284C7] dark:border-[#1E2538] dark:bg-[#0D111B] dark:text-[#F8FAFC] dark:hover:border-[#38BDF8]/50 dark:hover:text-[#38BDF8]"
                        >
                          <Github className="h-3.5 w-3.5 text-[#0284C7] dark:text-[#38BDF8]" />
                          {t.projects.githubLabel}
                        </a>

                        {project.demoUrl && (
                          <a
                            href={
                              isPlaceholderUrl(project.demoUrl)
                                ? "#projeler"
                                : project.demoUrl
                            }
                            target={
                              isPlaceholderUrl(project.demoUrl)
                                ? undefined
                                : "_blank"
                            }
                            rel={
                              isPlaceholderUrl(project.demoUrl)
                                ? undefined
                                : "noopener noreferrer"
                            }
                            onClick={(e) =>
                              handleLinkClick(
                                e,
                                project.demoUrl,
                                t.projects.liveDemoLabel,
                                project.shortTitle
                              )
                            }
                            className="inline-flex items-center gap-1.5 rounded-lg border border-[#0284C7]/25 bg-[#0284C7]/[0.08] px-3 py-2 text-xs font-semibold text-[#0284C7] transition-colors hover:border-[#0284C7]/55 hover:bg-[#0284C7]/15 dark:border-[#38BDF8]/25 dark:bg-[#38BDF8]/10 dark:text-[#38BDF8] dark:hover:border-[#38BDF8]/55 dark:hover:bg-[#38BDF8]/20"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            {t.projects.liveDemoLabel}
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProjectId(null)}
        onPlaceholderLink={showPlaceholderNotice}
      />
    </section>
  );
}
