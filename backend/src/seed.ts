import bcrypt from "bcryptjs";
import { prisma } from "./lib/prisma";

const p = (...paragraphs: string[]) => paragraphs.join("\n\n");

const news = [
  {
    slug: "mint-labs-abre-primeira-chamada-de-projetos",
    title: "MINT Labs abre sua primeira chamada de projetos experimentais",
    excerpt:
      "Membros da comunidade podem submeter ideias até 30 de outubro. Os projetos selecionados recebem mentoria, espaço de teste e acompanhamento por um semestre.",
    category: "MINT",
    author: "Equipe MINT Labs",
    readMinutes: 5,
    featured: true,
    publishedAt: "2026-10-02T12:00:00Z",
    content: p(
      "O MINT Labs abriu oficialmente a sua primeira chamada de projetos. A ideia é simples: qualquer membro da comunidade pode submeter uma proposta, de um sensor ambiental feito com Arduino a um modelo de linguagem treinado para revisar redações.",
      "Os projetos selecionados entram no ciclo Lab-01, que dura um semestre e é dividido em quatro fases: Explorar, Construir, Experimentar e Compartilhar. Cada equipe terá um mentor da comunidade e encontros quinzenais de acompanhamento.",
      "\"Não estamos procurando ideias prontas. Estamos procurando boas perguntas\", explica a coordenação do Labs. A submissão é feita por um formulário curto com o problema, a hipótese e o que a equipe espera aprender.",
      "Ao final do ciclo, todos os projetos são apresentados na Mostra MINT Labs, aberta ao público, a escolas e a empresas parceiras.",
    ),
  },
  {
    slug: "modelos-pequenos-de-linguagem-na-sala-de-aula",
    title: "Modelos pequenos de linguagem estão chegando à sala de aula",
    excerpt:
      "Rodar IA localmente em computadores simples deixou de ser ficção. Explicamos o que muda para escolas e estudantes.",
    category: "IA",
    author: "Rafael Nogueira",
    readMinutes: 7,
    featured: false,
    publishedAt: "2026-09-29T12:00:00Z",
    content: p(
      "Nos últimos meses, modelos de linguagem com poucos bilhões de parâmetros passaram a rodar em notebooks comuns, sem conexão com a internet.",
      "Para escolas, isso significa privacidade e custo zero de API. Para estudantes, significa poder abrir a caixa-preta: inspecionar, ajustar e entender como um modelo funciona.",
      "Na trilha de Inteligência Artificial da MINT, uma das etapas é justamente rodar e avaliar um modelo local. O objetivo não é usar IA, mas aprender a pensar sobre ela.",
    ),
  },
  {
    slug: "inscricoes-abertas-feira-estadual-de-ciencias",
    title: "Inscrições abertas para a Feira Estadual de Ciências e Tecnologia",
    excerpt:
      "Estudantes do ensino médio e técnico podem inscrever projetos até 15 de novembro. A MINT oferece mentorias gratuitas para quem quiser participar.",
    category: "Oportunidades",
    author: "Comunidade MINT",
    readMinutes: 3,
    featured: false,
    publishedAt: "2026-09-26T12:00:00Z",
    content: p(
      "A Feira Estadual de Ciências e Tecnologia abriu inscrições para projetos de estudantes do ensino médio e técnico.",
      "Para ajudar quem nunca participou de uma mostra científica, a MINT vai realizar três encontros de mentoria: como formular uma pergunta de pesquisa, como documentar um experimento e como apresentar resultados.",
      "As mentorias são gratuitas e abertas a qualquer membro da comunidade.",
    ),
  },
  {
    slug: "como-foi-o-hackathon-cidades-inteligentes",
    title: "48 horas, 23 equipes e uma cidade inteira para repensar",
    excerpt:
      "O Hackathon Cidades Inteligentes reuniu estudantes, desenvolvedores e pesquisadores. Veja os projetos vencedores e o que aprendemos.",
    category: "Eventos",
    author: "Luiza Martins",
    readMinutes: 6,
    featured: false,
    publishedAt: "2026-09-20T12:00:00Z",
    content: p(
      "Foram 48 horas de trabalho, 23 equipes e mais de 120 participantes. O desafio: propor soluções para mobilidade, energia e qualidade do ar em cidades médias.",
      "A equipe vencedora criou o Rota Limpa, um mapa colaborativo que cruza dados abertos de qualidade do ar com rotas de bicicleta.",
      "Mais do que os prêmios, o hackathon mostrou a força de equipes mistas: estudantes de 15 anos programando ao lado de pesquisadores e profissionais.",
    ),
  },
  {
    slug: "o-que-e-ciencia-aberta",
    title: "Ciência aberta: por que compartilhar dados muda tudo",
    excerpt:
      "Repositórios abertos, pré-prints e código público estão transformando a forma como a pesquisa é feita, inclusive por estudantes.",
    category: "Ciência",
    author: "Dra. Helena Prado",
    readMinutes: 8,
    featured: false,
    publishedAt: "2026-09-15T12:00:00Z",
    content: p(
      "Ciência aberta é um conjunto de práticas que tornam a pesquisa mais transparente, reprodutível e acessível.",
      "Para quem está começando uma iniciação científica, publicar dados e código não é apenas uma boa prática: é uma forma de aprender com a revisão de outras pessoas.",
      "No MINT Labs, todo projeto publica seu caderno de laboratório e seu repositório desde o primeiro dia.",
    ),
  },
  {
    slug: "comunidade-chega-a-500-membros",
    title: "A comunidade MINT chegou a 500 membros",
    excerpt:
      "Estudantes, professores, desenvolvedores e pesquisadores agora fazem parte do ecossistema.",
    category: "Comunidade",
    author: "Equipe MINT",
    readMinutes: 4,
    featured: false,
    publishedAt: "2026-09-10T12:00:00Z",
    content: p(
      "A MINT atingiu a marca de 500 membros. Mais do que um número, isso representa 500 pessoas que decidiram aprender, construir e trocar conhecimento juntas.",
      "A maior parte da comunidade é formada por estudantes do ensino médio e da graduação, mas também temos professores, profissionais de tecnologia e pesquisadores.",
      "O próximo passo é o MINT Discord: um espaço dedicado para colaboração, projetos e conexão entre membros.",
    ),
  },
  {
    slug: "webassembly-fora-do-navegador",
    title: "WebAssembly fora do navegador: o que está acontecendo",
    excerpt:
      "De servidores a dispositivos embarcados, o WebAssembly está se tornando um formato universal de execução.",
    category: "Tecnologia",
    author: "Caio Ferreira",
    readMinutes: 6,
    featured: false,
    publishedAt: "2026-09-05T12:00:00Z",
    content: p(
      "O WebAssembly nasceu para rodar código rápido no navegador. Hoje, ele também roda em servidores, plugins e até microcontroladores.",
      "Para desenvolvedores, isso significa escrever uma vez em Rust, Go ou C e executar em praticamente qualquer lugar.",
      "Na Trilha de Desenvolvimento Web, há uma etapa opcional sobre WebAssembly para quem quiser ir além.",
    ),
  },
  {
    slug: "bolsas-de-iniciacao-cientifica-2027",
    title: "Guia: como conseguir uma bolsa de iniciação científica em 2027",
    excerpt:
      "Reunimos prazos, dicas de projeto e o que orientadores procuram em estudantes que estão começando.",
    category: "Oportunidades",
    author: "Comunidade MINT",
    readMinutes: 9,
    featured: false,
    publishedAt: "2026-08-30T12:00:00Z",
    content: p(
      "A iniciação científica é, para muitos estudantes, o primeiro contato com a pesquisa de verdade.",
      "Neste guia, reunimos os principais editais previstos para 2027, um modelo de e-mail para orientadores e uma lista do que costuma pesar na seleção.",
      "Spoiler: curiosidade e consistência pesam mais do que notas perfeitas.",
    ),
  },
  {
    slug: "telescopio-caseiro-observa-luas-de-jupiter",
    title: "Equipe do MINT Labs observa as luas de Júpiter com telescópio impresso em 3D",
    excerpt:
      "O projeto Órbita custou menos de 400 reais e já está sendo replicado por duas escolas parceiras.",
    category: "Ciência",
    author: "Equipe MINT Labs",
    readMinutes: 5,
    featured: false,
    publishedAt: "2026-08-22T12:00:00Z",
    content: p(
      "Com peças impressas em 3D, uma lente reaproveitada e uma câmera de celular, a equipe do projeto Órbita conseguiu registrar as quatro luas galileanas de Júpiter.",
      "Todo o projeto está documentado no GitHub da MINT, incluindo os arquivos de impressão e o software de rastreamento.",
    ),
  },
];

