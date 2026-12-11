"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import {
  Cpu,
  Database,
  ExternalLink,
  Globe,
  Terminal,
} from "lucide-react";
import { SHARED_CONFIG, type TranslationBundle } from "@/i18n/translations";
import { useLanguage } from "./LanguageProvider";

interface TerminalEntry {
  id: number;
  command: string;
  output: TerminalOutput;
}

type TerminalOutput =
  | { kind: "help" }
  | { kind: "about" }
  | { kind: "projects" }
  | { kind: "skills" }
  | { kind: "contact" }
  | { kind: "error"; raw: string };

function normalizeCommand(raw: string): string {
  return raw
    .trim()
    .toLocaleLowerCase("tr-TR")
    .replace(/ı/g, "i")
    .replace(/ş/g, "s")
    .replace(/ğ/g, "g")
    .replace(/ü/g, "u")
    .replace(/ö/g, "o")
    .replace(/ç/g, "c");
}

export function InteractiveTerminal() {
  const { t } = useLanguage();
  const [input, setInput] = useState("");
  const [entries, setEntries] = useState<TerminalEntry[]>([]);
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);

  const outputRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const idRef = useRef(1);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [entries]);

  const executeCommand = (rawCommand: string) => {
    const trimmed = rawCommand.trim();
    if (!trimmed) return;

    const normalized = normalizeCommand(trimmed);

    setCmdHistory((prev) => [trimmed, ...prev.slice(0, 19)]);
    setHistoryIndex(-1);
    setInput("");

    if (normalized === "clear" || normalized === "cls" || normalized === "temizle") {
      setEntries([]);
      return;
    }

    let output: TerminalOutput;
    switch (normalized) {
      case "help":
      case "yardim":
        output = { kind: "help" };
        break;
      case "hakkimda":
      case "about":
        output = { kind: "about" };
        break;
      case "projeler":
      case "projects":
        output = { kind: "projects" };
        break;
      case "yetenekler":
      case "skills":
        output = { kind: "skills" };
        break;
      case "iletisim":
      case "contact":
        output = { kind: "contact" };
        break;
      default:
        output = { kind: "error", raw: trimmed };
    }

    const nextId = idRef.current++;
    setEntries((prev) => [...prev, { id: nextId, command: trimmed, output }]);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    executeCommand(input);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const nextIndex = Math.min(historyIndex + 1, cmdHistory.length - 1);
      setHistoryIndex(nextIndex);
      setInput(cmdHistory[nextIndex]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInput("");
      } else {
        const nextIndex = historyIndex - 1;
        setHistoryIndex(nextIndex);
        setInput(cmdHistory[nextIndex]);
      }
    }
  };

  const handleChipClick = (cmd: string) => {
    executeCommand(cmd);
    inputRef.current?.focus();
  };

  return (
    <div className="rounded-2xl border border-[#E5E3DB] bg-white p-6 shadow-sm backdrop-blur-xs dark:border-[#1E2538] dark:bg-[#121622]">
      {/* Terminal Top Bar */}
      <div className="flex items-center justify-between border-b border-[#E5E3DB] pb-4 dark:border-[#1E2538]">
        <div className="flex items-center gap-2 font-mono text-xs font-medium text-[#475569] dark:text-[#94A3B8]">
          <Terminal className="h-3.5 w-3.5 text-[#0284C7] dark:text-[#38BDF8]" />
          <span>{t.terminal.fileName}</span>
          <span className="rounded border border-[#0284C7]/20 bg-[#0284C7]/[0.08] px-1.5 py-0.5 text-[10px] font-semibold text-[#0284C7] dark:border-[#38BDF8]/20 dark:bg-[#38BDF8]/10 dark:text-[#38BDF8]">
            {t.terminal.interactiveBadge}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#881337] dark:bg-[#9F1239]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#E5E3DB] dark:bg-[#1E2538]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#0284C7] dark:bg-[#38BDF8]" />
        </div>
      </div>

      {/* Default Engineering Spec Rows */}
      <dl className="mt-5 space-y-3.5 text-sm">
        <div className="flex items-start justify-between gap-4 border-b border-[#E5E3DB]/70 pb-3 dark:border-[#1E2538]/80">
          <dt className="font-mono text-xs text-[#475569] dark:text-[#94A3B8]">
            {t.terminal.specs.universityLabel}
          </dt>
          <dd className="text-right font-medium text-[#0F172A] dark:text-[#F8FAFC]">
            {t.terminal.specs.universityValue}
            <span className="block text-xs font-normal text-[#475569] dark:text-[#94A3B8]">
              {t.terminal.specs.universitySub}
            </span>
          </dd>
        </div>

        <div className="flex items-start justify-between gap-4 border-b border-[#E5E3DB]/70 pb-3 dark:border-[#1E2538]/80">
          <dt className="font-mono text-xs text-[#475569] dark:text-[#94A3B8]">
            {t.terminal.specs.specialtyLabel}
          </dt>
          <dd className="text-right font-medium text-[#0F172A] dark:text-[#F8FAFC]">
            {t.terminal.specs.specialtyValue}
          </dd>
        </div>

        <div className="flex items-start justify-between gap-4 border-b border-[#E5E3DB]/70 pb-3 dark:border-[#1E2538]/80">
          <dt className="font-mono text-xs text-[#475569] dark:text-[#94A3B8]">
            {t.terminal.specs.focusLabel}
          </dt>
          <dd className="text-right font-medium text-[#0F172A] dark:text-[#F8FAFC]">
            {t.terminal.specs.focusValue}
          </dd>
        </div>

        <div className="flex items-start justify-between gap-4">
          <dt className="font-mono text-xs text-[#475569] dark:text-[#94A3B8]">
            {t.terminal.specs.communityLabel}
          </dt>
          <dd className="text-right font-medium text-[#0F172A] dark:text-[#F8FAFC]">
            {t.terminal.specs.communityValue}
          </dd>
        </div>
      </dl>

      {/* Quick Pillar Chips */}
      <div className="mt-5 grid grid-cols-3 gap-2 border-t border-[#E5E3DB] pt-4 dark:border-[#1E2538]">
        <div className="flex flex-col items-center rounded-xl border border-[#E5E3DB]/80 bg-[#F7F6F2] px-2 py-2 text-center dark:border-[#1E2538] dark:bg-[#0D111B]">
          <Globe className="h-4 w-4 text-[#0284C7] dark:text-[#38BDF8]" />
          <span className="mt-1 text-[11px] font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
            {t.terminal.pillars.webCloud}
          </span>
        </div>
        <div className="flex flex-col items-center rounded-xl border border-[#E5E3DB]/80 bg-[#F7F6F2] px-2 py-2 text-center dark:border-[#1E2538] dark:bg-[#0D111B]">
          <Cpu className="h-4 w-4 text-[#0284C7] dark:text-[#38BDF8]" />
          <span className="mt-1 text-[11px] font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
            {t.terminal.pillars.csharpOop}
          </span>
        </div>
        <div className="flex flex-col items-center rounded-xl border border-[#E5E3DB]/80 bg-[#F7F6F2] px-2 py-2 text-center dark:border-[#1E2538] dark:bg-[#0D111B]">
          <Database className="h-4 w-4 text-[#0284C7] dark:text-[#38BDF8]" />
          <span className="mt-1 text-[11px] font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
            {t.terminal.pillars.sqlErp}
          </span>
        </div>
      </div>

      {/* Interactive CLI Console */}
      <div className="mt-5 rounded-xl border border-[#E5E3DB] bg-[#F7F6F2] p-3.5 font-mono text-xs dark:border-[#1E2538] dark:bg-[#090B10]">
        {/* Output History */}
        {entries.length > 0 && (
          <div
            ref={outputRef}
            aria-live="polite"
            className="mb-3 max-h-52 space-y-3 overflow-y-auto border-b border-[#E5E3DB] pb-3 pr-1 dark:border-[#1E2538]"
          >
            {entries.map((entry) => (
              <div key={entry.id} className="space-y-1.5">
                <div className="flex items-center gap-1.5 text-[11px]">
                  <span className="font-semibold text-[#881337] dark:text-[#FDA4AF]">
                    yakup@portfolio:~$
                  </span>
                  <span className="text-[#0F172A] dark:text-[#F8FAFC]">
                    {entry.command}
                  </span>
                </div>
                <div className="pl-2 text-[11px] leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                  <TerminalOutputRenderer output={entry.output} t={t} />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Command Input Line */}
        <form onSubmit={handleSubmit} className="flex items-center gap-1.5">
          <label
            htmlFor="hero-terminal-input"
            className="shrink-0 font-semibold text-[#881337] dark:text-[#FDA4AF]"
          >
            yakup@portfolio:~$
          </label>
          <input
            ref={inputRef}
            id="hero-terminal-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={t.terminal.inputPlaceholder}
            autoComplete="off"
            spellCheck={false}
            aria-label={t.terminal.inputAriaLabel}
            className="min-w-0 flex-1 bg-transparent text-xs text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none dark:text-[#F8FAFC] dark:placeholder:text-[#64748B]"
          />
        </form>

        {/* Clickable Command Hint Chips */}
        <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-[#E5E3DB]/80 pt-2.5 dark:border-[#1E2538]/80">
          <span className="mr-0.5 text-[10px] text-[#475569] dark:text-[#64748B]">
            {t.terminal.commandsLabel}
          </span>
          {t.terminal.quickCommands.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => handleChipClick(cmd)}
              className="cursor-pointer rounded-md border border-[#0284C7]/20 bg-[#0284C7]/[0.08] px-2 py-0.5 text-[10px] font-medium text-[#0284C7] transition-colors hover:border-[#0284C7]/50 hover:bg-[#0284C7]/15 dark:border-[#38BDF8]/20 dark:bg-[#38BDF8]/10 dark:text-[#38BDF8] dark:hover:border-[#38BDF8]/50 dark:hover:bg-[#38BDF8]/20"
            >
              {cmd}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function TerminalOutputRenderer({
  output,
  t,
}: {
  output: TerminalOutput;
  t: TranslationBundle;
}) {
  switch (output.kind) {
    case "help":
      return (
        <ul className="space-y-1">
          {t.terminal.helpItems.map((item) => (
            <li key={item.cmd}>
              <span className="font-semibold text-[#0284C7] dark:text-[#38BDF8]">
                {item.cmd}
              </span>{" "}
              — {item.desc}
            </li>
          ))}
        </ul>
      );

    case "about":
      return (
        <div className="space-y-1">
          <p className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
            {SHARED_CONFIG.name} — {t.hero.role}
          </p>
          <p>
            {t.about.university} · {t.about.department} ({t.about.grade})
          </p>
          <p>{t.hero.summary}</p>
        </div>
      );

    case "projects":
      return (
        <ul className="space-y-1.5">
          {t.projects.items.map((project) => (
            <li key={project.id} className="flex items-start justify-between gap-2">
              <span className="text-[#0F172A] dark:text-[#F8FAFC]">
                • {project.shortTitle}{" "}
                <span className="text-[#475569] dark:text-[#64748B]">
                  [{project.categoryLabel}]
                </span>
              </span>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-0.5 text-[#0284C7] underline-offset-2 hover:underline dark:text-[#38BDF8]"
              >
                GitHub
                <ExternalLink className="h-2.5 w-2.5" />
              </a>
            </li>
          ))}
        </ul>
      );

    case "skills":
      return (
        <div className="space-y-1.5">
          {t.skills.categories.map((cat) => (
            <div key={cat.id}>
              <span className="font-semibold text-[#0284C7] dark:text-[#38BDF8]">
                {cat.title}:
              </span>{" "}
              <span className="text-[#0F172A] dark:text-[#F8FAFC]">
                {cat.items.join(", ")}
              </span>
            </div>
          ))}
        </div>
      );

    case "contact":
      return (
        <div className="space-y-1">
          <div>
            <span className="text-[#475569] dark:text-[#64748B]">
              {t.terminal.emailLabel}
            </span>
            <a
              href={`mailto:${SHARED_CONFIG.social.email}`}
              className="text-[#0284C7] underline-offset-2 hover:underline dark:text-[#38BDF8]"
            >
              {SHARED_CONFIG.social.email}
            </a>
          </div>
          <div>
            <span className="text-[#475569] dark:text-[#64748B]">
              {t.terminal.githubLabel}
            </span>
            <a
              href={SHARED_CONFIG.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0284C7] underline-offset-2 hover:underline dark:text-[#38BDF8]"
            >
              {SHARED_CONFIG.social.githubDisplay}
            </a>
          </div>
          <div>
            <span className="text-[#475569] dark:text-[#64748B]">
              {t.terminal.linkedinLabel}
            </span>
            <a
              href={SHARED_CONFIG.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0284C7] underline-offset-2 hover:underline dark:text-[#38BDF8]"
            >
              {SHARED_CONFIG.social.linkedinDisplay}
            </a>
          </div>
        </div>
      );

    case "error":
      return (
        <p className="text-[#881337] dark:text-[#FDA4AF]">
          {t.terminal.unknownPrefix}&ldquo;{output.raw}&rdquo;
          {t.terminal.unknownSuffix}
          <span className="font-semibold text-[#0284C7] dark:text-[#38BDF8]">
            {t.terminal.helpCmd}
          </span>
          .
        </p>
      );
  }
}
