"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function Reveal({ children, className, delay = 0 }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
}: SectionHeaderProps) {
  return (
    <Reveal className="mb-10 max-w-2xl">
      <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs font-medium tracking-wider text-[#0284C7] uppercase dark:text-[#38BDF8]">
        <span className="rounded border border-[#0284C7]/25 bg-[#0284C7]/10 px-1.5 py-0.5 dark:border-[#38BDF8]/25 dark:bg-[#38BDF8]/10">
          {index}
        </span>
        <span>{eyebrow}</span>
      </div>
      <h2 className="text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl dark:text-[#F8FAFC]">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base leading-relaxed text-[#475569] dark:text-[#94A3B8]">
          {description}
        </p>
      )}
    </Reveal>
  );
}
