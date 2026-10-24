import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DiscordIcon } from "./brand-icons";
import { ErrorState, Reveal, SkeletonGrid } from "./primitives";
import { useApi } from "@/hooks/use-api";
import type { MintEvent, Project } from "@/lib/api";
import { EXTRACURRICULARS, LAB_PHASES, LANGUAGE_COLOR, PILLARS } from "@/lib/content";
import { cn, dateParts } from "@/lib/utils";

/* Card escuro padrão das seções da home, como nos prints de referência. */
const panel = "rounded-[4px] border border-[#2a1552] bg-[#130230]";
const lead = "text-[#bba2ee]";

function Arrow() {
  return <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>;
}

function HeaderLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link to={to} className="group inline-flex items-center gap-1.5 font-display text-base font-semibold text-cyan hover:text-ink">
      {children} <Arrow />
    </Link>
  );
}

/* ------------------------------ O que é a MINT ------------------------------ */

export function PillarsSection() {
  return (
    <section id="o-que-e" className="scroll-mt-24 bg-deep">
      <div className="container-mint py-24 md:py-28">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <span className="eyebrow">O que é a MINT</span>
            <h2 className="display-md mt-4">
              Mais do que
              <br />
              uma comunidade.
            </h2>
          </Reveal>
          <Reveal delay={100} className="lg:pt-1">
            <p className={cn("text-[15px] leading-[1.75]", lead)}>
              A MINT conecta aprendizado, projetos, eventos, ciência, tecnologia e pessoas. Somos um ecossistema vivo onde
              estudantes, desenvolvedores, pesquisadores e curiosos encontram espaço para crescer, criar e colaborar.
            </p>
            <div className="mt-7">
              <HeaderLink to="/a-mint">Conheça a MINT</HeaderLink>
            </div>
          </Reveal>
        </div>

        <div className="mt-24 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PILLARS.map((p, i) => (
            <Reveal
              key={p.title}
              delay={(i % 3) * 60}
              className={cn(panel, "p-6 transition-colors duration-300 hover:border-brand/50")}
            >
              <span aria-hidden className="block text-lg leading-none text-brand">
                {p.glyph}
              </span>
              <h3 className="mt-6 font-display text-lg font-bold">{p.title}</h3>
              <p className={cn("mt-2 text-sm", lead)}>{p.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------- MINT Labs -------------------------------- */

export function LabsSection() {
  return (
    <section
      id="labs"
      className="relative scroll-mt-16 overflow-hidden bg-[linear-gradient(135deg,#1a0541_0%,#120233_45%,#1c0442_100%)]"
    >
      <div className="pointer-events-none absolute -bottom-40 -left-40 size-[520px] rounded-full bg-violet/10 blur-[120px]" />
      <div className="pointer-events-none absolute -top-40 right-0 size-[520px] rounded-full bg-brand/10 blur-[140px]" />

      <div className="container-mint relative py-24 md:py-28">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <span className="eyebrow">Iniciativa principal</span>
            <h2 className="display-lg mt-6">
              MINT <span className="text-gradient">Labs</span>
            </h2>
            <p className={cn("mt-6 text-lg", lead)}>Onde ideias viram experimentos. O coração experimental da MINT.</p>
          </Reveal>
          <Reveal delay={120} className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
            <Button asChild variant="brand">
              <Link to="/labs">Conheça o MINT Labs →</Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/projetos">Explorar projetos →</Link>
            </Button>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {LAB_PHASES.map((p, i) => (
            <Reveal
              key={p.code}
              delay={i * 80}
              className="rounded-[4px] border border-brand/20 bg-[#1e0441]/70 p-6 transition-colors duration-300 hover:border-brand/60"
            >
              <span aria-hidden className="block text-lg leading-none text-brand">
                {p.glyph}
              </span>
              <h3 className="mt-6 font-display text-xl font-bold">{p.title}</h3>
              <p className={cn("mt-2 text-sm", lead)}>{p.text}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 flex flex-wrap items-center gap-4 rounded-[4px] border border-cyan/15 bg-[#15123f]/80 px-6 py-5">
          <span aria-hidden className="text-xl leading-none">
            🔮
          </span>
          <span className="tag-cyan py-1">Em breve</span>
          <p className={cn("text-sm", lead)}>
            O MINT Labs terá seu próprio espaço no Discord, para colaboração, projetos e conexão em tempo real.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ----------------------------- Extracurriculares ---------------------------- */

export function ExtracurricularSection({ showHeader = true }: { showHeader?: boolean }) {
  return (
    <section id="oportunidades" className="scroll-mt-24 bg-deep">
      <div className="container-mint py-24 md:py-28">
        {showHeader && (
          <Reveal className="max-w-2xl">
            <span className="eyebrow">Além da sala de aula</span>
            <h2 className="display-md mt-4">
              Seu aprendizado não
              <br />
              termina na sala de aula.
            </h2>
            <p className={cn("mt-6 max-w-xl text-[15px] leading-relaxed", lead)}>
              Desenvolvimento acadêmico e profissional também acontece através de experiências extracurriculares. A MINT
              conecta você a essas oportunidades.
            </p>
          </Reveal>
        )}

        <div className={cn("grid gap-4 sm:grid-cols-2 lg:grid-cols-3", showHeader && "mt-14")}>
          {EXTRACURRICULARS.map((item, i) => (
            <Reveal key={item.title} delay={(i % 3) * 70}>
              <Link
                to={item.to}
                className={cn(
                  panel,
                  "group flex h-full flex-col p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/70 hover:shadow-[0_0_32px_-10px_var(--brand)]",
                )}
              >
                <span aria-hidden className="text-2xl leading-none">
                  {item.emoji}
                </span>
                <h3 className="mt-5 font-display text-lg font-bold transition-colors group-hover:text-cyan">{item.title}</h3>
                <p className={cn("mt-2 text-sm", lead)}>{item.text}</p>
                <span className="mt-6 inline-flex items-center gap-1 font-display text-xs font-semibold text-brand">
                  {item.cta} <Arrow />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>

        {showHeader && (
          <Reveal className="mt-10">
            <Link
              to="/eventos"
              className="group inline-flex h-12 items-center gap-2 rounded-[3px] border border-ink/20 px-6 font-display text-base font-bold tracking-[0.02em] transition-colors hover:border-ink/50"
            >
              Explorar oportunidades <Arrow />
            </Link>
          </Reveal>
        )}
      </div>
    </section>
  );
}

/* --------------------------------- Eventos ---------------------------------- */

export function AgendaCard({ event, pin = false }: { event: MintEvent; pin?: boolean }) {
  const { day, month } = dateParts(event.startsAt);
  const color = event.category === "Hackathon" ? "var(--brand)" : "var(--cyan)";

  return (
    <article className={cn(panel, "group relative flex h-full flex-col p-6 transition-colors duration-300 hover:border-brand/50")}>
      <div className="flex items-center justify-between gap-4">
        <span className="font-mono text-xs font-bold uppercase" style={{ color }}>
          {day} {month}
        </span>
        <span
          className="border px-2 py-0.5 font-mono text-[10px] tracking-[0.1em] uppercase"
          style={{
            color,
            borderColor: `color-mix(in oklab, ${color} 45%, transparent)`,
            background: `color-mix(in oklab, ${color} 8%, transparent)`,
          }}
        >
          {event.category}
        </span>
      </div>
      <h3 className="mt-5 font-display text-xl leading-tight font-bold">
        <Link to={`/eventos/${event.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">
          {event.title}
        </Link>
      </h3>
      <p className={cn("mt-2 text-sm leading-relaxed", lead)}>{event.description}</p>
      <div className="mt-auto flex items-center justify-between gap-4 pt-6">
        <span className="truncate font-mono text-xs text-muted-foreground/80">
          {pin && <span aria-hidden className="mr-1.5">📍</span>}
          {event.location}
        </span>
        <span className="inline-flex shrink-0 items-center gap-1 font-display text-xs font-semibold text-brand">
          Saiba mais <Arrow />
        </span>
      </div>
    </article>
  );
}

export function UpcomingEventsSection() {
  const { data, error, loading } = useApi<MintEvent[]>("/events?upcoming=true&limit=3");

  return (
    <section className="bg-deep">
      <div className="container-mint py-24 md:py-28">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="eyebrow">Agenda</span>
            <h2 className="display-md mt-4">Próximos eventos</h2>
          </div>
          <HeaderLink to="/eventos">Ver todos os eventos</HeaderLink>
        </Reveal>
        <div className="mt-14">
          {loading ? (
            <SkeletonGrid />
          ) : error ? (
            <ErrorState message={error.message} />
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {data?.map((e, i) => (
                <Reveal key={e.id} delay={i * 80}>
                  <AgendaCard event={e} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------- GitHub ---------------------------------- */

function RepoCard({ project }: { project: Project }) {
  return (
    <article className={cn(panel, "flex h-full flex-col p-6 transition-colors duration-300 hover:border-brand/50")}>
      <div className="flex items-start justify-between gap-4">
        <h3 className="truncate font-mono text-sm font-bold text-cyan">{project.name}</h3>
        <span className="shrink-0 font-mono text-xs text-muted-foreground/80">★ {project.stars}</span>
      </div>
      <p className={cn("mt-4 text-sm", lead)}>{project.description}</p>
      <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-3 pt-6">
        <span className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground">
          <span className="size-2 rounded-full" style={{ background: LANGUAGE_COLOR[project.language] ?? "var(--brand)" }} />
          {project.language}
        </span>
        <ul className="flex flex-wrap gap-1.5">
          {project.tags.map((t) => (
            <li key={t} className="border border-[#33205a] px-2 py-0.5 font-mono text-[10px] tracking-[0.08em] text-[#7d6aa6] uppercase">
              {t}
            </li>
          ))}
        </ul>
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noreferrer"
          className="group ml-auto inline-flex items-center gap-1 font-display text-xs font-semibold text-brand hover:text-brand-strong"
        >
          Ver no GitHub <Arrow />
        </a>
      </div>
    </article>
  );
}

export function GithubSection({ limit = 4 }: { limit?: number }) {
  const { data, error, loading } = useApi<Project[]>(`/projects?limit=${limit}`);

  return (
    <section className="bg-deep">
      <div className="container-mint py-24 md:py-28">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="eyebrow">Open source</span>
            <h2 className="display-md mt-4">
              O que estamos
              <br />
              construindo?
            </h2>
          </div>
          <HeaderLink to="/projetos">Explorar GitHub</HeaderLink>
        </Reveal>
        <div className="mt-16">
          {loading ? (
            <SkeletonGrid count={limit} className="lg:grid-cols-2" />
          ) : error ? (
            <ErrorState message={error.message} />
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {data?.map((p, i) => (
                <Reveal key={p.id} delay={(i % 2) * 80}>
                  <RepoCard project={p} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------- Empresas e escolas ---------------------------- */

export function PartnersSection() {
  const paths = [
    {
      emoji: "🏢",
      who: "Sou uma empresa",
      cta: "Quero conversar sobre uma parceria",
      to: "/contato?tipo=Empresa",
      text: "Hackathons, desafios tecnológicos, parcerias e acesso a talentos da comunidade.",
    },
    {
      emoji: "🏫",
      who: "Sou uma escola/instituição",
      cta: "Quero levar a MINT para minha comunidade",
      to: "/contato?tipo=Escola",
      text: "Palestras, workshops, iniciativas educacionais e conexão com a comunidade MINT.",
    },
  ];

  return (
    <section
      id="parcerias"
      className="scroll-mt-24 border-t border-ink/5 bg-[linear-gradient(160deg,#1c0446_0%,#120232_50%,#0c0220_100%)]"
    >
      <div className="container-mint py-24 md:py-28">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Parcerias</span>
          <h2 className="display-md mt-4">
            Quer construir algo
            <br />
            com a MINT?
          </h2>
          <p className={cn("mx-auto mt-6 max-w-xl text-[15px] leading-relaxed", lead)}>
            Empresas, escolas e organizações podem colaborar com a MINT através de eventos, parcerias, projetos e iniciativas
            educacionais.
          </p>
        </Reveal>
        <div className="mx-auto mt-14 grid max-w-3xl gap-6 md:grid-cols-2">
          {paths.map((p, i) => (
            <Reveal key={p.who} delay={i * 100}>
              <Link
                to={p.to}
                className={cn(panel, "group flex h-full flex-col bg-[#170438] p-8 transition-colors duration-300 hover:border-brand/60")}
              >
                <span aria-hidden className="text-3xl leading-none">
                  {p.emoji}
                </span>
                <p className="mt-6 font-display text-xl font-bold">{p.who}</p>
                <p className={cn("mt-3 text-sm leading-relaxed", lead)}>{p.text}</p>
                <span className="mt-auto inline-flex items-center gap-1 pt-8 font-display text-sm font-semibold text-cyan">
                  {p.cta} <Arrow />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------- CTA da comunidade ----------------------------- */

export function CommunityCTA() {
  return (
    <section className="container-mint pb-24 md:pb-32">
      <Reveal className="relative overflow-hidden rounded-3xl border border-brand/40 bg-[linear-gradient(135deg,#3a0a52_0%,#1a0538_55%,#0e0421_100%)] px-6 py-16 text-ink shadow-[0_0_80px_-30px_var(--brand)] md:px-16 md:py-24">
        <svg aria-hidden viewBox="0 0 400 400" className="pointer-events-none absolute -right-20 -bottom-24 size-[420px] opacity-90 md:right-0">
          <circle cx="200" cy="200" r="180" fill="none" stroke="var(--ink)" strokeOpacity="0.15" />
          <circle cx="200" cy="200" r="120" fill="none" stroke="var(--ink)" strokeOpacity="0.2" strokeDasharray="3 6" />
          <circle cx="200" cy="200" r="60" fill="var(--ink)" />
          <circle cx="320" cy="110" r="10" fill="var(--paper)" />
          <circle cx="90" cy="280" r="7" fill="var(--ink)" />
          <line x1="200" y1="200" x2="320" y2="110" stroke="var(--ink)" strokeWidth="1.5" />
          <line x1="200" y1="200" x2="90" y2="280" stroke="var(--ink)" strokeWidth="1.5" />
        </svg>
        <div className="relative max-w-2xl">
          <p className="font-mono text-[11px] tracking-[0.18em] uppercase">Comunidade MINT</p>
          <h2 className="display-lg mt-4">Você não precisa construir sozinho.</h2>
          <p className="mt-6 max-w-xl text-lg text-ink/75">
            Aprenda aqui, participe aqui, crie coisas aqui e conheça pessoas que também querem construir o futuro.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link to="/entrar">
                Entrar na comunidade <ArrowUpRight />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/comunidade">Como funciona</Link>
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ------------------------------ Discord em breve ---------------------------- */

export function DiscordSoon() {
  return (
    <div id="discord" className="relative scroll-mt-24 overflow-hidden rounded-3xl bg-deep p-8 text-paper md:p-14">
      <div className="bg-grid-dark pointer-events-none absolute inset-0" />
      <div className="relative grid gap-10 md:grid-cols-2 md:items-center">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/10 px-3 py-1 font-mono text-[11px] tracking-wider text-brand uppercase">
            <span className="size-1.5 animate-pulse-dot rounded-full bg-brand" />
            Em breve
          </span>
          <h3 className="display-md mt-6">MINT Discord</h3>
          <p className="mt-4 max-w-md text-lg text-paper/65">
            Um espaço dedicado para colaboração, projetos e conexão entre membros.
          </p>
          <Button asChild variant="brand" size="lg" className="mt-8">
            <Link to="/entrar">
              Quero ser avisado <ArrowRight />
            </Link>
          </Button>
        </div>
        <div className="rounded-2xl border border-paper/10 bg-ink-2 p-4 font-mono text-sm shadow-2xl">
          <div className="flex items-center gap-2 border-b border-paper/10 pb-3 text-paper/50">
            <DiscordIcon className="size-4" /> mint-community
          </div>
          <ul className="mt-3 space-y-1">
            {[
              ["#", "boas-vindas", false],
              ["#", "mint-labs", true],
              ["#", "projetos", false],
              ["#", "estudos-python", false],
              ["#", "oportunidades", false],
              ["🔊", "sala-de-foco", false],
            ].map(([icon, name, on]) => (
              <li
                key={name as string}
                className={cn("flex items-center gap-2 rounded-md px-2 py-1.5", on ? "bg-paper/10 text-paper" : "text-paper/45")}
              >
                <span className="w-4 text-center opacity-60">{icon}</span>
                {name}
                {on && <span className="ml-auto size-1.5 rounded-full bg-brand" />}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
