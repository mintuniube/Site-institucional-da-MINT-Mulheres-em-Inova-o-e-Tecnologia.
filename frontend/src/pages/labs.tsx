import { Link } from "react-router-dom";
import { HexField } from "@/components/site/visuals";
import { Button } from "@/components/ui/button";
import { ErrorState, Reveal, SkeletonGrid } from "@/components/site/primitives";
import { useApi } from "@/hooks/use-api";
import type { Project } from "@/lib/api";
import { cn } from "@/lib/utils";

const lead = "text-[#bba2ee]";

const METHOD = [
  {
    code: "01",
    glyph: "◎",
    title: "Explorar",
    subtitle: "Pesquisa e descoberta",
    text: "Identificar problemas relevantes, revisar literatura, mapear o estado da arte e definir hipóteses de pesquisa.",
  },
  {
    code: "02",
    glyph: "⬡",
    title: "Construir",
    subtitle: "Desenvolvimento de projetos",
    text: "Transformar hipóteses em código, sistemas e soluções funcionais com metodologias ágeis e colaborativas.",
  },
  {
    code: "03",
    glyph: "◈",
    title: "Experimentar",
    subtitle: "Prototipação e testes",
    text: "Validar ideias com protótipos rápidos, testes de usuário, análises de dados e iterações constantes.",
  },
  {
    code: "04",
    glyph: "△",
    title: "Compartilhar",
    subtitle: "Conhecimento e resultados",
    text: "Publicar aprendizados, apresentar em eventos, contribuir para o ecossistema open source.",
  },
];

export default function LabsPage() {
  const { data, error, loading } = useApi<Project[]>("/projects?labs=true");

  return (
    <div className="bg-deep text-paper">
      {/* Hero */}
      <section className="relative flex min-h-[min(calc(100svh-72px),1000px)] items-center overflow-hidden bg-[radial-gradient(ellipse_40%_50%_at_100%_55%,rgba(150,10,170,0.35),transparent_70%),linear-gradient(160deg,#12042b_0%,#250657_45%,#2a0660_60%,#160440_85%,#0c0320_100%)]">
        <HexField />
        <div className="container-mint relative py-24">
          <div className="mx-auto w-full max-w-[560px]">
            <p className="eyebrow">Iniciativa principal da MINT</p>
            <h1 className="display-lg mt-6">
              <span className="block">MINT</span>
              <span className="relative inline-block">
                <span className="text-gradient relative z-10 pb-1">Labs</span>
                <span aria-hidden className="absolute top-1/2 -right-8 size-20 -translate-y-1/2 animate-glow rounded-full bg-brand/45 blur-xl" />
              </span>
            </h1>
            <p className="mt-6 text-lg font-semibold text-[#d9ccf5]">Onde ideias viram experimentos.</p>
            <p className="mt-4 text-[15px] leading-relaxed font-medium text-[#a996d6]">
              O MINT Labs é o espaço dedicado à criação, experimentação, pesquisa e desenvolvimento de projetos. Aqui, membros
              da comunidade transformam curiosidade em código, e código em impacto.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild>
                <Link to="/contato?tipo=MINT%20Labs">Participar do Labs</Link>
              </Button>
              <Button asChild variant="outline">
                <a href="#projetos">Explorar projetos →</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Metodologia */}
      <section className="bg-deep">
        <div className="container-mint py-24 md:py-28">
          <Reveal>
            <span className="eyebrow">Metodologia</span>
            <h2 className="display-md mt-4">Como o Labs funciona</h2>
          </Reveal>
          <ol className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4">
            {METHOD.map((m, i) => {
              const brand = i % 2 === 0;
              return (
                <Reveal
                  as="li"
                  key={m.code}
                  delay={i * 80}
                  className="relative border-[#2a1552] px-8 pt-12 pb-8 lg:border-l lg:first:border-l-0"
                >
                  <span
                    aria-hidden
                    className={cn(
                      "absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent to-transparent",
                      brand ? "via-brand/60" : "via-cyan/60",
                    )}
                  />
                  <span aria-hidden className={cn("block text-2xl leading-none", brand ? "text-brand" : "text-cyan")}>
                    {m.glyph}
                  </span>
                  <p className="mt-5 font-mono text-xs text-muted-foreground/60">{m.code}</p>
                  <h3 className="mt-3 font-display text-xl font-bold">{m.title}</h3>
                  <p className={cn("mt-1 font-mono text-xs", brand ? "text-brand" : "text-cyan")}>{m.subtitle}</p>
                  <p className={cn("mt-5 text-sm leading-relaxed", lead)}>{m.text}</p>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Projetos em andamento */}
      <section id="projetos" className="scroll-mt-16 bg-[linear-gradient(180deg,#08020f_0%,#120232_55%,#1e0548_100%)]">
        <div className="container-mint py-24 md:py-28">
          <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="eyebrow">Projetos em andamento</span>
              <h2 className="display-md mt-4">
                O que estamos
                <br />
                construindo agora
              </h2>
            </div>
            {data && (
              <p className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
                <span className="size-2 animate-pulse-dot rounded-full bg-brand" />
                {data.length} projetos ativos
              </p>
            )}
          </Reveal>
          <div className="mt-14">
            {loading ? (
              <SkeletonGrid count={6} />
            ) : error ? (
              <ErrorState message={error.message} />
            ) : (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {data?.map((p, i) => (
                  <Reveal key={p.id} delay={(i % 3) * 80}>
                    <article className="group flex h-full flex-col rounded-[4px] border border-[#2a1552] bg-[#160436]/80 p-6 transition-all duration-300 hover:border-brand/60 hover:shadow-[0_0_32px_-12px_var(--brand)]">
                      <div className="flex items-center justify-between gap-4">
                        <span className={cn(i % 2 === 0 ? "tag-brand" : "tag-cyan", "py-1")}>{p.status}</span>
                        {p.members !== undefined && (
                          <span className="font-mono text-xs text-muted-foreground/70">{p.members} membros</span>
                        )}
                      </div>
                      <h3 className="mt-5 font-display text-xl font-bold transition-colors group-hover:text-cyan">
                        <a href={p.repoUrl} target="_blank" rel="noreferrer">
                          {p.name}
                        </a>
                      </h3>
                      <p className={cn("mt-2 text-sm leading-relaxed", lead)}>{p.description}</p>
                      <ul className="mt-auto flex flex-wrap gap-1.5 pt-6">
                        {p.tags.map((t) => (
                          <li
                            key={t}
                            className="border border-[#33205a] px-2 py-0.5 font-mono text-[10px] tracking-[0.08em] text-[#7d6aa6] uppercase"
                          >
                            {t}
                          </li>
                        ))}
                      </ul>
                    </article>
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Em breve: Discord */}
      <section className="relative overflow-hidden border-t border-brand/10 bg-[linear-gradient(135deg,#1e0548_0%,#14033a_60%,#0e0226_100%)]">
        <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-60" />
        <Reveal className="container-mint relative py-24 text-center">
          <span className="tag-cyan py-1">Em breve</span>
          <h2 className="display-lg mt-6">
            MINT Labs
            <br />
            <span className="text-cyan">no Discord</span>
          </h2>
          <p className={cn("mx-auto mt-8 max-w-2xl text-lg leading-relaxed", lead)}>
            Um espaço dedicado para colaboração, projetos e conexão entre membros. Canais por área, salas de projeto, eventos ao
            vivo e muito mais.
          </p>
          <Button asChild variant="outline" size="lg" className="mt-10 min-w-60">
            <Link to="/entrar">Me avise quando lançar</Link>
          </Button>
        </Reveal>
      </section>
    </div>
  );
}
