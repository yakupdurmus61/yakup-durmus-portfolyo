"use client";

import {
  Blocks,
  Database,
  GraduationCap,
  Layout,
  Workflow,
} from "lucide-react";
import { EDUCATION, FOCUS_AREAS } from "@/data/portfolio";
import { Reveal, SectionHeader } from "./MotionWrapper";

const FOCUS_ICONS = [Blocks, Database, Workflow, Layout] as const;

export function About() {
  return (
    <section
      id="hakkimda"
      className="border-b border-[#E5E3DB] py-20 sm:py-24 dark:border-[#1E2538]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="01"
          eyebrow="Hakkımda & Eğitim"
          title="Mühendislik Yaklaşımı ve Akademik Altyapı"
          description="Gerçek dünya problemlerini çözen yazılım mimarileri, veritabanı yönetimi, ERP entegrasyon süreçleri ve kullanıcı dostu arayüzler geliştirmeye odaklanıyorum."
        />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Education Bento Card */}
          <Reveal className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-[#E5E3DB] bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0284C7]/40 hover:shadow-md sm:p-7 dark:border-[#1E2538] dark:bg-[#121622] dark:shadow-none dark:hover:border-[#38BDF8]/50">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#0284C7]/20 bg-[#0284C7]/10 text-[#0284C7] dark:border-[#38BDF8]/25 dark:bg-[#38BDF8]/10 dark:text-[#38BDF8]">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <span className="rounded-full border border-[#881337]/25 bg-[#881337]/10 px-3 py-1 font-mono text-xs font-semibold text-[#881337] dark:border-[#9F1239]/40 dark:bg-[#9F1239]/15 dark:text-[#FDA4AF]">
                    {EDUCATION.grade}
                  </span>
                </div>

                <p className="mt-6 font-mono text-xs font-medium tracking-wider text-[#475569] uppercase dark:text-[#94A3B8]">
                  Lisans Eğitimi
                </p>
                <h3 className="mt-1.5 text-xl font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
                  {EDUCATION.university}
                </h3>
                <p className="mt-1 text-base font-medium text-[#0284C7] dark:text-[#38BDF8]">
                  {EDUCATION.department}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                  {EDUCATION.description}
                </p>
              </div>

              <div className="mt-6 border-t border-[#E5E3DB] pt-4 dark:border-[#1E2538]">
                <div className="flex items-center justify-between text-xs text-[#475569] dark:text-[#94A3B8]">
                  <span>Odak Disiplini</span>
                  <span className="font-mono font-medium text-[#0F172A] dark:text-[#F8FAFC]">
                    Sistem Analizi & Yazılım
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Focus Areas Bento Grid */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            {FOCUS_AREAS.map((area, idx) => {
              const Icon = FOCUS_ICONS[idx % FOCUS_ICONS.length];
              return (
                <Reveal key={area.title} delay={idx * 0.06}>
                  <div className="flex h-full flex-col rounded-2xl border border-[#E5E3DB] bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0284C7]/40 hover:shadow-md dark:border-[#1E2538] dark:bg-[#121622] dark:shadow-none dark:hover:border-[#38BDF8]/50">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#0284C7]/20 bg-[#0284C7]/10 text-[#0284C7] dark:border-[#38BDF8]/20 dark:bg-[#38BDF8]/10 dark:text-[#38BDF8]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="mt-4 text-base font-semibold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
                      {area.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                      {area.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
