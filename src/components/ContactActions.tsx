"use client";

import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail } from "lucide-react";
import { useState } from "react";
import { PROFILE } from "@/data/portfolio";

export function ContactActions() {
  const [copied, setCopied] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  }

  return (
    <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
      <button
        type="button"
        onClick={handleCopyEmail}
        className="surface-card surface-card-interactive group flex flex-col justify-between rounded-2xl p-5 text-left cursor-pointer"
      >
        <div className="flex items-center justify-between">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
            <Mail className="h-5 w-5" />
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono-tech text-[10px] font-medium text-[var(--ink-secondary)]">
            {copied ? (
              <>
                <Check className="h-3 w-3 text-[var(--emerald)]" /> Copiado!
              </>
            ) : (
              <>
                <Copy className="h-3 w-3" /> Copiar
              </>
            )}
          </span>
        </div>
        <div className="mt-5">
          <div className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
            E-mail Direto
          </div>
          <div className="mt-1 truncate text-sm font-bold text-[var(--ink)]">{PROFILE.email}</div>
        </div>
      </button>

      <a
        href={PROFILE.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="surface-card surface-card-interactive group flex flex-col justify-between rounded-2xl p-5"
      >
        <div className="flex items-center justify-between">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
            <Linkedin className="h-5 w-5" />
          </span>
          <ArrowUpRight className="h-4 w-4 text-[var(--ink-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--ink)]" />
        </div>
        <div className="mt-5">
          <div className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
            LinkedIn
          </div>
          <div className="mt-1 text-sm font-bold text-[var(--ink)]">/in/francisco-junior-dev</div>
        </div>
      </a>

      <a
        href={PROFILE.github}
        target="_blank"
        rel="noopener noreferrer"
        className="surface-card surface-card-interactive group flex flex-col justify-between rounded-2xl p-5"
      >
        <div className="flex items-center justify-between">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--bg-subtle)] text-[var(--ink)]">
            <Github className="h-5 w-5" />
          </span>
          <ArrowUpRight className="h-4 w-4 text-[var(--ink-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--ink)]" />
        </div>
        <div className="mt-5">
          <div className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
            GitHub
          </div>
          <div className="mt-1 text-sm font-bold text-[var(--ink)]">github.com/junior007x9</div>
        </div>
      </a>
    </div>
  );
}
