import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { INITIATIVES } from "@/lib/content";
import { Reveal } from "./primitives";
import { cn } from "@/lib/utils";

const LAYERS = [
  { name: "MINT", text: "O ecossistema que conecta tudo." },
  { name: "Comunidade", text: "Pessoas que aprendem e constroem juntas." },
  { name: "Aprendizado", text: "Trilhas, materiais e mentorias." },
  { name: "Eventos", text: "Palestras, workshops, hackathons e mostras." },
  { name: "Projetos", text: "Código aberto e soluções reais." },
  { name: "Ciência", text: "Método, pesquisa e iniciação científica." },
  { name: "MINT Labs", text: "O coração experimental." },
];

/** Hierarquia do ecossistema em camadas: cada nível se apoia no anterior até o Labs. */
export function EcosystemLayers() {
  return (
    <ol className="relative">
      {LAYERS.map((l, i) => {
        const core = i === LAYERS.length - 1;
        return (
          <Reveal as="li" key={l.name} delay={i * 60}>
            <div
              className={cn(
                "group grid grid-cols-[3rem_1fr] items-center gap-4 border-t border-ink/10 py-5 transition-colors sm:grid-cols-[4rem_1fr_1fr]",
                core && "rounded-2xl border-t-0 bg-deep px-5 text-paper",
              )}
              style={{ marginLeft: `min(${i * 3}%, ${i * 1.5}rem)` }}
            >
              <span className={cn("font-mono text-xs", core ? "text-brand" : "text-muted-foreground")}>
                {String(i).padStart(2, "0")}
              </span>
              <span className="font-display text-2xl font-semibold tracking-tight md:text-3xl">
                {l.name}
                {core && <span className="ml-2 inline-block size-2 animate-pulse-dot rounded-full bg-brand align-middle" />}
              </span>
              <span className={cn("col-start-2 text-sm sm:col-start-3", core ? "text-paper/60" : "text-muted-foreground")}>
                {l.text}
              </span>
            </div>
          </Reveal>
        );
      })}
    </ol>
  );
}

/** Mapa orbital das iniciativas, com o MINT Labs no centro. */
export function EcosystemMap() {
  const orbit = INITIATIVES.filter((i) => !("core" in i));
  const core = INITIATIVES.find((i) => "core" in i)!;

  return (
    <>
      {/* desktop: mapa orbital */}
      <div className="relative mx-auto hidden aspect-square w-full max-w-3xl md:block">
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden>
          <circle cx="50" cy="50" r="38" fill="none" stroke="var(--ink)" strokeOpacity="0.12" strokeWidth="0.25" strokeDasharray="0.8 1.2" />
          <circle cx="50" cy="50" r="24" fill="none" stroke="var(--brand)" strokeWidth="0.3" />
          {orbit.map((_, i) => {
            const a = (i / orbit.length) * Math.PI * 2 - Math.PI / 2;
            return (
              <line
                key={i}
                x1="50"
                y1="50"
                x2={50 + Math.cos(a) * 38}
                y2={50 + Math.sin(a) * 38}
                stroke="var(--ink)"
                strokeOpacity="0.2"
                strokeWidth="0.25"
              />
            );
          })}
        </svg>

        <Link
          to={core.to}
          className="group absolute top-1/2 left-1/2 flex size-[34%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full bg-deep text-center text-paper shadow-[0_30px_80px_-30px_rgba(230,10,230,0.45)] transition-transform duration-300 hover:scale-105"
        >
          <core.icon className="size-7 text-brand" strokeWidth={1.5} />
          <span className="mt-3 font-display text-2xl font-semibold tracking-tight">{core.title}</span>
          <span className="mt-1 max-w-[70%] text-xs text-paper/60">{core.text}</span>
        </Link>

        {orbit.map((item, i) => {
          const a = (i / orbit.length) * Math.PI * 2 - Math.PI / 2;
          return (
            <Link
              key={item.slug}
              to={item.to}
              className="group absolute flex w-44 -translate-x-1/2 -translate-y-1/2 flex-col items-center rounded-2xl border border-ink/10 bg-surface p-4 text-center shadow-sm transition-all duration-300 hover:-translate-y-[calc(50%+4px)] hover:border-brand hover:shadow-lg"
              style={{ left: `${50 + Math.cos(a) * 38}%`, top: `${50 + Math.sin(a) * 38}%` }}
            >
              <span className="grid size-10 place-items-center rounded-xl bg-brand-soft text-brand-strong transition-colors group-hover:bg-brand group-hover:text-ink">
                <item.icon className="size-5" strokeWidth={1.75} />
              </span>
              <span className="mt-3 font-display text-lg font-semibold">{item.title}</span>
              <span className="mt-0.5 text-xs leading-snug text-muted-foreground">{item.text}</span>
            </Link>
          );
        })}
      </div>

      {/* mobile: lista conectada */}
      <ul className="relative space-y-3 md:hidden">
        <span aria-hidden className="absolute top-6 bottom-6 left-[27px] w-px bg-ink/15" />
        {[core, ...orbit].map((item) => (
          <li key={item.slug} className="relative">
            <Link
              to={item.to}
              className={cn(
                "flex items-center gap-4 rounded-2xl border p-4 transition-colors",
                "core" in item ? "border-ink bg-deep text-paper" : "border-ink/10 bg-surface hover:border-brand",
              )}
            >
              <span
                className={cn(
                  "relative grid size-11 shrink-0 place-items-center rounded-xl",
                  "core" in item ? "bg-brand text-ink" : "bg-brand-soft text-brand-strong",
                )}
              >
                <item.icon className="size-5" />
              </span>
              <span className="flex-1">
                <span className="block font-display text-lg font-semibold">{item.title}</span>
                <span className={cn("block text-sm", "core" in item ? "text-paper/60" : "text-muted-foreground")}>{item.text}</span>
              </span>
              <ArrowRight className="size-4 opacity-50" />
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
