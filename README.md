# MINT: site oficial (protótipo de alta fidelidade)

Ecossistema de tecnologia, ciência, educação, inovação e comunidade. **Aprenda. Conecte. Crie.**

O projeto tem duas partes: um **frontend** em React (o site e o painel administrativo) e um **backend** em Node.js (a API REST com
banco PostgreSQL). Paleta, fontes, ícones e bibliotecas de componentes estão documentados em [`ReadmeStyles.md`](./ReadmeStyles.md).

| Camada   | Stack                                                                |
| -------- | -------------------------------------------------------------------- |
| Frontend | React 19, Vite 8, TypeScript, TailwindCSS 4, shadcn/ui (Radix), lucide |
| Backend  | Node.js 22, TypeScript, Express 5, Prisma 6, JWT, Zod, bcrypt         |
| Banco    | PostgreSQL 17                                                        |
| Infra    | Docker Compose (nginx serve o SPA e faz proxy de `/api`)              |

---

## Como rodar

### Com Docker (tudo junto)

```bash
cp .env.example .env      # ajuste senhas, JWT_SECRET, ADMIN_EMAIL e ADMIN_PASSWORD
docker compose up -d --build
```

| Serviço  | Endereço                               |
| -------- | -------------------------------------- |
| Site     | http://localhost:8080                  |
| API      | http://localhost:3333/api/health       |
| Postgres | localhost:5432                         |

Na subida, o backend aplica as migrations (`prisma migrate deploy`) e roda o seed com o conteúdo de demonstração
(notícias, eventos, trilhas e projetos). Desative com `RUN_SEED=false`. O seed também cria o **administrador** definido em
`ADMIN_EMAIL` / `ADMIN_PASSWORD`.

> Windows: o Docker Desktop precisa do WSL 2 (`wsl --install`, como administrador, e reinicie).

### Desenvolvimento local

```bash
# 1. banco
docker compose up -d db

# 2. backend (http://localhost:3333)
cd backend
cp .env.example .env
npm install
npx prisma migrate deploy
npm run seed:dev
npm run dev

# 3. frontend (http://localhost:5173, com proxy de /api para :3333)
cd frontend
cp .env.example .env
npm install
npm run dev
```

---

## Frontend (`frontend/`)

SPA em React 19 com Vite 8. Rotas com React Router 7, estilos com TailwindCSS 4 e componentes de base do shadcn/ui
(construídos sobre Radix UI).

### Scripts

| Comando           | O que faz                                        |
| ----------------- | ------------------------------------------------ |
| `npm run dev`     | Servidor de desenvolvimento em `:5173`           |
| `npm run build`   | Checagem de tipos (`tsc -b`) e build de produção |
| `npm run preview` | Serve o build localmente                         |

### Variáveis de ambiente (`frontend/.env`)

| Variável           | Uso                                                              |
| ------------------ | ---------------------------------------------------------------- |
| `VITE_API_URL`     | Base da API (padrão `/api`)                                      |
| `DEV_API_PROXY`    | Destino do proxy do Vite em desenvolvimento (`http://localhost:3333`) |
| `VITE_GITHUB_URL`  | Link do GitHub no rodapé                                         |
| `VITE_DISCORD_URL` | Link do Discord no rodapé (vazio leva para `/comunidade#discord`) |

### Estrutura

```
frontend/src
├── main.tsx                 # rotas (React Router) e providers
├── index.css                # tokens de cor, fontes e classes utilitárias da MINT
├── components
│   ├── ui/                  # componentes base shadcn/ui: button, input, textarea, label, select, tabs, sheet, badge, card, progress
│   ├── site/                # navbar, footer, layout, logo, seções da home, cards, ícones de marca, visuais (hexágonos, thumbs)
│   └── admin/               # admin-shell: proteção de acesso, cabeçalho e campos de formulário do painel
├── hooks
│   ├── use-api.ts           # busca com cache em memória, invalidação e fallback para dados de demonstração
│   └── use-reveal.ts        # animação de entrada ao rolar a página
├── lib
│   ├── api.ts               # cliente HTTP, tipos da API e armazenamento do token JWT
│   ├── auth.tsx             # contexto de autenticação (login, cadastro, logout, usuário atual)
│   ├── content.ts           # textos fixos, menus, categorias e cores por categoria
│   ├── mock.ts              # conteúdo de demonstração usado quando a API está fora do ar
│   └── utils.ts             # cn(), formatação de datas e helpers
└── pages                    # uma página por rota (veja a tabela abaixo)
```

### Páginas