const events = [
  {
    slug: "workshop-git-github-do-zero",
    title: "Git & GitHub do zero",
    category: "Workshop",
    startsAt: "2026-10-14T22:00:00Z",
    endsAt: "2026-10-15T00:00:00Z",
    location: "Online · Transmissão ao vivo",
    mode: "Online",
    description: "Seu primeiro commit, seu primeiro pull request e seu primeiro projeto colaborativo.",
    details: p(
      "Um workshop prático para quem nunca usou controle de versão.",
      "Vamos criar um repositório, entender branches, abrir um pull request e contribuir com um projeto real da comunidade.",
      "Pré-requisitos: um computador e vontade de errar sem medo.",
    ),
    capacity: 200,
    featured: true,
  },
  {
    slug: "palestra-ia-e-o-futuro-da-pesquisa",
    title: "IA e o futuro da pesquisa científica",
    category: "Palestra",
    startsAt: "2026-10-22T22:30:00Z",
    endsAt: "2026-10-23T00:00:00Z",
    location: "Auditório Central · Campus Centro",
    mode: "Presencial",
    description: "Como modelos de IA estão mudando a forma como fazemos perguntas e encontramos respostas.",
    details: p(
      "Uma conversa sobre como pesquisadores estão usando IA para descobrir proteínas, analisar imagens astronômicas e revisar literatura.",
      "Também vamos discutir os limites, os riscos e o papel de quem está começando agora.",
    ),
    capacity: 180,
    featured: true,
  },
  {
    slug: "hackathon-mint-clima",
    title: "Hackathon MINT Clima",
    category: "Hackathon",
    startsAt: "2026-11-07T12:00:00Z",
    endsAt: "2026-11-08T20:00:00Z",
    location: "Hub de Inovação · Distrito Tecnológico",
    mode: "Presencial",
    description: "36 horas para criar soluções com dados climáticos abertos. Equipes de 3 a 5 pessoas.",
    details: p(
      "Desafios propostos por pesquisadores e organizações parceiras sobre qualidade do ar, enchentes urbanas e eficiência energética.",
      "Haverá mentoria técnica, refeições e premiação para as três melhores soluções. Não precisa ter equipe: formamos grupos no primeiro dia.",
    ),
    capacity: 120,
    featured: true,
  },
  {
    slug: "meetup-python-e-dados",
    title: "Meetup Python & Dados",
    category: "Meetup",
    startsAt: "2026-11-12T22:00:00Z",
    endsAt: "2026-11-13T00:30:00Z",
    location: "Espaço MINT · Sala 2",
    mode: "Híbrido",
    description: "Lightning talks, troca de experiências e café. Traga o seu projeto para mostrar.",
    details: p(
      "Cinco falas de 7 minutos sobre projetos reais com Python e análise de dados.",
      "Depois, conversa aberta e networking. Inscreva-se como palestrante se quiser apresentar.",
    ),
    capacity: 60,
    featured: false,
  },
  {
    slug: "mostra-mint-labs-2026",
    title: "Mostra MINT Labs 2026",
    category: "Evento",
    startsAt: "2026-11-21T13:00:00Z",
    endsAt: "2026-11-21T20:00:00Z",
    location: "Pavilhão de Exposições · Centro",
    mode: "Presencial",
    description: "Os projetos do ciclo Lab-01 apresentados ao público, escolas e parceiros.",
    details: p(
      "Uma tarde inteira de demonstrações, protótipos e conversas com as equipes do MINT Labs.",
      "Aberto ao público. Escolas podem agendar visitas guiadas pelo formulário de contato.",
    ),
    capacity: 500,
    featured: false,
  },
  {
    slug: "olimpiada-mint-de-programacao",
    title: "Olimpíada MINT de Programação",
    category: "Competição",
    startsAt: "2026-11-28T13:00:00Z",
    endsAt: "2026-11-28T18:00:00Z",
    location: "Online · Plataforma MINT",
    mode: "Online",
    description: "Problemas de lógica e algoritmos em três níveis: iniciante, intermediário e avançado.",
    details: p(
      "Competição individual com problemas de lógica, estruturas de dados e algoritmos.",
      "Os melhores colocados de cada nível recebem certificados e convites para o próximo ciclo do MINT Labs.",
    ),
    capacity: null,
    featured: false,
  },
  {
    slug: "workshop-introducao-a-pesquisa",
    title: "Como começar uma pesquisa científica",
    category: "Workshop",
    startsAt: "2026-12-03T22:00:00Z",
    endsAt: "2026-12-04T00:00:00Z",
    location: "Online · Transmissão ao vivo",
    mode: "Online",
    description: "Da curiosidade à pergunta de pesquisa: método, leitura de artigos e caderno de laboratório.",
    details: p(
      "Para estudantes que querem fazer iniciação científica ou participar de mostras e feiras.",
      "Vamos praticar a formulação de perguntas, a busca de referências e a documentação de experimentos.",
    ),
    capacity: 300,
    featured: false,
  },
  {
    slug: "encontro-de-fim-de-ano-da-comunidade",
    title: "Encontro de fim de ano da comunidade",
    category: "Comunidade",
    startsAt: "2026-12-12T18:00:00Z",
    endsAt: "2026-12-12T22:00:00Z",
    location: "Espaço MINT · Terraço",
    mode: "Presencial",
    description: "Retrospectiva do ano, apresentações rápidas, jogos e planejamento de 2027 juntos.",
    details: p(
      "Um encontro para celebrar o que construímos em 2026 e decidir, juntos, as prioridades de 2027.",
      "Traga um projeto, uma ideia ou só a vontade de conhecer pessoas.",
    ),
    capacity: 150,
    featured: false,
  },
];

