import type { MintEvent, News, NewsDetail, Project, Track } from "./api";

/*
 * Conteúdo de demonstração usado quando a API não responde,
 * para que as páginas de notícias, eventos, trilhas e projetos sempre tenham algo para mostrar.
 */

const NEWS: News[] = [
  {
    id: "mock-n1",
    slug: "mint-labs-pesquisa-ia-aplicada",
    title: "MINT Labs lança iniciativa de pesquisa em inteligência artificial aplicada",
    excerpt:
      "O MINT Labs anuncia sua primeira iniciativa formal de pesquisa em IA, com foco em modelos de linguagem de código aberto e suas aplicações para a realidade brasileira.",
    category: "IA",
    author: "Equipe MINT",
    readMinutes: 5,
    featured: true,
    publishedAt: "2026-10-15T12:00:00.000Z",
  },
  {
    id: "mock-n2",
    slug: "comunidade-ensino-tecnologia-interior",
    title: "Como a comunidade MINT está transformando o ensino de tecnologia no interior de SP",
    excerpt:
      "Membros da MINT compartilham como o ecossistema mudou suas trajetórias e como estão levando tecnologia para regiões com menos acesso.",
    category: "Comunidade",
    author: "Equipe MINT",
    readMinutes: 4,
    featured: false,
    publishedAt: "2026-10-12T12:00:00.000Z",
  },
  {
    id: "mock-n3",
    slug: "hackathon-mint-12-projetos",
    title: "Hackathon MINT 2026: 12 projetos, 3 vencedores e muitas lições",
    excerpt:
      "Confira o relatório completo do hackathon da MINT, com highlights dos projetos finalistas, feedback dos mentores e próximos passos.",
    category: "Eventos",
    author: "Equipe MINT",
    readMinutes: 6,
    featured: false,
    publishedAt: "2026-10-08T12:00:00.000Z",
  },
  {
    id: "mock-n4",
    slug: "trilha-python-500-membros",
    title: "Trilha de Python da MINT ultrapassa 500 membros em apenas 3 meses",
    excerpt: "A trilha mais procurada da comunidade bateu a marca de 500 pessoas inscritas.",
    category: "MINT",
    author: "Equipe MINT",
    readMinutes: 3,
    featured: false,
    publishedAt: "2026-10-05T12:00:00.000Z",
  },
  {
    id: "mock-n5",
    slug: "estudantes-mint-sbsi",
    title: "Estudantes da MINT apresentam projetos no SBSI 2026 em Brasília",
    excerpt: "Três projetos nascidos no MINT Labs foram selecionados para o simpósio.",
    category: "Ciência",
    author: "Equipe MINT",
    readMinutes: 4,
    featured: false,
    publishedAt: "2026-10-02T12:00:00.000Z",
  },
  {
    id: "mock-n6",
    slug: "edital-bolsas-iniciacao-cientifica",
    title: "Edital de bolsas para iniciação científica em tecnologia está aberto",
    excerpt: "Inscrições vão até o fim do mês para estudantes do ensino médio e graduação.",
    category: "Oportunidades",
    author: "Equipe MINT",
    readMinutes: 3,
    featured: false,
    publishedAt: "2026-09-28T12:00:00.000Z",
  },
  {
    id: "mock-n7",
    slug: "rust-ecossistema-open-source-brasileiro",
    title: "Rust está crescendo no ecossistema open source brasileiro",
    excerpt: "Cada vez mais projetos nacionais adotam Rust pela segurança e desempenho.",
    category: "Tecnologia",
    author: "Equipe MINT",
    readMinutes: 5,
    featured: false,
    publishedAt: "2026-09-25T12:00:00.000Z",
  },
];

const event = (
  n: number,
  slug: string,
  title: string,
  category: string,
  startsAt: string,
  location: string,
  description: string,
): MintEvent => ({
  id: `mock-e${n}`,
  slug,
  title,
  category,
  startsAt,
  endsAt: null,
  location,
  mode: location === "Online" ? "Online" : "Presencial",
  description,
  details: description,
  capacity: null,
  featured: n <= 3,
});

