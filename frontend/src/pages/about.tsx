import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/primitives";
import { cn } from "@/lib/utils";

const panel = "rounded-[4px] border border-[#2a1552] bg-[#130230]";
const lead = "text-[#bba2ee]";

const VALUES = [
  { glyph: "◎", title: "Abertura", text: "Conhecimento aberto, código aberto, comunidade aberta." },
  { glyph: "⬡", title: "Colaboração", text: "Construímos juntos. Ninguém cresce sozinho." },
  { glyph: "◈", title: "Experimentação", text: "Errar rápido, aprender mais rápido ainda." },
  { glyph: "△", title: "Impacto", text: "Tecnologia a serviço da sociedade brasileira." },
];

const AUDIENCE = [
  {
    emoji: "🎓",
    title: "Estudantes",
    items: ["Trilhas de aprendizado", "Iniciação científica", "Hackathons", "MINT Labs", "Comunidade", "GitHub"],
  },
  {
    emoji: "💻",
    title: "Desenvolvedores",
    items: ["Projetos open source", "MINT Labs", "Eventos técnicos", "Networking", "Contribuições", "Comunidade"],
  },
  {
    emoji: "🔬",
    title: "Pesquisadores",
    items: ["Iniciação científica", "Publicações", "Eventos acadêmicos", "Projetos aplicados", "Mentoria", "Comunidade"],
  },
  {
    emoji: "🏢",
    title: "Empresas e Escolas",
    items: ["Parcerias", "Hackathons", "Palestras", "Workshops", "Acesso a talentos", "Iniciativas educacionais"],
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Quem somos */}
      <section className="relative overflow-hidden bg-[linear-gradient(135deg,#12022c_0%,#1a0540_55%,#120234_100%)]">
        <div className="pointer-events-none absolute -top-32 left-1/3 size-[620px] rounded-full bg-violet/15 blur-[140px]" />
        <div className="pointer-events-none absolute top-1/3 -left-40 size-[420px] rounded-full bg-brand/10 blur-[120px]" />
        <div className="container-mint relative pt-16 pb-20 md:pt-20 md:pb-24">
          <Reveal>
            <span className="eyebrow">Quem somos</span>
            <h1 className="display-lg mt-8">
              A <span className="text-gradient">MINT</span>
            </h1>
            <p className={cn("mt-10 max-w-2xl text-lg leading-relaxed md:text-xl", lead)}>
              A MINT é um ecossistema de tecnologia, ciência, educação, inovação e comunidade. Não somos uma página
              institucional. Não somos apenas um grupo de estudos. Somos um espaço vivo onde pessoas se encontram para aprender,
              criar e construir o futuro.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Missão */}
      <section className="bg-deep">
        <div className="container-mint grid gap-12 py-24 md:py-28 lg:grid-cols-2 lg:gap-14">
          <Reveal>
            <span className="eyebrow">Missão</span>
            <h2 className="display-md mt-4">Conectar pessoas que querem construir o futuro.</h2>
            <p className={cn("mt-8 text-[15px] leading-[1.75]", lead)}>
              A MINT nasceu da convicção de que tecnologia e ciência são mais poderosas quando compartilhadas. Que um estudante
              do interior pode ter acesso às mesmas oportunidades que um em São Paulo. Que uma boa ideia pode virar um projeto
              real com a pessoa certa ao lado.
            </p>
            <p className={cn("mt-6 text-[15px] leading-[1.75]", lead)}>
              Por isso criamos um ecossistema que conecta aprendizado, projetos, eventos, pesquisa e pessoas. Tudo em um único
              lugar, aberto e gratuito.
            </p>
          </Reveal>
          <div className="grid content-start gap-3 sm:grid-cols-2">
            {VALUES.map((v, i) => (
              <Reveal
                key={v.title}
                delay={i * 70}
                className={cn(panel, "p-6 transition-colors duration-300 hover:border-brand/50")}
              >
                <span aria-hidden className="block text-lg leading-none text-brand">
                  {v.glyph}
                </span>
                <h3 className="mt-6 font-display text-lg font-bold">{v.title}</h3>
                <p className={cn("mt-2 text-sm leading-relaxed", lead)}>{v.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Público */}
      <section className="bg-[linear-gradient(180deg,#0c0220_0%,#14033a_60%,#1e0548_100%)]">
        <div className="container-mint pt-8 pb-24 md:pb-28">
          <Reveal>
            <span className="eyebrow">Público</span>
            <h2 className="display-md mt-4">Para quem é a MINT?</h2>
          </Reveal>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {AUDIENCE.map((a, i) => (
              <Reveal
                key={a.title}
                delay={i * 80}
                className={cn(panel, "bg-[#160436] p-6 transition-colors duration-300 hover:border-brand/50")}
              >
                <span aria-hidden className="text-3xl leading-none">
                  {a.emoji}
                </span>
                <h3 className="mt-6 font-display text-xl font-bold">{a.title}</h3>
                <ul className="mt-5 space-y-2.5">
                  {a.items.map((item) => (
                    <li key={item} className={cn("flex items-center gap-2.5 text-sm", lead)}>
                      <span aria-hidden className="size-1 rounded-full bg-brand" />
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Pronto para começar */}
      <section className="bg-deep">
        <Reveal className="container-mint py-24 text-center md:py-28">
          <h2 className="display-md">Pronto para começar?</h2>
          <p className={cn("mx-auto mt-6 max-w-3xl text-[15px] leading-relaxed", lead)}>
            A MINT está aberta para qualquer pessoa que queira aprender, criar e fazer parte de uma comunidade que acredita no
            poder da tecnologia e da ciência.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button asChild variant="brand" size="lg" className="min-w-60">
              <Link to="/entrar">Entrar na comunidade</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="min-w-60">
              <Link to="/labs">Conhecer o MINT Labs</Link>
            </Button>
          </div>
        </Reveal>
      </section>
    </>
  );
}