const tracks = [
  {
    slug: "fundamentos-de-tecnologia",
    title: "Fundamentos de Tecnologia",
    level: "Iniciante",
    durationHours: 12,
    progress: 100,
    description: "Como computadores, redes e a internet funcionam. O ponto de partida para todas as outras trilhas.",
    steps: [
      "O que acontece dentro de um computador",
      "Sistemas operacionais e terminal",
      "Como a internet funciona",
      "Lógica e pensamento computacional",
      "Segurança digital básica",
    ],
  },
  {
    slug: "git-e-github",
    title: "Git & GitHub",
    level: "Iniciante",
    durationHours: 8,
    progress: 60,
    description: "Versione seu código, colabore em equipe e faça sua primeira contribuição open source.",
    steps: [
      "Por que controlar versões",
      "Commits, branches e merges",
      "Repositórios remotos",
      "Pull requests e code review",
      "Sua primeira contribuição open source",
    ],
  },
  {
    slug: "python",
    title: "Python",
    level: "Iniciante",
    durationHours: 24,
    progress: 35,
    description: "A linguagem mais versátil para começar: automação, dados, ciência e muito mais.",
    steps: [
      "Variáveis, tipos e operadores",
      "Condicionais e laços",
      "Funções e módulos",
      "Listas, dicionários e arquivos",
      "Orientação a objetos",
      "Bibliotecas e ambientes virtuais",
      "Projeto final: automatize algo da sua vida",
    ],
  },
  {
    slug: "desenvolvimento-web",
    title: "Desenvolvimento Web",
    level: "Intermediário",
    durationHours: 40,
    progress: 15,
    description: "Do HTML ao deploy: construa e publique aplicações web completas.",
    steps: [
      "HTML semântico e acessibilidade",
      "CSS moderno e layout responsivo",
      "JavaScript e o DOM",
      "React e componentes",
      "APIs e back-end com Node.js",
      "Bancos de dados",
      "Deploy e boas práticas",
      "Projeto final: um site para a sua comunidade",
    ],
  },
  {
    slug: "data-science",
    title: "Data Science",
    level: "Intermediário",
    durationHours: 36,
    progress: 0,
    description: "Coletar, limpar, analisar e comunicar dados para responder perguntas reais.",
    steps: [
      "Perguntas guiadas por dados",
      "Pandas e manipulação de dados",
      "Visualização com propósito",
      "Estatística essencial",
      "Dados abertos brasileiros",
      "Projeto final: uma análise publicada",
    ],
  },
  {
    slug: "inteligencia-artificial",
    title: "Inteligência Artificial",
    level: "Avançado",
    durationHours: 48,
    progress: 0,
    description: "Aprendizado de máquina, redes neurais e modelos de linguagem, com ética e senso crítico.",
    steps: [
      "O que é (e o que não é) IA",
      "Aprendizado supervisionado",
      "Redes neurais do zero",
      "Visão computacional",
      "Modelos de linguagem",
      "Rodando um modelo local",
      "Ética, vieses e responsabilidade",
      "Projeto final no MINT Labs",
    ],
  },
  {
    slug: "ciencia-e-pesquisa",
    title: "Ciência e Pesquisa",
    level: "Todos os níveis",
    durationHours: 20,
    progress: 0,
    description: "Método científico, leitura de artigos e caminhos para iniciação científica e mostras.",
    steps: [
      "Da curiosidade à pergunta de pesquisa",
      "Como ler um artigo científico",
      "Método e desenho experimental",
      "Caderno de laboratório e ciência aberta",
      "Escrita e apresentação de resultados",
      "Mostras, feiras e iniciação científica",
    ],
  },
];

