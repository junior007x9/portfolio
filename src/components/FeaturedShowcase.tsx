"use client";

import { ArrowUpRight, Code2, Eye, Globe } from "lucide-react";
import { useState } from "react";
import type { PortfolioProject } from "@/data/portfolio";
import { ProjectModal } from "./ProjectModal";
import { ProjectVisual } from "./ProjectVisual";

interface FeaturedShowcaseProps {
  projects: PortfolioProject[];
}

export function FeaturedShowcase({ projects }: FeaturedShowcaseProps) {
  const [selected, setSelected] = useState<PortfolioProject | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.id}
            className="surface-card surface-card-interactive group flex flex-col justify-between rounded-2xl p-4 sm:p-5"
          >
            <div>
              <ProjectVisual
                projectId={project.id}
                liveUrl={project.liveUrl}
                accent={project.accent}
                badge={project.badge}
              />

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-tech text-[11px] font-medium uppercase tracking-wider text-[var(--ink-muted)]">
                  {project.category} · {project.period}
                </span>
                {project.githubUrl ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[var(--emerald-soft)] px-2 py-0.5 font-mono-tech text-[10px] font-medium text-[var(--emerald)]">
                    GitHub + Vercel
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-soft)] px-2 py-0.5 font-mono-tech text-[10px] font-medium text-[var(--accent)]">
                    Produção Vercel
                  </span>
                )}
              </div>

              <h3 className="mt-2 text-lg font-bold tracking-tight text-[var(--ink)] sm:text-xl">
                {project.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-[var(--ink-secondary)]">
                {project.tagline}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-muted)]">
                {project.description}
              </p>
            </div>

            <div className="mt-5 border-t border-[var(--border)] pt-4">
              <div className="mb-4 flex flex-wrap gap-1.5">
                {project.stack.slice(0, 5).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono-tech text-[11px] text-[var(--ink-secondary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ink)] px-3.5 py-1.5 text-xs font-semibold text-[var(--bg)] transition-opacity hover:opacity-90"
                    >
                      <Globe className="h-3.5 w-3.5" />
                      Ao Vivo
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  ) : null}
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-3 py-1.5 text-xs font-medium text-[var(--ink)] transition-colors hover:bg-[var(--bg-subtle)]"
                    >
                      <Code2 className="h-3.5 w-3.5" />
                      Código
                    </a>
                  ) : null}
                </div>

                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)] cursor-pointer"
                >
                  <Eye className="h-3.5 w-3.5" />
                  Detalhes
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </>
  );
}
