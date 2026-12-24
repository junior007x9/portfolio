import {
  ArrowDownRight,
  ArrowUpRight,
  Code2,
  Compass,
  Github,
  Globe,
  Linkedin,
  MapPin,
  Terminal,
} from "lucide-react";
import Image from "next/image";
import { ContactActions } from "@/components/ContactActions";
import { FeaturedShowcase } from "@/components/FeaturedShowcase";
import { GovTechShowcase } from "@/components/GovTechShowcase";
import { Navbar } from "@/components/Navbar";
import { ProjectExplorer } from "@/components/ProjectExplorer";
import { PROFILE, PROJECTS, STACK_GROUPS, TIMELINE } from "@/data/portfolio";

const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured);

const LIVE_TICKER = [
  { label: "spauloconstrutora.vercel.app", tag: "3D + Admin" },
  { label: "desapegopiaui.com.br", tag: "Marketplace" },
  { label: "chacaragirassolsunset.com.br", tag: "Eventos" },
  { label: "gestao-rh-saas.vercel.app", tag: "SaaS RH" },
  { label: "sistema-fiscal-contabil.vercel.app", tag: "SEFAZ" },
  { label: "radio-airpods.vercel.app", tag: "LiveKit" },
];

export default function HomePage() {
  return (
    <div id="topo" className="min-h-screen bg-architectural-grid">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* HERO SECTION */}
        <section className="pt-12 pb-16 sm:pt-20 sm:pb-24">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Editorial Column */}
            <div className="animate-fade-up lg:col-span-7">
              <div className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 shadow-xs">
                <span className="h-2 w-2 rounded-full bg-[var(--emerald)] animate-live-dot" />
                <span className="text-xs font-medium text-[var(--ink)]">
                  {PROFILE.availability}
                </span>
                <span className="hidden text-[var(--border-strong)] sm:inline">•</span>
                <span className="hidden items-center gap-1 font-mono-tech text-[11px] text-[var(--ink-muted)] sm:inline-flex">
                  <MapPin className="h-3 w-3" />
                  {PROFILE.location}
                </span>
              </div>

              <h1 className="mt-6 text-4xl leading-[1.06] font-bold tracking-tight text-[var(--ink)] sm:text-5xl lg:text-[3.5rem]">
                Construindo produtos digitais,{" "}
                <span className="font-serif-editorial font-normal italic text-[var(--accent)]">
                  SaaS multi-tenant
                </span>{" "}
                e sistemas em produção.
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
                {PROFILE.bio}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#destaques"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-6 py-3 text-sm font-semibold text-[var(--bg)] transition-opacity hover:opacity-90"
                >
                  Explorar Projetos
                  <ArrowDownRight className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-3 text-sm font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--bg-subtle)]"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-transparent px-4 py-3 text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
                >
                  <Github className="h-4 w-4" />@{PROFILE.handle}
                </a>
              </div>
            </div>

            {/* Right Identity & Telemetry Card */}
            <aside className="animate-fade-up lg:col-span-5" style={{ animationDelay: "90ms" }}>
              <div className="surface-card rounded-3xl p-5 sm:p-6">
                <div className="flex items-center gap-4">
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-subtle)]">
                    <Image
                      src={PROFILE.avatarUrl}
                      alt={PROFILE.name}
                      fill
                      sizes="64px"
                      priority
                      unoptimized
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono-tech text-[11px] text-[var(--accent)]">
                      {PROFILE.role}
                    </div>
                    <h2 className="truncate text-lg font-bold tracking-tight text-[var(--ink)]">
                      {PROFILE.name}
                    </h2>
                    <div className="mt-0.5 flex items-center gap-1.5 font-mono-tech text-[11px] text-[var(--ink-muted)]">
                      <Terminal className="h-3 w-3" />
                      <span>github/{PROFILE.handle} · vercel/{PROFILE.vercelHandle}</span>
                    </div>
                  </div>
                </div>

                {/* Verified Stats Grid */}
                <div className="mt-5 grid grid-cols-2 gap-2.5">
                  {PROFILE.stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)]/70 p-3.5"
                    >
                      <div className="font-mono-tech text-2xl font-bold tracking-tight text-[var(--ink)]">
                        {stat.value}
                      </div>
                      <div className="mt-0.5 text-xs font-semibold text-[var(--ink-secondary)]">
                        {stat.label}
                      </div>
                      <div className="font-mono-tech text-[10px] text-[var(--ink-muted)]">
                        {stat.note}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Live Production Strip */}
                <div className="mt-5 border-t border-[var(--border)] pt-4">
                  <div className="mb-2.5 flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--emerald)] animate-live-dot" />
                      Em produção agora
                    </span>
                    <span>HTTP 200 OK</span>
                  </div>
                  <div className="space-y-1.5">
                    {LIVE_TICKER.slice(0, 4).map((item) => (
                      <a
                        key={item.label}
                        href={`https://${item.label}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between rounded-lg border border-transparent px-2.5 py-1.5 transition-colors hover:border-[var(--border)] hover:bg-[var(--bg-subtle)]"
                      >
                        <span className="inline-flex min-w-0 items-center gap-2 font-mono-tech text-xs text-[var(--ink-secondary)] group-hover:text-[var(--ink)]">
                          <Globe className="h-3 w-3 shrink-0 text-[var(--emerald)]" />
                          <span className="truncate">{item.label}</span>
                        </span>
                        <span className="ml-2 inline-flex shrink-0 items-center gap-1 font-mono-tech text-[10px] text-[var(--ink-muted)]">
                          {item.tag}
                          <ArrowUpRight className="h-3 w-3 opacity-60 group-hover:opacity-100" />
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* SECTION 1: FLAGSHIP DESTAQUES */}
        <section id="destaques" className="scroll-mt-20 py-14 sm:py-20">
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                01 / Destaques em Produção
              </div>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl">
                Projetos principais{" "}
                <span className="font-serif-editorial font-normal italic text-[var(--ink-secondary)]">
                  do conceito ao deploy
                </span>
              </h2>
            </div>
            <p className="max-w-md text-sm text-[var(--ink-secondary)]">
              Seleção de plataformas comerciais, Web 3D, SaaS B2B e apps multiplataforma
              verificados ao vivo na Vercel e no GitHub.
            </p>
          </div>

          <FeaturedShowcase projects={FEATURED_PROJECTS} />
        </section>

        {/* SECTION 2: GOVTECH ECOSYSTEM */}
        <section id="govtech" className="scroll-mt-20 py-10 sm:py-16">
          <GovTechShowcase />
        </section>

        {/* SECTION 3: INTERACTIVE FULL CATALOG */}
        <section id="catalogo" className="scroll-mt-20 py-14 sm:py-20">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                03 / Acervo Completo · GitHub + Vercel
              </div>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl">
                Catálogo interativo{" "}
                <span className="font-serif-editorial font-normal italic text-[var(--ink-secondary)]">
                  de trabalho público
                </span>
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 font-mono-tech text-xs text-[var(--ink-muted)]">
              <Code2 className="h-4 w-4 text-[var(--emerald)]" />
              Clique em qualquer projeto para ver detalhes técnicos
            </div>
          </div>

          <ProjectExplorer projects={PROJECTS} />
        </section>

        {/* SECTION 4: TRAJETORIA 2023 - 2026 */}
        <section id="trajetoria" className="scroll-mt-20 py-14 sm:py-20">
          <div className="mb-10 max-w-2xl">
            <div className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              04 / Linha do Tempo · 2023 → 2026
            </div>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl">
              Evolução construída{" "}
              <span className="font-serif-editorial font-normal italic text-[var(--ink-secondary)]">
                em commits públicos
              </span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
              Dos primeiros repositórios em 2023 até plataformas SaaS multi-tenant, WebGL 3D, apps
              mobile em Expo e suítes completas rodando em produção.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {TIMELINE.map((entry, idx) => (
              <div
                key={entry.year}
                className="surface-card flex flex-col justify-between rounded-2xl p-5"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-2xl font-bold tracking-tight text-[var(--ink)]">
                      {entry.year}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold ${
                        idx === TIMELINE.length - 1
                          ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                          : "bg-[var(--bg-subtle)] text-[var(--ink-secondary)]"
                      }`}
                    >
                      {entry.phase}
                    </span>
                  </div>

                  <h3 className="mt-3 text-base font-bold text-[var(--ink)]">{entry.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
                    {entry.summary}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-[var(--border)] pt-3">
                    {entry.milestones.map((m) => (
                      <li
                        key={m}
                        className="flex items-start gap-2 text-xs text-[var(--ink-muted)]"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 pt-3 font-mono-tech text-[11px] font-medium text-[var(--emerald)]">
                  {entry.countLabel}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 5: STACK & ARQUITETURA */}
        <section id="stack" className="scroll-mt-20 py-14 sm:py-20">
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                05 / Arquitetura & Ferramentas
              </div>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl">
                Stack validada{" "}
                <span className="font-serif-editorial font-normal italic text-[var(--ink-secondary)]">
                  em dezenas de deploys
                </span>
              </h2>
            </div>
            <div className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[var(--ink-muted)]">
              <Compass className="h-4 w-4 text-[var(--accent)]" />
              Extraída diretamente dos repositórios públicos
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {STACK_GROUPS.map((group) => (
              <div key={group.name} className="surface-card rounded-2xl p-6">
                <h3 className="text-lg font-bold text-[var(--ink)]">{group.name}</h3>
                <p className="mt-1 text-xs text-[var(--ink-secondary)]">{group.description}</p>
                <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {group.items.map((item) => (
                    <div
                      key={item.name}
                      className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)]/65 p-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-[var(--ink)]">{item.name}</span>
                        <span className="rounded bg-[var(--surface)] px-1.5 py-0.5 font-mono-tech text-[9px] font-medium text-[var(--ink-muted)]">
                          {item.level}
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] text-[var(--ink-muted)]">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 6: CONTACT CTA */}
        <section id="contato" className="scroll-mt-20 py-14 sm:py-20">
          <div className="surface-card rounded-3xl p-7 sm:p-10 lg:p-12">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-[var(--emerald-soft)] px-3 py-1 font-mono-tech text-[11px] font-semibold text-[var(--emerald)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--emerald)] animate-live-dot" />
                ABERTO A VAGAS REMOTAS & PROJETOS SOB MEDIDA
              </div>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl">
                Vamos construir o seu{" "}
                <span className="font-serif-editorial font-normal italic text-[var(--accent)]">
                  próximo produto
                </span>{" "}
                juntos?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                Seja para integrar um time de engenharia remoto ou tirar do papel um SaaS,
                marketplace, plataforma web 3D ou aplicativo mobile — entre em contato direto.
              </p>
            </div>

            <ContactActions />
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="mt-10 border-t border-[var(--border)] bg-[var(--surface)]/60 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <div>
            <p className="text-sm font-semibold text-[var(--ink)]">
              {PROFILE.name}{" "}
              <span className="font-mono-tech text-xs font-normal text-[var(--ink-muted)]">
                · Full-Stack Software Engineer
              </span>
            </p>
            <p className="mt-0.5 font-mono-tech text-[11px] text-[var(--ink-muted)]">
              Construído em Next.js + TypeScript + Tailwind CSS com dados reais de GitHub & Vercel.
            </p>
          </div>
          <div className="flex items-center gap-4 font-mono-tech text-xs text-[var(--ink-secondary)]">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--ink)]"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--ink)]"
            >
              LinkedIn
            </a>
            <a href="#topo" className="text-[var(--accent)] hover:underline">
              Topo ↑
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
