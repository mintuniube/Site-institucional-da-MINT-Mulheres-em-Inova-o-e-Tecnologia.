import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/primitives";
import { cn } from "@/lib/utils";

const lead = "text-[#bba2ee]";

const STATS = [
  { value: "500+", label: "Membros" },
  { value: "30+", label: "Projetos ativos" },
  { value: "48", label: "Eventos realizados" },
  { value: "7", label: "Trilhas disponíveis" },
];

const INITIATIVES = [
  {
    emoji: "🤝",
    title: "Comunidade",
    subtitle: "Conexão e colaboração",
    text: "Espaço onde membros se encontram, trocam conhecimento, formam equipes e descobrem oportunidades. O coração social da MINT.",
    tags: ["Networking", "Discussões", "Equipes"],
    to: "/comunidade",
    accent: "cyan",
  },
  {
    emoji: "📚",
    title: "Trilhas de Aprendizado",
    subtitle: "Educação estruturada",
    text: "Caminhos de aprendizado criados pela comunidade para desenvolver habilidades em tecnologia, ciência e mais.",
    tags: ["Python", "IA", "Web", "Data Science"],
    to: "/trilhas",
    accent: "brand",
  },
  {
    emoji: "📅",
    title: "Eventos",
    subtitle: "Encontros e experiências",
    text: "Palestras, workshops, hackathons, mostras e meetups. Presenciais, online ou híbridos, sempre conectando pessoas.",
    tags: ["Hackathons", "Palestras", "Workshops"],
    to: "/eventos",
    accent: "cyan",
  },
  {
    emoji: "⚙️",
    title: "Projetos Open Source",
    subtitle: "Construção coletiva",
    text: "Projetos desenvolvidos e mantidos pela comunidade MINT. Contribuições abertas, código público, impacto real.",
    tags: ["GitHub", "Open Source", "Colaboração"],
    to: "/projetos",
    accent: "brand",
  },
  {
    emoji: "✍️",
    title: "Conteúdo",
    subtitle: "Conhecimento compartilhado",
    text: "Artigos, tutoriais, materiais didáticos e publicações produzidas por membros da comunidade MINT.",
    tags: ["Artigos", "Tutoriais", "Publicações"],
    to: "/noticias",
    accent: "cyan",
  },
] as const;

