"use client";

import { useEffect, useState } from "react";
import {
  Activity,
  ArrowUpRight,
  BookMarked,
  Clock,
  Code2,
  Github,
  Star,
  Users,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";
import { Reveal } from "./MotionWrapper";

interface GitHubProfile {
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
}

interface GitHubRepo {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  updated_at: string;
}

type FetchStatus = "loading" | "ready" | "error";

function formatTurkishDate(isoDate: string): string {
  try {
    return new Intl.DateTimeFormat("tr-TR", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(new Date(isoDate));
  } catch {
    return "";
  }
}

export function GitHubActivity() {
  const [status, setStatus] = useState<FetchStatus>("loading");
  const [profile, setProfile] = useState<GitHubProfile | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    async function loadGitHubData() {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${SITE_CONFIG.githubUsername}`, {
            headers: { Accept: "application/vnd.github+json" },
            signal: controller.signal,
          }),
          fetch(
            `https://api.github.com/users/${SITE_CONFIG.githubUsername}/repos?sort=updated&per_page=4`,
            {
              headers: { Accept: "application/vnd.github+json" },
              signal: controller.signal,
            }
          ),
        ]);

        if (!userRes.ok || !reposRes.ok) {
          throw new Error("GitHub API limit or error");
        }

        const userData: GitHubProfile = await userRes.json();
        const reposData: GitHubRepo[] = await reposRes.json();

        if (!active) return;
        setProfile(userData);
        setRepos(Array.isArray(reposData) ? reposData.slice(0, 4) : []);
        setStatus("ready");
      } catch {
        if (!active || controller.signal.aborted) return;
        setStatus("error");
      }
    }

    loadGitHubData();

    return () => {
      active = false;
      controller.abort();
    };
  }, []);

  return (
    <section
      id="github-aktivitesi"
      className="border-b border-[#E5E3DB] bg-[#F7F6F2] py-16 sm:py-20 dark:border-[#1E2538] dark:bg-[#090B10]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Compact Header Row */}
        <Reveal className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="mb-2.5 inline-flex items-center gap-2 font-mono text-xs font-medium tracking-wider text-[#0284C7] uppercase dark:text-[#38BDF8]">
              <span className="inline-flex items-center gap-1.5 rounded border border-[#0284C7]/25 bg-[#0284C7]/10 px-2 py-0.5 dark:border-[#38BDF8]/25 dark:bg-[#38BDF8]/10">
                <Activity className="h-3 w-3" />
                Canlı API
              </span>
              <span>GitHub Aktivitesi</span>
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl dark:text-[#F8FAFC]">
              Açık Kaynak ve Güncel Depolar
            </h2>
          </div>

          <a
            href={SITE_CONFIG.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-xl border border-[#E5E3DB] bg-white px-4 py-2 text-xs font-semibold text-[#0F172A] shadow-2xs transition-colors hover:border-[#0284C7]/50 hover:text-[#0284C7] dark:border-[#1E2538] dark:bg-[#121622] dark:text-[#F8FAFC] dark:shadow-none dark:hover:border-[#38BDF8]/50 dark:hover:text-[#38BDF8]"
          >
            <Github className="h-4 w-4 text-[#0284C7] dark:text-[#38BDF8]" />
            @{SITE_CONFIG.githubUsername}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </Reveal>

        {/* Loading Skeleton */}
        {status === "loading" && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="h-24 animate-pulse rounded-2xl border border-[#E5E3DB] bg-white p-5 dark:border-[#1E2538] dark:bg-[#121622]"
                />
              ))}
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-36 animate-pulse rounded-2xl border border-[#E5E3DB] bg-white p-5 dark:border-[#1E2538] dark:bg-[#121622]"
                />
              ))}
            </div>
          </div>
        )}

        {/* Fallback Card on Rate Limit or Network Error */}
        {status === "error" && (
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#E5E3DB] bg-white p-6 shadow-xs sm:flex-row sm:items-center sm:p-7 dark:border-[#1E2538] dark:bg-[#121622] dark:shadow-none">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#0284C7]/20 bg-[#0284C7]/10 text-[#0284C7] dark:border-[#38BDF8]/20 dark:bg-[#38BDF8]/10 dark:text-[#38BDF8]">
                  <Github className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                    GitHub Canlı İstatistikleri Şu An Yüklenemedi
                  </h3>
                  <p className="mt-1 max-w-xl text-sm text-[#475569] dark:text-[#94A3B8]">
                    GitHub API istek limiti veya geçici bağlantı sorunu nedeniyle
                    anlık veriler çekilemedi. Tüm açık depolarımı ve son
                    güncellemelerimi doğrudan profilimden inceleyebilirsiniz.
                  </p>
                </div>
              </div>

              <a
                href={SITE_CONFIG.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#881337] px-5 py-2.5 text-xs font-semibold text-[#F8FAFC] shadow-xs transition-colors hover:bg-[#9F1239] dark:bg-[#9F1239] dark:hover:bg-[#BE123C]"
              >
                <Github className="h-4 w-4" />
                GitHub Profiline Git
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </Reveal>
        )}

        {/* Live Data View */}
        {status === "ready" && profile && (
          <div className="space-y-5">
            {/* Compact Stat Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <Reveal>
                <div className="flex items-center justify-between rounded-2xl border border-[#E5E3DB] bg-white p-5 shadow-xs dark:border-[#1E2538] dark:bg-[#121622] dark:shadow-none">
                  <div>
                    <p className="font-mono text-xs text-[#475569] uppercase dark:text-[#94A3B8]">
                      Toplam Açık Repo
                    </p>
                    <p className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
                      {profile.public_repos}
                    </p>
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#0284C7]/20 bg-[#0284C7]/10 text-[#0284C7] dark:border-[#38BDF8]/20 dark:bg-[#38BDF8]/10 dark:text-[#38BDF8]">
                    <BookMarked className="h-5 w-5" />
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.05}>
                <div className="flex items-center justify-between rounded-2xl border border-[#E5E3DB] bg-white p-5 shadow-xs dark:border-[#1E2538] dark:bg-[#121622] dark:shadow-none">
                  <div>
                    <p className="font-mono text-xs text-[#475569] uppercase dark:text-[#94A3B8]">
                      Takipçi
                    </p>
                    <p className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
                      {profile.followers}
                    </p>
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#0284C7]/20 bg-[#0284C7]/10 text-[#0284C7] dark:border-[#38BDF8]/20 dark:bg-[#38BDF8]/10 dark:text-[#38BDF8]">
                    <Users className="h-5 w-5" />
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.1}>
                <div className="flex items-center justify-between rounded-2xl border border-[#E5E3DB] bg-white p-5 shadow-xs dark:border-[#1E2538] dark:bg-[#121622] dark:shadow-none">
                  <div>
                    <p className="font-mono text-xs text-[#475569] uppercase dark:text-[#94A3B8]">
                      Veri Kaynağı
                    </p>
                    <p className="mt-1.5 flex items-center gap-2 text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                      <span className="h-2 w-2 rounded-full bg-[#0284C7] dark:bg-[#38BDF8]" />
                      GitHub Public API
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] text-[#475569] dark:text-[#94A3B8]">
                      Son güncellenen 4 depo
                    </p>
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#881337]/25 bg-[#881337]/10 text-[#881337] dark:border-[#9F1239]/40 dark:bg-[#9F1239]/20 dark:text-[#FDA4AF]">
                    <Github className="h-5 w-5" />
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Latest 4 Updated Repos */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {repos.map((repo, idx) => (
                <Reveal key={repo.id} delay={idx * 0.05}>
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex h-full flex-col justify-between rounded-2xl border border-[#E5E3DB] bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0284C7] hover:shadow-md dark:border-[#1E2538] dark:bg-[#121622] dark:shadow-none dark:hover:border-[#38BDF8]"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-2">
                          <Code2 className="h-4 w-4 shrink-0 text-[#0284C7] dark:text-[#38BDF8]" />
                          <h3 className="truncate font-mono text-sm font-bold text-[#0F172A] transition-colors group-hover:text-[#0284C7] dark:text-[#F8FAFC] dark:group-hover:text-[#38BDF8]">
                            {repo.name}
                          </h3>
                        </div>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-[#475569] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0284C7] dark:text-[#94A3B8] dark:group-hover:text-[#38BDF8]" />
                      </div>

                      <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-[#475569] sm:text-sm dark:text-[#94A3B8]">
                        {repo.description ||
                          "Bu depo için henüz açıklama eklenmemiş."}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#E5E3DB]/80 pt-3.5 dark:border-[#1E2538]">
                      <div className="flex items-center gap-2">
                        <span className="rounded-md border border-[#0284C7]/20 bg-[#0284C7]/[0.08] px-2 py-0.5 font-mono text-[11px] font-medium text-[#0284C7] dark:border-[#38BDF8]/20 dark:bg-[#38BDF8]/10 dark:text-[#38BDF8]">
                          {repo.language || "Genel"}
                        </span>
                        {repo.stargazers_count > 0 && (
                          <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#475569] dark:text-[#94A3B8]">
                            <Star className="h-3 w-3 text-[#0284C7] dark:text-[#38BDF8]" />
                            {repo.stargazers_count}
                          </span>
                        )}
                      </div>

                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#475569] dark:text-[#94A3B8]">
                        <Clock className="h-3 w-3 text-[#0284C7] dark:text-[#38BDF8]" />
                        {formatTurkishDate(repo.updated_at)}
                      </span>
                    </div>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