const EVENTS: MintEvent[] = [
  event(1, "introducao-machine-learning-python", "Introdução a Machine Learning com Python", "Workshop", "2026-11-07T22:00:00.000Z", "Online",
    "Um mergulho prático nos fundamentos de ML com Python e scikit-learn. Ideal para quem está começando na área de dados e IA."),
  event(2, "mint-hackathon-ia", "MINT Hackathon de IA 2026", "Hackathon", "2026-11-21T12:00:00.000Z", "São Paulo, SP",
    "48 horas para criar soluções de inteligência artificial para problemas reais. Equipes de 3 a 5 pessoas. Premiação para os 3 melhores projetos."),
  event(3, "mostra-projetos-mint", "Mostra de Projetos MINT 2026", "Evento", "2026-12-05T17:00:00.000Z", "Campinas, SP",
    "Apresentação dos melhores projetos desenvolvidos pela comunidade MINT ao longo do semestre. Aberto ao público."),
  event(4, "ciencia-de-dados-na-pratica", "Ciência de Dados na Prática", "Palestra", "2026-12-10T22:00:00.000Z", "Online",
    "Como profissionais de dados trabalham no dia a dia: pipelines, visualizações, modelos e apresentação de resultados."),
  event(5, "mint-meetup-campinas", "MINT Meetup Campinas", "Meetup", "2026-12-12T21:00:00.000Z", "Campinas, SP",
    "Encontro presencial da comunidade MINT em Campinas. Apresentações relâmpago, networking e muito papo de tecnologia."),
  event(6, "olimpiada-programacao-preparatorio", "Preparatório para a Olimpíada Brasileira de Programação", "Competição", "2027-01-16T13:00:00.000Z", "Online",
    "Série de workshops de preparação para a OBI com foco em algoritmos, estruturas de dados e resolução de problemas."),
  event(7, "iniciacao-cientifica-problema-publicacao", "Iniciação Científica: Do Problema à Publicação", "Palestra", "2027-01-23T22:00:00.000Z", "Online",
    "Como funciona a pesquisa científica na prática: desde a definição de hipóteses até a submissão de um artigo."),
  event(8, "git-avancado-github-actions", "Workshop: Git Avançado e GitHub Actions", "Workshop", "2027-02-06T22:00:00.000Z", "Online",
    "Git flow, rebase, cherry-pick, e automação de CI/CD com GitHub Actions. Para quem já conhece o básico do Git."),
];

const track = (
  n: number,
  slug: string,
  emoji: string,
  title: string,
  level: string,
  description: string,
  tags: string[],
  steps: number,
  weeks: number,
  members: number,
  popularity: number,
): Track => ({
  id: `mock-t${n}`,
  slug,
  title,
  level,
  durationHours: weeks * 5,
  description,
  progress: 0,
  steps: Array.from({ length: steps }, (_, i) => `Etapa ${i + 1}`),
  emoji,
  tags,
  weeks,
  members,
  popularity,
});

const TRACKS: Track[] = [
  track(1, "python-para-iniciantes", "🐍", "Python para Iniciantes", "Iniciante",
    "Do zero ao Python. Variáveis, funções, listas, dicionários, arquivos e projetos práticos. A trilha mais recomendada para quem está começando.",
    ["Python", "Fundamentos", "Projetos"], 12, 6, 521, 68),
  track(2, "data-science-com-python", "📊", "Data Science com Python", "Intermediário",
    "Pandas, NumPy, visualizações, limpeza de dados, análise exploratória e storytelling com dados. Para quem já sabe Python básico.",
    ["Python", "Pandas", "Visualização", "Dados"], 18, 10, 312, 45),
  track(3, "inteligencia-artificial", "🤖", "Inteligência Artificial", "Avançado",
    "Machine Learning, Deep Learning, redes neurais, NLP e visão computacional. Projetos reais e pesquisa aplicada.",
    ["ML", "Deep Learning", "PyTorch", "NLP"], 24, 16, 189, 30),
  track(4, "desenvolvimento-web", "🌐", "Desenvolvimento Web", "Iniciante",
    "HTML, CSS, JavaScript e React. Construa e publique seu primeiro site e evolua até aplicações completas.",
    ["HTML", "CSS", "JavaScript", "React"], 14, 8, 402, 58),
  track(5, "git-e-github", "🔀", "Git e GitHub", "Iniciante",
    "Versionamento, branches, pull requests e colaboração em projetos open source. Essencial para qualquer trilha.",
    ["Git", "GitHub", "Open Source"], 8, 3, 356, 52),
  track(6, "ciencia-e-pesquisa", "🔬", "Ciência e Pesquisa", "Intermediário",
    "Método científico, revisão de literatura, coleta de dados e escrita de artigos. Prepare-se para a iniciação científica.",
    ["Método científico", "Artigos", "Dados"], 10, 8, 143, 24),
  track(7, "seguranca-da-informacao", "🔐", "Segurança da Informação", "Avançado",
    "Redes, criptografia, análise de vulnerabilidades e desafios CTF. Aprenda a proteger sistemas de forma ética.",
    ["Redes", "Criptografia", "CTF"], 16, 12, 97, 18),
];

