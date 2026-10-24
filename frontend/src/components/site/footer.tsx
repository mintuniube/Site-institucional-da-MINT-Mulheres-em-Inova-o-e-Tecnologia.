import { Link } from "react-router-dom";
import { Logo } from "./logo";
import { SOCIALS } from "./brand-icons";

const COLUMNS = [
  {
    title: "Explorar",
    links: [
      { to: "/a-mint", label: "A MINT" },
      { to: "/noticias", label: "Notícias" },
      { to: "/eventos", label: "Eventos" },
      { to: "/trilhas", label: "Trilhas" },
    ],
  },
  {
    title: "Comunidade",
    links: [
      { to: "/iniciativas", label: "Iniciativas" },
      { to: "/labs", label: "MINT Labs" },
      { to: "/comunidade", label: "Comunidade" },
      { to: "/contato", label: "Contato" },
    ],
  },
  {
    title: "Iniciativas",
    links: [
      { to: "/labs", label: "MINT Labs" },
      { to: "/trilhas", label: "Trilhas" },
      { to: "/projetos", label: "Projetos" },
      { to: "/eventos?categoria=Hackathon#agenda", label: "Hackathons" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-brand/15 bg-[linear-gradient(180deg,#07020f_0%,#120428_60%,#1e0640_100%)] text-ink">
      <div className="container-mint pt-14 pb-10">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr_1fr] lg:gap-8">
          <div>
            <Logo showTag={false} />
            <p className="mt-4 text-sm font-medium text-[#cfc3ea]">Tecnologia, ciência, comunidade e inovação.</p>
            <ul className="mt-6 flex gap-3">
              {SOCIALS.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={label}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="grid size-8 place-items-center text-[#b9a6e6] transition-colors hover:text-brand-strong"
                  >
                    <Icon className="size-[18px]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <p className="eyebrow">{col.title}</p>
              <ul className="mt-5 space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="text-sm font-medium text-[#b9a6e6] transition-colors hover:text-ink">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <p className="eyebrow">Contato</p>
            <ul className="mt-5 space-y-3 text-sm font-medium">
              <li>
                <a href="mailto:contato@mint.dev" className="text-[#b9a6e6] transition-colors hover:text-ink">
                  contato@mint.dev
                </a>
              </li>
              <li>
                <Link to="/contato" className="group inline-flex items-center gap-1 text-cyan transition-colors hover:text-ink">
                  Enviar mensagem <span className="transition-transform group-hover:translate-x-1">→</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-ink/10 pt-6 font-mono text-[11px] text-muted-foreground/80 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 MINT. Todos os direitos reservados.</p>
          <p className="flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-brand" />
            Protótipo conceitual · MINT v1.0
          </p>
        </div>
      </div>
    </footer>
  );
}
