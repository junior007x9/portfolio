import { Globe, Layers, ShieldCheck, Smartphone, Sparkles, ReceiptText } from "lucide-react";

interface ProjectVisualProps {
  projectId: string;
  liveUrl?: string;
  accent: string;
  badge?: string;
}

export function ProjectVisual({ projectId, liveUrl, accent, badge }: ProjectVisualProps) {
  const cleanHost = liveUrl
    ? liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
    : "github.com/junior007x9";

  return (
    <div
      className="relative overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)]"
      style={{
        backgroundImage: `radial-gradient(circle at 85% 15%, ${accent}22, transparent 58%)`,
      }}
    >
      {/* Browser chrome top bar */}
      <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--surface)]/80 px-3 py-2 backdrop-blur-sm">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[var(--ink-muted)]/35" />
          <span className="h-2 w-2 rounded-full bg-[var(--ink-muted)]/35" />
          <span className="h-2 w-2 rounded-full bg-[var(--ink-muted)]/35" />
        </div>
        <div className="flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--bg)]/80 px-2.5 py-0.5 font-mono-tech text-[10px] text-[var(--ink-secondary)]">
          <span
            className="h-1.5 w-1.5 shrink-0 rounded-full"
            style={{ backgroundColor: "var(--emerald)" }}
          />
          <span className="truncate">{cleanHost}</span>
        </div>
        {badge ? (
          <span
            className="hidden shrink-0 rounded-full px-2 py-0.5 font-mono-tech text-[10px] font-medium sm:inline-block"
            style={{ backgroundColor: `${accent}18`, color: accent }}
          >
            {badge}
          </span>
        ) : null}
      </div>

      {/* Domain-specific architectural schematic */}
      <div className="relative flex h-40 items-center justify-center p-4 sm:h-44">
        {projectId === "s-paulo-construtora" ? (
          <div className="grid w-full max-w-sm grid-cols-12 gap-2.5">
            <div className="col-span-7 flex flex-col justify-between rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                  WebGL / Three.js
                </span>
                <Layers className="h-3.5 w-3.5" style={{ color: accent }} />
              </div>
              <div className="my-2 flex items-end gap-1.5">
                <div className="h-12 w-7 rounded-t border border-[var(--border-strong)] bg-[var(--bg-subtle)]" />
                <div
                  className="h-16 w-9 rounded-t border"
                  style={{ borderColor: accent, backgroundColor: `${accent}1A` }}
                />
                <div className="h-10 w-6 rounded-t border border-[var(--border-strong)] bg-[var(--bg-subtle)]" />
                <div className="h-14 w-8 rounded-t border border-[var(--border-strong)] bg-[var(--bg-subtle)]" />
              </div>
              <span className="font-mono-tech text-[10px] text-[var(--ink-secondary)]">
                Maquete 3D · 60fps
              </span>
            </div>
            <div className="col-span-5 flex flex-col justify-between rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3 shadow-xs">
              <span className="font-mono-tech text-[10px] text-[var(--ink-muted)]">RBAC + Turso</span>
              <div className="space-y-1.5">
                <div className="h-2 w-full rounded bg-[var(--bg-subtle)]" />
                <div className="h-2 w-4/5 rounded bg-[var(--bg-subtle)]" />
                <div
                  className="h-2 w-3/5 rounded"
                  style={{ backgroundColor: `${accent}55` }}
                />
              </div>
              <span className="inline-flex items-center gap-1 font-mono-tech text-[10px] text-[var(--emerald)]">
                <ShieldCheck className="h-3 w-3" />
                SHA-256
              </span>
            </div>
          </div>
        ) : projectId === "desapego-piaui" ? (
          <div className="grid w-full max-w-sm grid-cols-3 gap-2">
            {["Eletrônicos", "Veículos", "Casa & Lar"].map((cat, idx) => (
              <div
                key={cat}
                className="flex flex-col justify-between rounded-lg border border-[var(--border)] bg-[var(--surface)] p-2.5 shadow-xs"
              >
                <div
                  className="mb-2 h-14 rounded-md"
                  style={{
                    background:
                      idx === 1
                        ? `linear-gradient(135deg, ${accent}30, ${accent}0D)`
                        : "var(--bg-subtle)",
                  }}
                />
                <span className="truncate text-[10px] font-semibold text-[var(--ink)]">{cat}</span>
                <span className="font-mono-tech text-[9px] text-[var(--emerald)]">PI · Ativo</span>
              </div>
            ))}
          </div>
        ) : projectId === "chacara-girassol" ? (
          <div className="flex w-full max-w-sm flex-col justify-between rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3.5 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="font-serif-editorial text-lg italic text-[var(--ink)]">
                Girassol Sunset
              </span>
              <Sparkles className="h-4 w-4" style={{ color: accent }} />
            </div>
            <div
              className="my-2.5 h-12 rounded-md border border-[var(--border)]"
              style={{
                background: `linear-gradient(90deg, ${accent}25 0%, #f59e0b20 55%, transparent 100%)`,
              }}
            />
            <div className="flex items-center justify-between font-mono-tech text-[10px] text-[var(--ink-muted)]">
              <span>Casamentos · Formaturas</span>
              <span className="inline-flex items-center gap-1 text-[var(--ink)]">
                <Globe className="h-3 w-3" /> .com.br
              </span>
            </div>
          </div>
        ) : projectId === "detech-rh-saas" ? (
          <div className="w-full max-w-sm rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3 shadow-xs">
            <div className="mb-2 flex items-center justify-between">
              <span className="font-mono-tech text-[10px] font-semibold text-[var(--ink)]">
                ESCALA 5×2 · MULTIEMPRESA
              </span>
              <span
                className="rounded px-1.5 py-0.5 font-mono-tech text-[9px] font-medium"
                style={{ backgroundColor: `${accent}18`, color: accent }}
              >
                SAAS
              </span>
            </div>
            <div className="grid grid-cols-5 gap-1.5">
              {["SEG", "TER", "QUA", "QUI", "SEX"].map((day, idx) => (
                <div
                  key={day}
                  className="rounded border border-[var(--border)] bg-[var(--bg-subtle)] p-1.5 text-center"
                >
                  <div className="font-mono-tech text-[9px] text-[var(--ink-muted)]">{day}</div>
                  <div
                    className="mx-auto mt-1 h-1.5 w-6 rounded-full"
                    style={{
                      backgroundColor: idx < 4 ? accent : "var(--emerald)",
                      opacity: 0.8,
                    }}
                  />
                </div>
              ))}
            </div>
            <div className="mt-2.5 flex items-center justify-between font-mono-tech text-[10px] text-[var(--ink-muted)]">
              <span>Folha · DP · Ponto</span>
              <span className="text-[var(--emerald)]">100% Online</span>
            </div>
          </div>
        ) : projectId === "hub-fiscal-contabil" ? (
          <div className="w-full max-w-sm rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3 shadow-xs">
            <div className="mb-2 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] font-semibold text-[var(--ink)]">
                <ReceiptText className="h-3.5 w-3.5" style={{ color: accent }} />
                EMISSOR SEFAZ
              </span>
              <span className="font-mono-tech text-[10px] text-[var(--emerald)]">Autorizado</span>
            </div>
            <div className="grid grid-cols-4 gap-1.5">
              {[
                { code: "55", label: "NF-e" },
                { code: "65", label: "NFC-e" },
                { code: "57", label: "CT-e" },
                { code: "58", label: "MDF-e" },
              ].map((doc) => (
                <div
                  key={doc.code}
                  className="rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] p-2 text-center"
                >
                  <div className="font-mono-tech text-xs font-bold text-[var(--ink)]">
                    {doc.code}
                  </div>
                  <div className="font-mono-tech text-[9px] text-[var(--ink-muted)]">
                    {doc.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex w-full max-w-sm items-center justify-center gap-3">
            <div className="flex-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3 shadow-xs">
              <div className="font-mono-tech text-[10px] text-[var(--ink-muted)]">WEB · VERCEL</div>
              <div className="mt-2 space-y-1.5">
                <div className="h-2 w-5/6 rounded bg-[var(--bg-subtle)]" />
                <div className="h-2 w-2/3 rounded" style={{ backgroundColor: `${accent}45` }} />
                <div className="h-2 w-4/5 rounded bg-[var(--bg-subtle)]" />
              </div>
            </div>
            <div className="flex h-28 w-20 flex-col justify-between rounded-xl border-2 border-[var(--border-strong)] bg-[var(--surface)] p-2 shadow-xs">
              <div className="mx-auto h-1 w-6 rounded-full bg-[var(--border-strong)]" />
              <div className="flex flex-col items-center gap-1">
                <Smartphone className="h-5 w-5" style={{ color: accent }} />
                <span className="font-mono-tech text-[8px] font-semibold text-[var(--ink)]">
                  Expo v1.0.53
                </span>
              </div>
              <div className="h-1.5 w-full rounded" style={{ backgroundColor: `${accent}40` }} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
