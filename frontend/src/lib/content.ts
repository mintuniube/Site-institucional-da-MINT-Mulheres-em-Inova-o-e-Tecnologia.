import {
  Atom,
  BookOpen,
  Brain,
  CalendarDays,
  ChartColumn,
  Code,
  Compass,
  Cpu,
  FlaskConical,
  GitBranch,
  Globe,
  GraduationCap,
  Hammer,
  Handshake,
  Lightbulb,
  MessagesSquare,
  Mic,
  Microscope,
  Network,
  Presentation,
  Rocket,
  Share2,
  Sprout,
  Target,
  Terminal,
  TestTubeDiagonal,
  Trophy,
  Users,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";

export const NAV_LINKS = [
  { to: "/", label: "Início" },
  { to: "/a-mint", label: "A MINT" },
  { to: "/noticias", label: "Notícias" },
  { to: "/eventos", label: "Eventos" },
  { to: "/trilhas", label: "Trilhas" },
  { to: "/curriculo", label: "Currículo" },
  { to: "/iniciativas", label: "Iniciativas" },
  { to: "/labs", label: "MINT Labs" },
  { to: "/comunidade", label: "Comunidade" },
  { to: "/contato", label: "Contato" },
] as const;

type Item = { icon: LucideIcon; title: string; text: string };

export const PILLARS: (Item & { glyph: string })[] = [
  { icon: BookOpen, glyph: "◎", title: "Aprendizado", text: "Trilhas estruturadas para todos os níveis." },
  { icon: Users, glyph: "◈", title: "Comunidade", text: "Pessoas que querem construir junto." },
  { icon: Microscope, glyph: "⬡", title: "Ciência", text: "Pesquisa, dados e método científico." },
  { icon: Cpu, glyph: "◇", title: "Tecnologia", text: "Código aberto, ferramentas e inovação." },
  { icon: Lightbulb, glyph: "◉", title: "Inovação", text: "Ideias que viram projetos reais." },
  { icon: Sprout, glyph: "△", title: "Impacto", text: "Construindo o futuro da tecnologia no Brasil." },
];

export const LAB_PHASES = [
  { code: "01", icon: Compass, glyph: "◎", title: "Explorar", text: "Pesquisa e descoberta de novas fronteiras.", detail: "Toda investigação começa com uma boa pergunta. Mapeamos o problema, lemos referências e definimos hipóteses." },
  { code: "02", icon: Hammer, glyph: "⬡", title: "Construir", text: "Desenvolvimento colaborativo de projetos.", detail: "Código, circuitos, modelos e protótipos. Equipes pequenas, ciclos curtos e mentoria da comunidade." },
  { code: "03", icon: TestTubeDiagonal, glyph: "◈", title: "Experimentar", text: "Prototipação rápida e testes de hipóteses.", detail: "Medimos, quebramos, ajustamos. O erro faz parte do método e fica documentado no caderno do lab." },
  { code: "04", icon: Share2, glyph: "△", title: "Compartilhar", text: "Conhecimento e resultados para a comunidade.", detail: "Código aberto, artigos, apresentações e a Mostra MINT Labs. O que aprendemos volta para a comunidade." },
] as const;

export const EXTRACURRICULARS: (Item & { emoji: string; cta: string; to: string })[] = [
  { icon: Microscope, emoji: "🔬", title: "Iniciação Científica", text: "Transforme curiosidade em investigação sistemática.", cta: "Explorar", to: "/trilhas/ciencia-e-pesquisa" },
  { icon: Zap, emoji: "⚡", title: "Hackathons", text: "Construa soluções para desafios reais em equipe.", cta: "Explorar", to: "/eventos?categoria=Hackathon#agenda" },
  { icon: Presentation, emoji: "🏆", title: "Mostras de Tecnologia", text: "Apresente o que você criou para o mundo.", cta: "Explorar", to: "/eventos?categoria=Evento#agenda" },
  { icon: Trophy, emoji: "🎯", title: "Competições", text: "Teste suas habilidades em contextos reais.", cta: "Explorar", to: "/eventos?categoria=Competição#agenda" },
  { icon: CalendarDays, emoji: "📅", title: "Eventos", text: "Encontros presenciais e virtuais com a comunidade.", cta: "Explorar", to: "/eventos" },
  { icon: Mic, emoji: "🎤", title: "Palestras", text: "Aprenda com especialistas e referências da área.", cta: "Explorar", to: "/eventos?categoria=Palestra#agenda" },
  { icon: Rocket, emoji: "💻", title: "Projetos", text: "Contribua para projetos open source relevantes.", cta: "Explorar", to: "/projetos" },
  { icon: Network, emoji: "🤝", title: "Comunidades", text: "Conecte-se a grupos com interesses parecidos.", cta: "Explorar", to: "/comunidade" },
  { icon: Wrench, emoji: "🧪", title: "Workshops", text: "Aprenda fazendo em sessões práticas e intensas.", cta: "Explorar", to: "/eventos?categoria=Workshop#agenda" },
];

export const INITIATIVES = [
  { slug: "labs", icon: FlaskConical, title: "MINT Labs", text: "Pesquisa, experimentação e desenvolvimento.", to: "/labs", core: true },
  { slug: "comunidade", icon: Users, title: "Comunidade", text: "Espaço de conexão e colaboração.", to: "/comunidade" },
  { slug: "trilhas", icon: GraduationCap, title: "Trilhas", text: "Aprendizado estruturado.", to: "/trilhas" },
  { slug: "eventos", icon: CalendarDays, title: "Eventos", text: "Palestras, workshops, hackathons e encontros.", to: "/eventos" },
  { slug: "projetos", icon: GitBranch, title: "Projetos", text: "Projetos desenvolvidos pela comunidade.", to: "/projetos" },
  { slug: "conteudo", icon: BookOpen, title: "Conteúdo", text: "Artigos, materiais e conhecimento.", to: "/noticias" },
] as const;

export const COMMUNITY_PURPOSES = [
  "conversar",
  "trocar conhecimento",
  "encontrar pessoas",
  "formar equipes",
  "compartilhar projetos",
  "descobrir oportunidades",
  "participar de iniciativas",
];

export const COMMUNITY_ACTIVITIES: Item[] = [
  { icon: MessagesSquare, title: "Discussões", text: "Dúvidas, debates e conversas sobre tecnologia e ciência." },
  { icon: Rocket, title: "Projetos", text: "Mostre o que está construindo e encontre colaboradores." },
  { icon: BookOpen, title: "Estudos", text: "Grupos de estudo por trilha, tema ou vestibular." },
  { icon: Handshake, title: "Networking", text: "Conecte-se com estudantes, profissionais e pesquisadores." },
  { icon: CalendarDays, title: "Eventos", text: "Encontros online e presenciais da comunidade." },
  { icon: Target, title: "Oportunidades", text: "Bolsas, vagas, editais e competições filtradas para você." },
];

export const PARTNER_TOPICS = [
  "Palestras",
  "Workshops",
  "Eventos",
  "Parcerias",
  "Projetos",
  "Iniciativas educacionais",
  "Apoio a comunidades",
  "Desafios tecnológicos",
];

export const AUDIENCES = [
  {
    icon: GraduationCap,
    title: "Sou estudante",
    text: "Trilhas, projetos, eventos, hackathons, iniciação científica e uma comunidade inteira para crescer junto.",
    cta: "Começar por aqui",
    to: "/comunidade",
  },
  {
    icon: Globe,
    title: "Sou empresa ou escola",
    text: "Leve palestras e workshops para seus estudantes, proponha desafios ou apoie iniciativas da comunidade.",
    cta: "Construir com a MINT",
    to: "/contato?tipo=Parceria",
  },
  {
    icon: Lightbulb,
    title: "Só estou curioso",
    text: "Entenda o que é a MINT, o que fazemos, quem participa e como você pode se aproximar.",
    cta: "Conhecer a MINT",
    to: "/a-mint",
  },
] as const;

export const CONTACT_TYPES = [
  "Quero participar",
  "Empresa",
  "Escola",
  "Parceria",
  "Evento",
  "Palestra",
  "MINT Labs",
  "Outro",
] as const;

export const NEWS_CATEGORIES = ["Tecnologia", "Ciência", "IA", "Comunidade", "MINT", "Oportunidades", "Eventos"];
export const EVENT_CATEGORIES = ["Palestra", "Workshop", "Hackathon", "Evento", "Meetup", "Competição", "Comunidade"];

/** Cor de apoio por categoria: usada em thumbnails e marcadores. */
export const CATEGORY_COLOR: Record<string, string> = {
  Tecnologia: "var(--sky)",
  Ciência: "var(--lilac)",
  IA: "var(--brand-strong)",
  Comunidade: "var(--sun)",
  MINT: "var(--brand-strong)",
  Oportunidades: "var(--cyan)",
  Eventos: "var(--lilac)",
  Palestra: "var(--lilac)",
  Workshop: "var(--sky)",
  Hackathon: "var(--brand-strong)",
  Evento: "var(--brand-strong)",
  Meetup: "var(--sun)",
  Competição: "var(--cyan)",
};

export const EVENT_ICON: Record<string, LucideIcon> = {
  Palestra: Mic,
  Workshop: Wrench,
  Hackathon: Zap,
  Evento: Presentation,
  Meetup: MessagesSquare,
  Competição: Trophy,
  Comunidade: Users,
};

export const TRACK_ICON: Record<string, LucideIcon> = {
  "fundamentos-de-tecnologia": Cpu,
  "git-e-github": GitBranch,
  python: Terminal,
  "desenvolvimento-web": Code,
  "data-science": ChartColumn,
  "inteligencia-artificial": Brain,
  "ciencia-e-pesquisa": Atom,
};

export const LANGUAGE_COLOR: Record<string, string> = {
  TypeScript: "#3178c6",
  Python: "#3572A5",
  Rust: "#dea584",
  "C++": "#f34b7d",
  MDX: "#fcb32c",
  React: "#61dafb",
  JavaScript: "#f1e05a",
};

export const HERO_STATS = [
  { value: "500+", label: "membros" },
  { value: "30+", label: "projetos" },
  { value: "12", label: "eventos/ano" },
];

