import { useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { EmptyState, ErrorState, Reveal, SkeletonGrid } from "@/components/site/primitives";
import { AgendaCard } from "@/components/site/sections";
import { useApi } from "@/hooks/use-api";
import type { MintEvent } from "@/lib/api";
import { EVENT_CATEGORIES } from "@/lib/content";
import { cn, dateParts } from "@/lib/utils";

const lead = "text-[#bba2ee]";
const BRAND_CATEGORIES = new Set(["Hackathon", "Competição", "Palestra"]);

function EventRow({ event }: { event: MintEvent }) {
  const { day, month } = dateParts(event.startsAt);
  const brand = BRAND_CATEGORIES.has(event.category);
  const color = brand ? "text-brand" : "text-cyan";

  return (
    <article className="group relative flex items-center gap-5 rounded-[4px] border border-[#2a1552] bg-[#130230] px-5 py-6 transition-all duration-300 hover:border-brand/60 hover:shadow-[0_0_32px_-12px_var(--brand)] sm:gap-6">
      <div className="w-16 shrink-0 font-mono">
        <p className={cn("text-sm font-bold uppercase", color)}>
          {day} {month}
        </p>
        <p className="text-xs text-muted-foreground/60">{new Date(event.startsAt).getFullYear()}</p>
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-3">
          <span className={cn(brand ? "tag-brand" : "tag-cyan", "py-1")}>{event.category}</span>
          <span className="font-mono text-xs text-muted-foreground/70">
            <span aria-hidden className="mr-1.5">📍</span>
            {event.location}
          </span>
        </div>
        <h3 className="mt-2 font-display text-lg leading-tight font-bold transition-colors group-hover:text-cyan">
          <Link to={`/eventos/${event.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">
            {event.title}
          </Link>
        </h3>
        <p className="mt-1.5 line-clamp-2 text-sm text-[#8f7bbf]">{event.description}</p>
      </div>

      <span className="hidden h-10 shrink-0 items-center rounded-[3px] border border-ink/25 px-4 font-display text-sm font-bold tracking-[0.03em] transition-colors group-hover:border-ink/60 sm:inline-flex">
        Saiba mais
      </span>
    </article>
  );
}

export default function EventsPage() {
  const [params, setParams] = useSearchParams();
  const category = params.get("categoria");
  const { data, error, loading } = useApi<MintEvent[]>("/events?upcoming=true");

  const filtered = useMemo(() => (category ? data?.filter((e) => e.category === category) : data) ?? [], [data, category]);
  const next = data?.slice(0, 3) ?? [];

  return (
    <>
      {/* Agenda */}
      <section className="bg-[linear-gradient(180deg,#0e0322_0%,#16043a_70%,#1e0548_100%)]">
        <div className="container-mint pt-16 pb-16 md:pt-20">
          <Reveal>
            <span className="eyebrow">Agenda</span>
            <h1 className="display-lg mt-6">Eventos</h1>
            <p className={cn("mt-8 max-w-xl text-lg leading-relaxed", lead)}>
              Palestras, workshops, hackathons, meetups e muito mais. Encontre o próximo evento e participe da comunidade MINT.
            </p>
          </Reveal>
        </div>
      </section>

      <div className="bg-deep">
        {/* Próximos destaques */}
        <section className="container-mint pt-14">
          <span className="eyebrow">Próximos destaques</span>
          <div className="mt-6">
            {loading ? (
              <SkeletonGrid />
            ) : error ? (
              <ErrorState message={error.message} />
            ) : (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {next.map((e, i) => (
                  <Reveal key={e.id} delay={i * 80}>
                    <AgendaCard event={e} pin />
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Todos os eventos */}
        <section id="agenda" className="container-mint scroll-mt-24 pt-20 pb-24">
          <span className="eyebrow">Todos os eventos</span>
          <div role="radiogroup" aria-label="Filtrar por categoria" className="mt-5 flex flex-wrap gap-2">
            {[null, ...EVENT_CATEGORIES].map((opt) => {
              const active = category === opt;
              return (
                <button
                  key={opt ?? "todos"}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setParams(opt ? { categoria: opt } : {}, { replace: true })}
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

          <div className="mt-8 space-y-3">
            {loading ? (
              <SkeletonGrid count={3} />
            ) : error ? null : filtered.length === 0 ? (
              <EmptyState>Nenhum evento de “{category}” agendado por enquanto.</EmptyState>
            ) : (
              filtered.map((e) => <EventRow key={e.id} event={e} />)
            )}
          </div>
        </section>
      </div>
    </>
  );
}
