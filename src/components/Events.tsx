"use client";

import { CalendarDays, Users } from "lucide-react";
import { EVENTS } from "@/data/portfolio";
import { Reveal, SectionHeader } from "./MotionWrapper";

export function Events() {
  return (
    <section
      id="etkinlikler"
      className="border-b border-[#E5E3DB] bg-[#F1EFE9]/70 py-20 sm:py-24 dark:border-[#1E2538] dark:bg-[#0C0F17]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="04"
          eyebrow="Etkinlikler & Deneyim"
          title="Teknoloji Toplulukları ve Etkinlikler"
          description="Sektör profesyonelleriyle bilgi paylaşımında bulunduğum, teknik atölyeler ve geliştirici buluşmalarına aktif katılım sağladığım topluluk etkinlikleri."
        />

        <div className="relative ml-3 border-l border-[#D6D3C9] pl-7 sm:ml-4 sm:pl-10 dark:border-[#1E2538]">
          <div className="space-y-6">
            {EVENTS.map((event, idx) => (
              <Reveal key={event.id} delay={idx * 0.08}>
                <div className="relative rounded-2xl border border-[#E5E3DB] bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0284C7]/45 hover:shadow-md dark:border-[#1E2538] dark:bg-[#121622] dark:shadow-none dark:hover:border-[#38BDF8]/50">
                  {/* Timeline Node */}
                  <span
                    aria-hidden="true"
                    className="absolute top-7 -left-[35px] flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#0284C7] bg-[#F1EFE9] sm:-left-[47px] dark:border-[#38BDF8] dark:bg-[#0C0F17]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#881337] dark:bg-[#9F1239]" />
                  </span>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0284C7]/20 bg-[#0284C7]/[0.08] px-3 py-0.5 font-mono text-xs font-semibold text-[#0284C7] dark:border-[#38BDF8]/20 dark:bg-[#38BDF8]/10 dark:text-[#38BDF8]">
                      <Users className="h-3 w-3" />
                      {event.organization}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E3DB] bg-[#F7F6F2] px-3 py-0.5 text-xs font-medium text-[#475569] dark:border-[#1E2538] dark:bg-[#0D111B] dark:text-[#94A3B8]">
                      <CalendarDays className="h-3 w-3 text-[#0284C7] dark:text-[#38BDF8]" />
                      {event.type}
                    </span>
                  </div>

                  <h3 className="mt-3.5 text-lg font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
                    {event.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                    {event.summary}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