| Rota                      | Página                         | Acesso |
| ------------------------- | ------------------------------ | ------ |
| `/`                       | Início                         | público |
| `/a-mint`                 | Quem somos, missão e público   | público |
| `/noticias` · `/noticias/:slug` | Publicações e detalhe da notícia | público |
| `/eventos` · `/eventos/:slug`   | Agenda e detalhe do evento | público |
| `/trilhas` · `/trilhas/:slug`   | Trilhas de aprendizado     | público |
| `/iniciativas`            | Ecossistema e iniciativas      | público |
| `/labs`                   | MINT Labs                      | público |
| `/projetos`               | Projetos open source           | público |
| `/comunidade`             | Comunidade                     | público |
| `/contato`                | Formulário de contato          | público |
| `/entrar`                 | Criar conta e login            | público |
| `/perfil`                 | Perfil do membro               | logado |
| `/admin`                  | Dashboard com relatórios       | ADMIN  |
| `/admin/noticias/nova` · `/admin/noticias/:id` | Criar e editar notícia | ADMIN |
| `/admin/eventos/novo` · `/admin/eventos/:id`   | Criar e editar evento  | ADMIN |

### Autenticação e papéis

- O cadastro (`/entrar`) chama `POST /api/auth/register` e sempre cria o usuário com papel **USER**.
- O login guarda o JWT no `localStorage` (`mint.token`) e o envia como `Authorization: Bearer` nas rotas protegidas.
- Depois do login, **ADMIN** vai para `/admin` e **USER** vai para `/perfil`.
- As telas de `/admin` usam o `AdminShell`: sem login redireciona para `/entrar`, e USER redireciona para `/perfil`.
  O backend também recusa (403) qualquer chamada a `/api/admin` sem papel ADMIN.
- Para ADMIN, a navbar mostra o botão **Dashboard**.

### Painel administrativo

- **Dashboard (`/admin`)**: totais de eventos (próximos e realizados), vagas em eventos futuros, notícias (e destaques) e membros;
  gráficos de eventos por categoria, por formato e por mês, notícias por categoria, tabela de novos membros e listas de
  eventos e notícias com botões de editar e excluir (exclusão com confirmação em dois passos).
- **Nova notícia / Editar notícia**: título, resumo, conteúdo, categoria, autor, tempo de leitura, data de publicação e destaque.
- **Novo evento / Editar evento**: título, início e fim, resumo, detalhes, categoria, formato, local, vagas e destaque.
- Erros de validação da API aparecem embaixo de cada campo. Ao salvar, o cache de `/news` e `/events` é limpo para o site
  mostrar o conteúdo novo.

### Dados de demonstração

Quando a API não responde (sem conexão ou erro 5xx do proxy), `useApi` usa o conteúdo de `src/lib/mock.ts` para notícias,
eventos, trilhas e projetos. Com a API no ar, o site sempre mostra os dados reais do banco. O painel `/admin` **não** usa
dados de demonstração: sem API, mostra o erro.

---

## Backend (`backend/`)

API REST em Express 5 com Prisma 6 sobre PostgreSQL. Validação de entrada com Zod, senhas com bcrypt e sessões com JWT.

### Scripts

| Comando                  | O que faz                                    |
| ------------------------ | -------------------------------------------- |
| `npm run dev`            | API em modo watch (`tsx`)                    |
| `npm run build`          | Compila para `dist/`                         |
| `npm start`              | Roda o build                                 |
| `npm run seed:dev`       | Popula o banco com o conteúdo de demonstração e o admin |
| `npm run prisma:migrate` | Cria uma migration nova em desenvolvimento   |
| `npm run prisma:deploy`  | Aplica as migrations                         |

### Variáveis de ambiente (`backend/.env`)

| Variável         | Uso                                                  |
| ---------------- | ---------------------------------------------------- |
| `DATABASE_URL`   | Conexão com o PostgreSQL                             |
| `JWT_SECRET`     | Segredo do JWT (mínimo 16 caracteres)                |
| `JWT_EXPIRES_IN` | Validade do token (padrão `7d`)                      |
| `PORT`           | Porta da API (padrão `3333`)                         |
| `CORS_ORIGIN`    | Origens permitidas, separadas por vírgula            |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | Administrador criado (ou promovido) pelo seed |

### Estrutura

```
backend
├── prisma
│   ├── schema.prisma        # modelos User, News, Event, Track, Project, ContactMessage e enum Role
│   └── migrations/          # init e role_user (MEMBER renomeado para USER)
└── src
    ├── server.ts            # sobe o Express
    ├── app.ts               # middlewares (helmet, cors, json, morgan) e rotas
    ├── env.ts               # leitura e validação das variáveis de ambiente
    ├── seed.ts              # conteúdo de demonstração e usuário admin
    ├── lib/                 # prisma client e JWT
    ├── middleware/          # requireAuth, requireAdmin e tratamento de erros
    └── routes
        ├── auth.ts          # cadastro, login e usuário atual
        ├── content.ts       # notícias, eventos, trilhas, projetos e estatísticas (leitura pública)
        ├── contact.ts       # formulário de contato
        └── admin.ts         # relatórios e CRUD de notícias e eventos (ADMIN)
```

### Modelo de usuário

