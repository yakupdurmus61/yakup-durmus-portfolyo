"use client";

import { Cloud, Code2, Layers, Wrench } from "lucide-react";
import { SKILL_CATEGORIES, type SkillCategory } from "@/data/portfolio";
import { Reveal, SectionHeader } from "./MotionWrapper";

const ICON_MAP: Record<SkillCategory["icon"], typeof Code2> = {
  code: Code2,
  layers: Layers,
  cloud: Cloud,
  wrench: Wrench,
};

export function Skills() {
  return (
    <section
      id="yetenekler"
      className="border-b border-[#E5E3DB] bg-[#F1EFE9]/70 py-20 sm:py-24 dark:border-[#1E2538] dark:bg-[#0C0F17]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="02"
          eyebrow="Teknik Yetenekler"
          title="Teknoloji Yığını ve Mühendislik Araçları"
          description="Web, masaüstü yazılım geliştirme, veritabanı mimarisi ve sürüm kontrol süreçlerinde aktif olarak kullandığım diller ve teknolojiler."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = ICON_MAP[category.icon];
            return (
              <Reveal key={category.id} delay={idx * 0.06}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-[#E5E3DB] bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0284C7]/40 hover:shadow-md dark:border-[#1E2538] dark:bg-[#121622] dark:shadow-none dark:hover:border-[#38BDF8]/50">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#0284C7]/20 bg-[#0284C7]/10 text-[#0284C7] dark:border-[#38BDF8]/20 dark:bg-[#38BDF8]/10 dark:text-[#38BDF8]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="text-base font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
                            {category.title}
                          </h3>
                          <p className="text-xs text-[#475569] dark:text-[#94A3B8]">
                            {category.subtitle}
                          </p>
                        </div>
                      </div>
                      <span className="font-mono text-xs text-[#475569] dark:text-[#94A3B8]">
                        {String(category.items.length).padStart(2, "0")}
                      </span>
                    </div>

                    {/* Ice-Blue Tech Tags */}
                    <div className="mt-6 flex flex-wrap gap-2">
                      {category.items.map((skill) => (
                        <span
                          key={skill}
                          className="inline-flex items-center rounded-lg border border-[#0284C7]/20 bg-[#0284C7]/[0.08] px-3 py-1.5 font-mono text-xs font-medium text-[#0284C7] transition-colors hover:border-[#0284C7]/45 hover:bg-[#0284C7]/[0.14] dark:border-[#38BDF8]/20 dark:bg-[#38BDF8]/10 dark:text-[#38BDF8] dark:hover:border-[#38BDF8]/45 dark:hover:bg-[#38BDF8]/15"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