export default function InitiativesPage() {
  return (
    <>
      {/* Ecossistema MINT */}
      <section className="relative overflow-hidden bg-[linear-gradient(135deg,#12022c_0%,#1a0540_55%,#120234_100%)]">
        <div className="pointer-events-none absolute -top-32 right-1/4 size-[620px] rounded-full bg-violet/15 blur-[140px]" />
        <div className="container-mint relative pt-16 pb-20 md:pt-20">
          <Reveal>
            <span className="eyebrow">Ecossistema MINT</span>
            <h1 className="display-lg mt-8">Iniciativas</h1>
            <p className={cn("mt-8 max-w-xl text-lg leading-relaxed", lead)}>
              Todas as iniciativas da MINT fazem parte do mesmo ecossistema. Cada uma se conecta às outras, formando uma rede viva
              de aprendizado, criação e comunidade.
            </p>
          </Reveal>
          <dl className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STATS.map((s, i) => (
              <Reveal key={s.label} delay={i * 70} className="rounded-[4px] border border-[#3a1f6a] bg-[#1a0540]/60 px-5 py-6">
                <dd className="font-display text-3xl font-bold text-brand">{s.value}</dd>
                <dt className="mt-1 font-mono text-xs text-muted-foreground/80">{s.label}</dt>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      <div className="bg-deep">
        {/* MINT Labs */}
        <section className="container-mint pt-6">
          <Reveal className="relative overflow-hidden rounded-[4px] border border-brand/40 bg-[linear-gradient(135deg,#2a0640_0%,#1c0538_55%,#1a0548_100%)] px-6 py-12 md:px-14 md:py-14">
            <div className="grid items-center gap-10 md:grid-cols-[1fr_auto]">
              <div>
                <div className="flex items-center gap-4">
                  <span aria-hidden className="text-4xl leading-none">
                    🔬
                  </span>
                  <span className="tag-brand py-1">Iniciativa principal</span>
                </div>
                <h2 className="display-md mt-6">MINT Labs</h2>
                <p className="mt-3 font-mono text-sm text-brand">O coração experimental</p>
                <p className={cn("mt-5 max-w-xl text-[15px] leading-relaxed", lead)}>
                  Espaço dedicado à criação, experimentação, pesquisa e desenvolvimento de projetos reais. Onde curiosidade vira
                  código e código vira impacto.
                </p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {["Projetos", "Pesquisa", "Prototipação"].map((t) => (
                    <li key={t} className="tag-brand py-1">
                      {t}
                    </li>
                  ))}
                </ul>
                <Button asChild variant="brand" className="mt-8 h-12 px-6">
                  <Link to="/labs">Explorar MINT Labs →</Link>
                </Button>
              </div>
              <div
                aria-hidden
                className="mx-auto hidden size-48 place-items-center rounded-full border border-brand/15 bg-[radial-gradient(circle,rgba(123,47,247,0.25)_0%,transparent_70%)] text-7xl md:mr-24 md:grid"
              >
                🔬
              </div>
            </div>
          </Reveal>
        </section>

        {/* Todas as iniciativas */}
        <section className="container-mint pt-12 pb-24">
          <span className="eyebrow">Todas as iniciativas</span>
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {INITIATIVES.map((item, i) => {
              const accent = item.accent === "cyan" ? "text-cyan" : "text-brand";
              return (
                <Reveal key={item.title} delay={(i % 3) * 70}>
                  <Link
                    to={item.to}
                    className="group flex h-full flex-col rounded-[4px] border border-[#2a1552] bg-[#130230] p-8 transition-all duration-300 hover:border-brand/60 hover:shadow-[0_0_32px_-12px_var(--brand)]"
                  >
                    <span aria-hidden className="text-3xl leading-none">
                      {item.emoji}
                    </span>
                    <h3 className="mt-5 font-display text-xl font-bold transition-colors group-hover:text-cyan">{item.title}</h3>
                    <p className={cn("mt-1 font-mono text-xs", accent)}>{item.subtitle}</p>
                    <p className={cn("mt-5 text-sm leading-relaxed", lead)}>{item.text}</p>
                    <ul className="mt-5 flex flex-wrap gap-1.5">
                      {item.tags.map((t) => (
                        <li
                          key={t}
                          className="border border-[#33205a] px-2 py-0.5 font-mono text-[10px] tracking-[0.08em] text-[#7d6aa6] uppercase"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>
                    <span className={cn("mt-auto inline-flex items-center gap-1 pt-8 font-display text-xs font-semibold", accent)}>
                      Explorar <span className="transition-transform group-hover:translate-x-1">→</span>
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </section>
      </div>

      {/* Ecossistema integrado */}
      <section className="border-t border-ink/5 bg-[linear-gradient(180deg,#0c0220_0%,#16043a_60%,#1e0548_100%)]">
        <Reveal className="container-mint py-24 text-center md:py-28">
          <span className="eyebrow">Ecossistema integrado</span>
          <h2 className="display-md mt-5">
            Tudo conectado.
            <br />
            Tudo é MINT.
          </h2>
          <p className={cn("mx-auto mt-8 max-w-3xl text-[15px] leading-relaxed", lead)}>
            Cada iniciativa se fortalece a partir das outras. A comunidade alimenta os projetos. Os projetos geram conteúdo. O
            conteúdo forma trilhas. As trilhas criam novos membros para a comunidade.
          </p>
          <Button asChild variant="brand" size="lg" className="mt-10 min-w-64">
            <Link to="/entrar">Fazer parte do ecossistema</Link>
          </Button>
        </Reveal>
      </section>
    </>
  );
}
