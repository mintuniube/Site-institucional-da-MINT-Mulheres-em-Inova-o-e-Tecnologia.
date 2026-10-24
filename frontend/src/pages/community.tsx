import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/primitives";
import { useAuth } from "@/lib/auth";
import { cn } from "@/lib/utils";

const lead = "text-[#bba2ee]";
const panel = "rounded-[4px] border border-[#2a1552] bg-[#130230]";

const ACTIVITIES = [
  { emoji: "💬", title: "Discussões", text: "Threads abertas sobre tecnologia, ciência, carreira e projetos." },
  { emoji: "🚀", title: "Projetos", text: "Membros compartilham o que estão construindo e buscam colaboradores." },
  { emoji: "📖", title: "Estudos", text: "Grupos de estudo organizados por tema, com metas e encontros periódicos." },
  { emoji: "🌐", title: "Networking", text: "Conexões reais entre estudantes, desenvolvedores e pesquisadores." },
  { emoji: "📅", title: "Eventos", text: "Organização coletiva de meetups, hackathons e workshops." },
  { emoji: "💼", title: "Oportunidades", text: "Vagas, bolsas, editais e chances compartilhadas pela comunidade." },
];

const VOICES = [
  {
    name: "Ana Paula Ferreira",
    role: "Estudante de Computação na UNICAMP",
    quote:
      "A MINT me conectou com pessoas incríveis. Entrei numa iniciação científica, contribuí para um projeto open source e aprendi mais em 3 meses do que em um ano de faculdade sozinha.",
  },
  {
    name: "Lucas Mendes",
    role: "Desenvolvedor em São Paulo, SP",
    quote:
      "O MINT Labs me deu espaço para experimentar ideias que nunca teriam saído do papel. Nosso projeto de IA já tem mais de 100 stars no GitHub.",
  },
  {
    name: "Bruna Oliveira",
    role: "Pesquisadora na UNESP",
    quote:
      "Finalmente encontrei uma comunidade que conecta ciência e tecnologia de forma acessível. As trilhas e os eventos complementam muito a formação acadêmica.",
  },
];

export default function CommunityPage() {
  const { user } = useAuth();
  const joinTo = user ? "/perfil" : "/entrar";

  return (
    <>
      {/* Juntos somos mais */}
      <section className="relative overflow-hidden bg-[linear-gradient(135deg,#12022c_0%,#1a0540_55%,#120234_100%)]">
        <div className="pointer-events-none absolute -top-20 right-10 size-[420px] rounded-full bg-node/30 blur-[120px]" />
        <div className="container-mint relative pt-16 pb-20 md:pt-20">
          <Reveal>
            <span className="eyebrow">Juntos somos mais</span>
            <h1 className="display-lg mt-8">
              Você não precisa
              <br />
              <span className="text-cyan">construir sozinho.</span>
            </h1>
            <p className={cn("mt-8 max-w-xl text-[15px] leading-relaxed", lead)}>
              A comunidade MINT é o espaço para conversar, trocar conhecimento, encontrar pessoas, formar equipes, compartilhar
              projetos e descobrir oportunidades.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button asChild variant="brand" className="h-12 min-w-48 px-7">
                <Link to={joinTo}>Entrar na comunidade</Link>
              </Button>
              <Link
                to="/labs"
                className="inline-flex h-12 min-w-48 items-center justify-center rounded-[3px] border border-ink/25 px-7 font-display text-[15px] font-bold tracking-[0.03em] transition-colors hover:border-ink/60"
              >
                Conhecer o MINT Labs
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Atividades */}
      <section className="bg-deep">
        <div className="container-mint py-24 md:py-28">
          <Reveal>
            <span className="eyebrow">Atividades</span>
            <h2 className="display-md mt-4">
              O que acontece dentro
              <br />
              da comunidade?
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ACTIVITIES.map((a, i) => (
              <Reveal
                key={a.title}
                delay={(i % 3) * 70}
                className={cn(panel, "p-6 transition-colors duration-300 hover:border-brand/50")}
              >
                <span aria-hidden className="text-2xl leading-none">
                  {a.emoji}
                </span>
                <h3 className="mt-5 font-display text-lg font-bold">{a.title}</h3>
                <p className={cn("mt-2 text-sm leading-relaxed", lead)}>{a.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Depoimentos */}
      <section className="bg-[linear-gradient(180deg,#0c0220_0%,#16043a_60%,#1e0548_100%)]">
        <div className="container-mint py-24 md:py-28">
          <Reveal>
            <span className="eyebrow">Depoimentos</span>
            <h2 className="display-md mt-4">Quem já é da MINT</h2>
          </Reveal>
          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {VOICES.map((v, i) => (
              <Reveal as="figure" key={v.name} delay={i * 80} className={cn(panel, "bg-[#170438] p-7")}>
                <span aria-hidden className="block h-px w-8 bg-ink/40" />
                <blockquote className={cn("mt-6 text-sm leading-relaxed italic", lead)}>“{v.quote}”</blockquote>
                <figcaption className="mt-6">
                  <p className="font-display text-sm font-bold">{v.name}</p>
                  <p className="mt-1 font-mono text-xs text-muted-foreground/70">{v.role}</p>
                </figcaption>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Em breve: Discord */}
      <section
        id="discord"
        className="scroll-mt-24 border-t border-ink/5 bg-[linear-gradient(135deg,#1e0548_0%,#14033a_60%,#0c0220_100%)]"
      >
        <Reveal className="container-mint py-24 text-center md:py-28">
          <span className="inline-flex items-center gap-2 border border-cyan/40 bg-cyan/10 px-3 py-1.5 font-mono text-xs text-cyan">
            <span className="size-1.5 animate-pulse-dot rounded-full bg-cyan" />
            Em breve
          </span>
          <h2 className="display-lg mt-8">MINT Discord</h2>
          <p className={cn("mx-auto mt-8 max-w-2xl text-lg leading-relaxed", lead)}>
            Um espaço dedicado para colaboração, projetos e conexão entre membros. Canais por área de interesse, salas de projeto,
            bate-papo aberto e eventos ao vivo. Tudo em um só lugar.
          </p>
          <Button asChild variant="outline" size="lg" className="mt-10 min-w-56">
            <Link to={joinTo}>Me avise quando lançar</Link>
          </Button>
        </Reveal>
      </section>

      {/* Pronto para fazer parte */}
      <section className="bg-deep">
        <Reveal className="container-mint py-24 text-center">
          <h2 className="display-md">Pronto para fazer parte?</h2>
          <p className={cn("mx-auto mt-6 max-w-2xl text-[15px]", lead)}>
            A comunidade está aberta. Venha conversar, aprender, criar e encontrar pessoas que também querem construir o futuro.
          </p>
          <Button asChild variant="brand" size="lg" className="mt-10 min-w-64">
            <Link to={joinTo}>Entrar na comunidade MINT</Link>
          </Button>
        </Reveal>
      </section>
    </>
  );
}
