"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Mail,
  Send,
} from "lucide-react";
import { SHARED_CONFIG } from "@/i18n/translations";
import { useLanguage } from "./LanguageProvider";
import { Reveal, SectionHeader } from "./MotionWrapper";

export function Contact() {
  const { t } = useLanguage();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [errorKey, setErrorKey] = useState<"required" | "invalidEmail" | null>(
    null
  );
  const [copied, setCopied] = useState(false);

  const errorMessage =
    errorKey === "required"
      ? t.contact.form.errorRequired
      : errorKey === "invalidEmail"
        ? t.contact.form.errorInvalidEmail
        : null;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorKey(null);

    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorKey("required");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setErrorKey("invalidEmail");
      return;
    }

    setSubmitted(true);
    setName("");
    setEmail("");
    setMessage("");
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SHARED_CONFIG.social.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API unavailable in non-secure contexts
    }
  };

  const isPlaceholder = (value: string) =>
    value.startsWith("[") && value.endsWith("]");

  const socialCards = [
    {
      id: "github",
      label: "GitHub",
      value: SHARED_CONFIG.social.githubDisplay,
      href: isPlaceholder(SHARED_CONFIG.social.github)
        ? "#iletisim"
        : SHARED_CONFIG.social.github,
      description: t.contact.githubDesc,
      icon: Github,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      value: SHARED_CONFIG.social.linkedinDisplay,
      href: isPlaceholder(SHARED_CONFIG.social.linkedin)
        ? "#iletisim"
        : SHARED_CONFIG.social.linkedin,
      description: t.contact.linkedinDesc,
      icon: Linkedin,
    },
  ];

  return (
    <section id="iletisim" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="05"
          eyebrow={t.contact.eyebrow}
          title={t.contact.title}
          description={t.contact.description}
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Social & Direct Contact Cards */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            {socialCards.map((item, idx) => {
              const Icon = item.icon;
              const external = item.href.startsWith("http");
              return (
                <Reveal key={item.id} delay={idx * 0.06}>
                  <a
                    href={item.href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="group flex items-center justify-between gap-4 rounded-2xl border border-[#E5E3DB] bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0284C7]/50 hover:shadow-md dark:border-[#1E2538] dark:bg-[#121622] dark:shadow-none dark:hover:border-[#38BDF8]/55"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#0284C7]/20 bg-[#0284C7]/10 text-[#0284C7] transition-colors group-hover:border-[#0284C7]/40 dark:border-[#38BDF8]/20 dark:bg-[#38BDF8]/10 dark:text-[#38BDF8] dark:group-hover:border-[#38BDF8]/40">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                          {item.label}
                        </h3>
                        <p className="truncate font-mono text-xs text-[#0284C7] dark:text-[#38BDF8]">
                          {item.value}
                        </p>
                        <p className="mt-0.5 text-xs text-[#475569] dark:text-[#94A3B8]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#475569] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0284C7] dark:text-[#94A3B8] dark:group-hover:text-[#38BDF8]" />
                  </a>
                </Reveal>
              );
            })}

            {/* Email Card with Copy Action */}
            <Reveal delay={0.12}>
              <div className="flex items-center justify-between gap-4 rounded-2xl border border-[#E5E3DB] bg-white p-5 shadow-xs transition-all duration-200 hover:border-[#0284C7]/50 hover:shadow-md dark:border-[#1E2538] dark:bg-[#121622] dark:shadow-none dark:hover:border-[#38BDF8]/55">
                <a
                  href={
                    isPlaceholder(SHARED_CONFIG.social.email)
                      ? "#iletisim"
                      : `mailto:${SHARED_CONFIG.social.email}`
                  }
                  className="flex min-w-0 flex-1 items-center gap-4"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#0284C7]/20 bg-[#0284C7]/10 text-[#0284C7] dark:border-[#38BDF8]/20 dark:bg-[#38BDF8]/10 dark:text-[#38BDF8]">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                      {t.contact.emailTitle}
                    </h3>
                    <p className="truncate font-mono text-xs text-[#0284C7] dark:text-[#38BDF8]">
                      {SHARED_CONFIG.social.email}
                    </p>
                    <p className="mt-0.5 text-xs text-[#475569] dark:text-[#94A3B8]">
                      {t.contact.emailDesc}
                    </p>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={t.contact.copyAria}
                  title={t.contact.copyLabel}
                  className="inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-[#E5E3DB] bg-[#F7F6F2] px-2.5 text-xs font-medium text-[#0F172A] transition-colors hover:border-[#0284C7]/45 hover:text-[#0284C7] dark:border-[#1E2538] dark:bg-[#0D111B] dark:text-[#F8FAFC] dark:hover:border-[#38BDF8]/50 dark:hover:text-[#38BDF8]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#0284C7] dark:text-[#38BDF8]" />
                      <span>{t.contact.copiedLabel}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#0284C7] dark:text-[#38BDF8]" />
                      <span>{t.contact.copyLabel}</span>
                    </>
                  )}
                </button>
              </div>
            </Reveal>
          </div>

          {/* Contact Form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="rounded-2xl border border-[#E5E3DB] bg-white p-6 shadow-xs sm:p-8 dark:border-[#1E2538] dark:bg-[#121622] dark:shadow-none">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  role="status"
                  className="flex flex-col items-center justify-center py-10 text-center"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#0284C7]/25 bg-[#0284C7]/10 text-[#0284C7] dark:border-[#38BDF8]/25 dark:bg-[#38BDF8]/10 dark:text-[#38BDF8]">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                    {t.contact.form.successTitle}
                  </h3>
                  <p className="mt-2 max-w-md text-sm text-[#475569] dark:text-[#94A3B8]">
                    {t.contact.form.successDescription}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 cursor-pointer rounded-xl border border-[#E5E3DB] bg-[#F7F6F2] px-4 py-2 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#0284C7]/50 hover:text-[#0284C7] dark:border-[#1E2538] dark:bg-[#0D111B] dark:text-[#F8FAFC] dark:hover:border-[#38BDF8]/50 dark:hover:text-[#38BDF8]"
                  >
                    {t.contact.form.sendAnother}
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC]"
                      >
                        {t.contact.form.nameLabel}
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t.contact.form.namePlaceholder}
                        className="w-full rounded-xl border border-[#E5E3DB] bg-[#F7F6F2] px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] transition-colors focus:border-[#0284C7] focus:bg-white focus:outline-none dark:border-[#1E2538] dark:bg-[#0D111B] dark:text-[#F8FAFC] dark:placeholder:text-[#64748B] dark:focus:border-[#38BDF8] dark:focus:bg-[#090B10]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC]"
                      >
                        {t.contact.form.emailLabel}
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={t.contact.form.emailPlaceholder}
                        className="w-full rounded-xl border border-[#E5E3DB] bg-[#F7F6F2] px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] transition-colors focus:border-[#0284C7] focus:bg-white focus:outline-none dark:border-[#1E2538] dark:bg-[#0D111B] dark:text-[#F8FAFC] dark:placeholder:text-[#64748B] dark:focus:border-[#38BDF8] dark:focus:bg-[#090B10]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC]"
                    >
                      {t.contact.form.messageLabel}
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={t.contact.form.messagePlaceholder}
                      className="w-full resize-none rounded-xl border border-[#E5E3DB] bg-[#F7F6F2] px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] transition-colors focus:border-[#0284C7] focus:bg-white focus:outline-none dark:border-[#1E2538] dark:bg-[#0D111B] dark:text-[#F8FAFC] dark:placeholder:text-[#64748B] dark:focus:border-[#38BDF8] dark:focus:bg-[#090B10]"
                    />
                  </div>

                  {errorMessage && (
                    <p
                      role="alert"
                      className="rounded-lg border border-[#881337]/30 bg-[#881337]/10 px-3.5 py-2 text-xs font-medium text-[#881337] dark:border-[#BE123C]/40 dark:bg-[#9F1239]/20 dark:text-[#FDA4AF]"
                    >
                      {errorMessage}
                    </p>
                  )}

                  <div className="flex flex-col justify-between gap-3 pt-1 sm:flex-row sm:items-center">
                    <p className="text-xs text-[#475569] dark:text-[#94A3B8]">
                      {t.contact.form.privacyNote}
                    </p>
                    <button
                      type="submit"
                      className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#881337] px-5 py-2.5 text-sm font-semibold text-[#F8FAFC] shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#9F1239] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7] dark:bg-[#9F1239] dark:hover:bg-[#BE123C] dark:focus-visible:outline-[#38BDF8]"
                    >
                      <Send className="h-4 w-4" />
                      {t.contact.form.submitButton}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
