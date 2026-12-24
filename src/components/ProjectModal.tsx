"use client";

import { ArrowUpRight, CheckCircle2, Code2, Globe, X } from "lucide-react";
import { useEffect } from "react";
import type { PortfolioProject } from "@/data/portfolio";
import { ProjectVisual } from "./ProjectVisual";

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-6 shadow-2xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <div className="mb-1.5 flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-0.5 font-mono-tech text-[11px] font-medium text-[var(--ink-secondary)]">
                {project.category}
              </span>
              <span className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
                {project.period}
              </span>
              {project.customDomain ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-[var(--emerald-soft)] px-2.5 py-0.5 font-mono-tech text-[11px] font-medium text-[var(--emerald)]">
                  <Globe className="h-3 w-3" /> Domínio Próprio
                </span>
              ) : null}
            </div>
            <h3
              id="modal-project-title"
              className="text-2xl font-bold tracking-tight text-[var(--ink)]"
            >
              {project.title}
            </h3>
            <p className="mt-1 text-sm text-[var(--ink-secondary)]">{project.tagline}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar detalhes"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink)] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {project.featured ? (
          <div className="mb-5">
            <ProjectVisual
              projectId={project.id}
              liveUrl={project.liveUrl}
              accent={project.accent}
              badge={project.badge}
            />
          </div>
        ) : null}

        <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
          {project.description}
        </p>

        {project.highlights.length > 0 ? (
          <div className="mt-5 rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)]/70 p-4">
            <h4 className="mb-2.5 font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
              Destaques Técnicos
            </h4>
            <ul className="space-y-2">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[var(--ink)]">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0"
                    style={{ color: "var(--emerald)" }}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        <div className="mt-5">
          <h4 className="mb-2 font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
            Stack Utilizada
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono-tech text-xs text-[var(--ink-secondary)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-5">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-5 py-2.5 text-xs font-semibold text-[var(--bg)] transition-opacity hover:opacity-90"
            >
              <Globe className="h-3.5 w-3.5" />
              Abrir Projeto ao Vivo
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ) : null}
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-2.5 text-xs font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--bg-subtle)]"
            >
              <Code2 className="h-3.5 w-3.5" />
              Ver Código no GitHub
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ) : null}
        </div>
      </div>
    </div>
  );
}