const projects = [
  {
    slug: "orbita",
    name: "orbita",
    description: "Telescópio de baixo custo impresso em 3D com rastreamento automático de astros.",
    language: "C++",
    tags: ["hardware", "astronomia", "arduino"],
    stars: 412,
    status: "Ativo",
    fromLabs: true,
  },
  {
    slug: "rota-limpa",
    name: "rota-limpa",
    description: "Mapa colaborativo que cruza dados de qualidade do ar com rotas de bicicleta.",
    language: "TypeScript",
    tags: ["dados abertos", "mapas", "clima"],
    stars: 286,
    status: "Ativo",
    fromLabs: true,
  },
  {
    slug: "mint-trilhas",
    name: "mint-trilhas",
    description: "O conteúdo aberto das trilhas de aprendizado da MINT, em Markdown, para qualquer pessoa usar.",
    language: "MDX",
    tags: ["educação", "conteúdo", "open source"],
    stars: 198,
    status: "Ativo",
    fromLabs: false,
  },
  {
    slug: "revisa-ai",
    name: "revisa-ai",
    description: "Assistente que dá feedback em redações usando um modelo de linguagem que roda localmente.",
    language: "Python",
    tags: ["ia", "nlp", "educação"],
    stars: 167,
    status: "Experimental",
    fromLabs: true,
  },
  {
    slug: "sensor-escola",
    name: "sensor-escola",
    description: "Kit de sensores de temperatura, CO₂ e ruído para monitorar salas de aula.",
    language: "Rust",
    tags: ["iot", "embarcados", "escolas"],
    stars: 121,
    status: "Experimental",
    fromLabs: true,
  },
  {
    slug: "mint-site",
    name: "mint-site",
    description: "Este site. React, Tailwind e uma API em Node.js. Contribuições são bem-vindas.",
    language: "TypeScript",
    tags: ["web", "react", "comunidade"],
    stars: 74,
    status: "Ativo",
    fromLabs: false,
  },
];