const project = (
  n: number,
  name: string,
  description: string,
  language: string,
  tags: string[],
  stars: number,
  status: string,
  fromLabs: boolean,
  members?: number,
): Project => ({
  id: `mock-p${n}`,
  slug: name.toLowerCase(),
  name,
  description,
  language,
  tags,
  stars,
  repoUrl: `https://github.com/mint-org/${name.toLowerCase()}`,
  status,
  fromLabs,
  members,
});

const PROJECTS: Project[] = [
  project(1, "mint-cli", "Ferramenta de linha de comando para membros da comunidade MINT.", "Python", ["CLI", "Tools", "Community"], 124, "Ativo", false),
  project(2, "learn-path-generator", "Gerador de trilhas de aprendizado personalizadas com IA.", "TypeScript", ["AI", "Education", "TypeScript"], 89, "Ativo", false),
  project(3, "mint-dashboard", "Dashboard da comunidade com métricas, projetos e membros.", "React", ["React", "Dashboard", "Open-source"], 67, "Ativo", false),
  project(4, "science-toolkit", "Ferramentas para iniciação científica e análise de dados.", "Python", ["Science", "Data", "Research"], 43, "Ativo", false),
  project(5, "NeuralBridge", "Interface de linguagem natural para bancos de dados relacionais usando LLMs open source.", "Python",
    ["IA", "NLP", "Python"], 58, "Em desenvolvimento", true, 4),
  project(6, "EcoSense", "Sistema de sensoriamento IoT para monitoramento ambiental em tempo real com dashboard.", "C++",
    ["IoT", "Hardware", "React"], 31, "Prototipando", true, 3),
  project(7, "MedAnnot", "Ferramenta colaborativa de anotação de dados médicos para treino de modelos de visão computacional.", "Python",
    ["CV", "Saúde", "Python"], 27, "Pesquisa", true, 5),
  project(8, "CriptoBR", "Criptografia pós-quântica implementada em Rust para aplicações brasileiras de segurança.", "Rust",
    ["Segurança", "Rust", "Criptografia"], 40, "Em desenvolvimento", true, 2),
  project(9, "EduPath AI", "Sistema de recomendação de trilhas de aprendizado personalizadas com base em perfil e objetivos.", "TypeScript",
    ["IA", "Educação", "TypeScript"], 35, "Alpha", true, 6),
  project(10, "DataAtlas", "Plataforma de visualização e análise de dados científicos abertos do governo brasileiro.", "Python",
    ["Data Science", "D3.js", "Python"], 22, "Beta", true, 4),
];

/** Responde a um caminho da API com dados de demonstração, ou `undefined` se não houver mock para ele. */
export function mockFor(path: string): unknown {
  const [route, query = ""] = path.split("?");
  const params = new URLSearchParams(query);
  const limit = Number(params.get("limit")) || undefined;
  const category = params.get("category");

  if (route === "/news") {
    return NEWS.filter((n) => !category || n.category === category).slice(0, limit);
  }
  if (route === "/events") {
    return EVENTS.filter((e) => !category || e.category === category).slice(0, limit);
  }

  if (route === "/projects") {
    const labs = params.get("labs") === "true";
    return PROJECTS.filter((p) => !labs || p.fromLabs).slice(0, limit);
  }
  if (route === "/tracks") return TRACKS.slice(0, limit);
  const tr = route.match(/^\/tracks\/(.+)$/);
  if (tr) return TRACKS.find((t) => t.slug === tr[1]);

  const news = route.match(/^\/news\/(.+)$/);
  if (news) {
    const item = NEWS.find((n) => n.slug === news[1]);
    if (!item) return undefined;
    const detail: NewsDetail = {
      ...item,
      content: `${item.excerpt}\n\nEste é um conteúdo de demonstração da MINT.`,
      related: NEWS.filter((n) => n.id !== item.id).slice(0, 3),
    };
    return detail;
  }

  const ev = route.match(/^\/events\/(.+)$/);
  if (ev) return EVENTS.find((e) => e.slug === ev[1]);

  return undefined;
}
