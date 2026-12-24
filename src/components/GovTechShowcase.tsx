"use client";

import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Code2,
  Landmark,
  Lock,
  ShieldCheck,
} from "lucide-react";
import { useState } from "react";
import { GOVTECH_SUITES } from "@/data/portfolio";

export function GovTechShowcase() {
  const [activeId, setActiveId] = useState<"fase" | "csiprc">("fase");
  const current = GOVTECH_SUITES.find((s) => s.id === activeId) ?? GOVTECH_SUITES[0];

  return (
    <div className="surface-card rounded-3xl p-6 sm:p-8 lg:p-10">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-3 py-1 font-mono-tech text-[11px] font-medium text-[var(--ink-secondary)]">
            <Landmark className="h-3.5 w-3.5 text-[var(--accent)]" />
            ESTUDO DE CASO · SISTEMAS INSTITUCIONAIS & GOVTECH
          </div>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl">
            Arquitetura de impacto público{" "}
            <span className="font-serif-editorial font-normal italic text-[var(--accent)]">
              em operação privada
            </span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
            Além dos projetos abertos, desenvolvi ecossistemas modulares completos para gestão
            socioeducativa, escalas, processos seletivos e indicadores no Maranhão. Por sigilo e
            segurança institucional, apresento abaixo os principais exemplos de arquitetura sem
            expor links internos privados.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Selecionar suíte GovTech"
          className="inline-flex self-start rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] p-1 lg:self-auto"
        >
          {GOVTECH_SUITES.map((suite) => {
            const isActive = suite.id === activeId;
            return (
              <button
                key={suite.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveId(suite.id)}
                className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                  isActive
                    ? "bg-[var(--ink)] text-[var(--bg)] shadow-xs"
                    : "text-[var(--ink-secondary)] hover:text-[var(--ink)]"
                }`}
              >
                {suite.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Architectural Case Study Panel */}
      <div className="mt-8 rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)]/60 p-5 sm:p-6">
        <div className="flex flex-col gap-4 border-b border-[var(--border)] pb-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-[var(--ink-muted)]">
                <Building2 className="h-3.5 w-3.5" />
                {current.org}
              </span>
              {current.confidentialNote ? (
                <span className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 font-mono-tech text-[10px] font-medium text-[var(--ink-secondary)]">
                  <ShieldCheck className="h-3 w-3 text-[var(--accent)]" />
                  {current.confidentialNote}
                </span>
              ) : null}
            </div>
            <h3 className="mt-2 text-lg font-bold text-[var(--ink)] sm:text-xl">
              {current.headline}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {current.summary}
            </p>
          </div>

          <div className="grid shrink-0 grid-cols-3 gap-2">
            {current.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5 text-center"
              >
                <div className="font-mono-tech text-sm font-bold text-[var(--ink)]">
                  {metric.value}
                </div>
                <div className="mt-0.5 font-mono-tech text-[9px] uppercase tracking-wider text-[var(--ink-muted)]">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 4 Curated Architectural Examples */}
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {current.modules.map((mod) => (
            <div
              key={mod.id}
              className="flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 transition-colors hover:border-[var(--border-strong)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tech text-[10px] font-medium uppercase tracking-wider text-[var(--accent)]">
                    {mod.subtitle}
                  </span>
                  {mod.privateAccess ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[var(--bg-subtle)] px-2.5 py-0.5 font-mono-tech text-[10px] font-medium text-[var(--ink-muted)]">
                      <Lock className="h-2.5 w-2.5" />
                      Uso Interno
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[var(--emerald-soft)] px-2.5 py-0.5 font-mono-tech text-[10px] font-medium text-[var(--emerald)]">
                      Open Source
                    </span>
                  )}
                </div>

                <h4 className="mt-2 text-base font-bold text-[var(--ink)]">{mod.name}</h4>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  {mod.description}
                </p>

                <ul className="mt-3.5 space-y-1.5 border-t border-[var(--border)] pt-3">
                  {mod.scope.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs text-[var(--ink-secondary)]"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--emerald)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--border)] pt-3">
                <div className="flex flex-wrap gap-1.5">
                  {mod.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded bg-[var(--bg-subtle)] px-2 py-0.5 font-mono-tech text-[10px] text-[var(--ink-secondary)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {mod.liveUrl ? (
                  <div className="flex items-center gap-2.5">
                    {mod.githubUrl ? (
                      <a
                        href={mod.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono-tech text-[11px] font-medium text-[var(--ink-secondary)] hover:text-[var(--ink)]"
                      >
                        <Code2 className="h-3.5 w-3.5" />
                        GitHub
                      </a>
                    ) : null}
                    <a
                      href={mod.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono-tech text-[11px] font-semibold text-[var(--accent)] hover:underline"
                    >
                      Demo
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </div>
                ) : (
                  <span className="font-mono-tech text-[10px] text-[var(--ink-muted)]">
                    Demonstração sob consulta
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