| Campo          | Tipo                  | Observação                        |
| -------------- | --------------------- | --------------------------------- |
| `id`           | string (cuid)         |                                   |
| `name`         | string                |                                   |
| `email`        | string, único         | salvo em minúsculas               |
| `passwordHash` | string                | bcrypt, nunca sai na API          |
| `role`         | enum `USER` \| `ADMIN` | padrão `USER`                     |
| `profile`      | string opcional       | "Estudante", "Pesquisador(a)"...  |
| `interests`    | string[]              |                                   |
| `createdAt` / `updatedAt` | datetime   |                                   |

Os dois papéis:

- **USER**: membro da comunidade. Acessa o site e o próprio perfil.
- **ADMIN**: tudo do USER, mais o painel `/admin` e as rotas `/api/admin` (criar, editar e excluir notícias e eventos, ver relatórios).

Não existe cadastro público de ADMIN. O primeiro administrador vem do seed (`ADMIN_EMAIL` / `ADMIN_PASSWORD`); se o e-mail já
existir como USER, o seed o promove a ADMIN.

### Rotas da API

Todas as respostas são JSON. Erros seguem `{ "error": "mensagem", "fields": { campo: [mensagens] } }` (`fields` só em erros de validação, status 400).

**Autenticação**

| Método | Rota                 | Auth   | Descrição                                   |
| ------ | -------------------- | ------ | ------------------------------------------- |
| POST   | `/api/auth/register` | público | Cria usuário USER e retorna `{ token, user }` |
| POST   | `/api/auth/login`    | público | Retorna `{ token, user }`                   |
| GET    | `/api/auth/me`       | Bearer | Usuário atual                               |

**Conteúdo público**

| Método | Rota                                              | Descrição                                   |
| ------ | ------------------------------------------------- | ------------------------------------------- |
| GET    | `/api/news[?category=&limit=]`                    | Lista de notícias (sem o conteúdo completo) |
| GET    | `/api/news/:slug`                                 | Notícia com `content` e `related`           |
| GET    | `/api/events[?upcoming=true&category=&limit=]`    | Lista de eventos                            |
| GET    | `/api/events/:slug`                               | Evento                                      |
| GET    | `/api/tracks` · `/api/tracks/:slug`               | Trilhas                                     |
| GET    | `/api/projects[?labs=true&limit=]`                | Projetos                                    |
| GET    | `/api/stats`                                      | Contadores do ecossistema                   |
| POST   | `/api/contact`                                    | Envia mensagem de contato                   |
| GET    | `/api/health`                                     | Status da API                               |

**Administração** (todas exigem `Authorization: Bearer <token>` de um usuário ADMIN; sem token 401, sem papel 403)

| Método | Rota                     | Descrição                                            |
| ------ | ------------------------ | ---------------------------------------------------- |
| GET    | `/api/admin/reports`     | Totais, agrupamentos por categoria/formato/mês, próximos eventos, notícias e membros recentes |
| GET    | `/api/admin/news`        | Todas as notícias, com conteúdo                      |
| POST   | `/api/admin/news`        | Cria notícia (slug gerado a partir do título)        |
| PUT    | `/api/admin/news/:id`    | Atualiza notícia                                     |
| DELETE | `/api/admin/news/:id`    | Exclui notícia                                       |
| GET    | `/api/admin/events`      | Todos os eventos                                     |
| POST   | `/api/admin/events`      | Cria evento (slug gerado a partir do título)         |
| PUT    | `/api/admin/events/:id`  | Atualiza evento                                      |
| DELETE | `/api/admin/events/:id`  | Exclui evento                                        |
| GET    | `/api/contact`           | Mensagens de contato recebidas                       |

Campos aceitos:

- **Notícia**: `title` (5 a 160), `excerpt` (10 a 400), `content` (mínimo 20), `category` (Tecnologia, Ciência, IA, Comunidade,
  MINT, Oportunidades, Eventos), `author`, `readMinutes` (1 a 60), `featured`, `publishedAt` (opcional, padrão agora).
- **Evento**: `title`, `category` (Palestra, Workshop, Hackathon, Evento, Meetup, Competição, Comunidade), `startsAt`, `endsAt`
  (opcional, depois do início), `location`, `mode` (Online, Presencial, Híbrido), `description` (10 a 400), `details`,
  `capacity` (opcional), `featured`.

### Exemplo: criar usuário e virar admin

```bash
# cadastro (sempre USER)
curl -X POST http://localhost:3333/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Maria Silva","email":"maria@exemplo.com","password":"senha-segura-123"}'

# login do admin criado pelo seed
curl -X POST http://localhost:3333/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@mint.dev","password":"<ADMIN_PASSWORD>"}'

# criar evento com o token do admin
curl -X POST http://localhost:3333/api/admin/events \
  -H "Authorization: Bearer <token>" -H "Content-Type: application/json" \
  -d '{"title":"Workshop de Rust","category":"Workshop","startsAt":"2026-12-01T22:00:00Z","location":"Online","mode":"Online","description":"Primeiros passos com Rust.","details":"Traga seu notebook com Rust instalado."}'
```

---

## Identidade visual

Paleta, tipografia, ícones e bibliotecas de componentes: veja [`ReadmeStyles.md`](./ReadmeStyles.md).