async function main() {
  for (const item of news) {
    const data = { ...item, publishedAt: new Date(item.publishedAt) };
    await prisma.news.upsert({ where: { slug: item.slug }, update: data, create: data });
  }

  for (const item of events) {
    const data = {
      ...item,
      startsAt: new Date(item.startsAt),
      endsAt: item.endsAt ? new Date(item.endsAt) : null,
    };
    await prisma.event.upsert({ where: { slug: item.slug }, update: data, create: data });
  }

  for (const [order, item] of tracks.entries()) {
    const data = { ...item, order };
    await prisma.track.upsert({ where: { slug: item.slug }, update: data, create: data });
  }

  for (const item of projects) {
    const data = { ...item, repoUrl: `https://github.com/mint-org/${item.slug}` };
    await prisma.project.upsert({ where: { slug: item.slug }, update: data, create: data });
  }

  const adminEmail = process.env.ADMIN_EMAIL?.toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (adminEmail && adminPassword) {
    await prisma.user.upsert({
      where: { email: adminEmail },
      update: { role: "ADMIN" },
      create: {
        name: "Admin MINT",
        email: adminEmail,
        role: "ADMIN",
        passwordHash: await bcrypt.hash(adminPassword, 10),
      },
    });
  }

  console.log(
    `Seed concluído: ${news.length} notícias, ${events.length} eventos, ${tracks.length} trilhas, ${projects.length} projetos.`,
  );
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
