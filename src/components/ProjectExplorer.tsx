"use client";

import { ArrowUpRight, Code2, Eye, Globe, Search, SlidersHorizontal } from "lucide-react";
import { useDeferredValue, useMemo, useState } from "react";
import type { PortfolioProject, ProjectCategory, ProjectSource } from "@/data/portfolio";
import { ProjectModal } from "./ProjectModal";

const CATEGORIES: ("Todos" | ProjectCategory)[] = [
  "Todos",
  "SaaS & ERPs",
  "E-commerce & Negócios",
  "Web & Institucional",
  "Apps & Real-Time",
  "GovTech",
  "Open Source & Lab",
];

const SOURCE_OPTIONS: { value: "all" | ProjectSource; label: string }[] = [
  { value: "all", label: "Todas origens" },
  { value: "github-vercel", label: "GitHub + Vercel" },
  { value: "github", label: "Apenas GitHub" },
  { value: "vercel", label: "Produção Vercel" },
];

interface ProjectExplorerProps {
  projects: PortfolioProject[];
}

export function ProjectExplorer({ projects }: ProjectExplorerProps) {
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const [category, setCategory] = useState<"Todos" | ProjectCategory>("Todos");
  const [source, setSource] = useState<"all" | ProjectSource>("all");
  const [selected, setSelected] = useState<PortfolioProject | null>(null);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { Todos: projects.length };
    for (const p of projects) {
      counts[p.category] = (counts[p.category] ?? 0) + 1;
    }
    return counts;
  }, [projects]);

  const filtered = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    return projects.filter((project) => {
      if (category !== "Todos" && project.category !== category) return false;
      if (source !== "all" && project.source !== source) return false;
      if (!q) return true;
      return (
        project.title.toLowerCase().includes(q) ||
        project.tagline.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.stack.some((s) => s.toLowerCase().includes(q)) ||
        project.year.includes(q)
      );
    });
  }, [projects, category, source, deferredQuery]);

  return (
    <div>
      {/* Controls bar */}
      <div className="surface-card rounded-2xl p-4 sm:p-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--ink-muted)]" />
            <input
              id="catalogo-busca"
              name="catalogo-busca"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar por projeto, tecnologia (Turso, Next.js, LiveKit, Expo, 2025)..."
              aria-label="Buscar projetos"
              className="h-10 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] pr-4 pl-10 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:border-[var(--border-strong)] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <SlidersHorizontal className="hidden h-4 w-4 shrink-0 text-[var(--ink-muted)] sm:block" />
            {SOURCE_OPTIONS.map((opt) => {
              const active = source === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setSource(opt.value)}
                  className={`shrink-0 rounded-full px-3 py-1.5 font-mono-tech text-[11px] font-medium transition-colors cursor-pointer ${
                    active
                      ? "bg-[var(--ink)] text-[var(--bg)]"
                      : "border border-[var(--border)] bg-[var(--bg)] text-[var(--ink-secondary)] hover:text-[var(--ink)]"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Category pills */}
        <div className="mt-3.5 flex flex-wrap gap-2 border-t border-[var(--border)] pt-3.5">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                  active
                    ? "bg-[var(--accent)] text-white shadow-xs"
                    : "border border-[var(--border)] bg-[var(--bg-subtle)]/60 text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`font-mono-tech text-[10px] ${
                    active ? "text-white/80" : "text-[var(--ink-muted)]"
                  }`}
                >
                  {categoryCounts[cat] ?? 0}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Results count */}
      <div className="mt-4 mb-4 flex items-center justify-between px-1 font-mono-tech text-xs text-[var(--ink-muted)]">
        <span>
          Exibindo <strong className="text-[var(--ink)]">{filtered.length}</strong> de{" "}
          {projects.length} projetos públicos curados
        </span>
        {query || category !== "Todos" || source !== "all" ? (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("Todos");
              setSource("all");
            }}
            className="text-[var(--accent)] hover:underline cursor-pointer"
          >
            Limpar filtros
          </button>
        ) : null}
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="surface-card rounded-2xl p-12 text-center">
          <p className="text-sm font-medium text-[var(--ink)]">
            Nenhum projeto encontrado para os filtros aplicados.
          </p>
          <p className="mt-1 text-xs text-[var(--ink-muted)]">
            Tente buscar por outra tecnologia como TypeScript, Turso, Next.js ou Supabase.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <article
              key={project.id}
              className="surface-card surface-card-interactive flex flex-col justify-between rounded-2xl p-5"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: project.accent }}
                    />
                    <span className="font-mono-tech text-[10px] font-medium uppercase tracking-wider text-[var(--ink-muted)]">
                      {project.category}
                    </span>
                  </div>
                  <span className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
                    {project.year}
                  </span>
                </div>

                <h3 className="mt-2.5 text-base font-bold tracking-tight text-[var(--ink)]">
                  {project.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-[var(--ink-secondary)]">
                  {project.tagline}
                </p>
                <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[var(--ink-muted)]">
                  {project.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[var(--border)]">
                <div className="mb-3 flex flex-wrap gap-1">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded bg-[var(--bg-subtle)] px-2 py-0.5 font-mono-tech text-[10px] text-[var(--ink-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full bg-[var(--bg-subtle)] px-2.5 py-1 font-mono-tech text-[11px] font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--ink)] hover:text-[var(--bg)]"
                      >
                        <Globe className="h-3 w-3" />
                        Live
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    ) : null}
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] px-2.5 py-1 font-mono-tech text-[11px] font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
                      >
                        <Code2 className="h-3 w-3" />
                        GitHub
                      </a>
                    ) : null}
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelected(project)}
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)] cursor-pointer"
                  >
                    <Eye className="h-3 w-3" />
                    Ver
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
