import { useState } from "react";
import { Link } from "react-router-dom";
import { ErrorState, Reveal, SkeletonGrid } from "@/components/site/primitives";
import { useApi } from "@/hooks/use-api";
import type { Track } from "@/lib/api";
import { cn } from "@/lib/utils";

const lead = "text-[#bba2ee]";
const LEVELS = ["Iniciante", "Intermediário", "Avançado"];

const LEVEL_STYLE: Record<string, { tag: string; bar: string; text: string }> = {
  Iniciante: { tag: "tag-cyan", bar: "bg-cyan", text: "text-cyan" },
  Intermediário: { tag: "tag-brand", bar: "bg-brand", text: "text-brand" },
  Avançado: { tag: "tag border-ink/50 bg-ink/5 text-ink", bar: "bg-brand", text: "text-brand" },
};

function TrackPanel({ track }: { track: Track }) {
  const style = LEVEL_STYLE[track.level] ?? LEVEL_STYLE.Intermediário;
  const weeks = track.weeks ?? Math.max(1, Math.round(track.durationHours / 5));
  const popularity = track.popularity ?? track.progress;

  return (
    <article className="group flex h-full flex-col rounded-[4px] border border-[#2a1552] bg-[#130230] p-6 transition-all duration-300 hover:border-brand/60 hover:shadow-[0_0_32px_-12px_var(--brand)]">
      <div className="flex items-start justify-between gap-4">
        <span aria-hidden className="text-3xl leading-none">
          {track.emoji ?? "📘"}
        </span>
        <span className={cn(style.tag, "py-1")}>{track.level}</span>
      </div>
      <h3 className="mt-6 font-display text-xl font-bold transition-colors group-hover:text-cyan">{track.title}</h3>
      <p className={cn("mt-2 text-sm leading-relaxed", lead)}>{track.description}</p>

      {track.tags && track.tags.length > 0 && (
        <ul className="mt-6 flex flex-wrap gap-1.5">
          {track.tags.map((t) => (
            <li key={t} className="border border-[#33205a] px-2 py-0.5 font-mono text-[10px] tracking-[0.08em] text-[#7d6aa6] uppercase">
              {t}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-auto pt-6">
        <dl className="flex justify-between font-mono text-xs text-muted-foreground/80">
          <div>
            <dt className="sr-only">Etapas</dt>
            <dd>{track.steps.length} etapas</dd>
          </div>
          <div>
            <dt className="sr-only">Duração</dt>
            <dd>{weeks} semanas</dd>
          </div>
          {track.members !== undefined && (
            <div>
              <dt className="sr-only">Membros</dt>
              <dd>{track.members} membros</dd>
            </div>
          )}
        </dl>

        <div className="mt-4 flex justify-between font-mono text-xs">
          <span className="text-muted-foreground/70">Popularidade</span>
          <span className={style.text}>{popularity}%</span>
        </div>
        <div className="mt-2 h-1 overflow-hidden rounded-full bg-[#2a1552]" role="progressbar" aria-valuenow={popularity} aria-valuemin={0} aria-valuemax={100}>
          <div className={cn("h-full rounded-full", style.bar)} style={{ width: `${popularity}%` }} />
        </div>

        <Link
          to={`/trilhas/${track.slug}`}
          className="mt-6 flex h-10 items-center justify-center rounded-[3px] bg-brand font-display text-sm font-bold tracking-[0.03em] text-white transition-all hover:bg-[#f22ef2] hover:shadow-[0_0_28px_-6px_var(--brand)]"
        >
          Explorar trilha →
        </Link>
      </div>
    </article>
  );
}

export default function TracksPage() {
  const { data, error, loading } = useApi<Track[]>("/tracks");
  const [level, setLevel] = useState<string | null>(null);

  const tracks = (level ? data?.filter((t) => t.level === level) : data) ?? [];
  const stats = [
    { value: String(data?.length ?? 0), label: "trilhas" },
    { value: "1.2k+", label: "membros ativos" },
    { value: "100+", label: "recursos" },
  ];

  return (
    <>
      {/* Aprendizado estruturado */}
      <section className="bg-[linear-gradient(180deg,#0e0322_0%,#16043a_70%,#1e0548_100%)]">
        <div className="container-mint pt-16 pb-16 md:pt-20">
          <Reveal>
            <span className="eyebrow">Aprendizado estruturado</span>
            <h1 className="display-lg mt-6">Trilhas de aprendizado</h1>
            <p className={cn("mt-8 max-w-xl text-lg leading-relaxed", lead)}>
              Caminhos criados pela comunidade para desenvolver habilidades em tecnologia, ciência e mais. Encontre sua trilha e
              comece hoje.
            </p>
            <dl className="mt-10 flex gap-8">
              {stats.map((s) => (
                <div key={s.label}>
                  <dd className="font-display text-2xl font-bold text-brand">{s.value}</dd>
                  <dt className="mt-0.5 font-mono text-xs text-muted-foreground/80">{s.label}</dt>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <section className="bg-deep">
        <div className="container-mint pt-12 pb-24">
          <div role="radiogroup" aria-label="Filtrar por nível" className="flex flex-wrap gap-2">
            {[null, ...LEVELS].map((opt) => {
              const active = level === opt;
              return (
                <button
                  key={opt ?? "todos"}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setLevel(opt)}
                  className={cn(
                    "rounded-[2px] border px-2.5 py-1 font-mono text-[11px] tracking-[0.08em] uppercase transition-colors",
                    active ? "border-brand bg-brand text-white" : "border-[#33205a] text-ink/70 hover:border-brand/60 hover:text-ink",
                  )}
                >
                  {opt ?? "Todos"}
                </button>
              );
            })}
          </div>

          <div className="mt-10">
            {loading ? (
              <SkeletonGrid count={6} />
            ) : error ? (
              <ErrorState message={error.message} />
            ) : (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {tracks.map((t, i) => (
                  <Reveal key={t.id} delay={(i % 3) * 70}>
                    <TrackPanel track={t} />
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
