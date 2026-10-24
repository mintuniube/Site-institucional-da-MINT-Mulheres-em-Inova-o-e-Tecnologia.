# MINT: guia de estilos

Tudo o que o frontend usa para manter a identidade da MINT: paleta, tipografia, ícones, bibliotecas de componentes e
os padrões visuais repetidos nas telas. Os tokens ficam em `frontend/src/index.css`; os componentes base em
`frontend/src/components/ui`.

---

## 1. Paleta de cores

### 1.1 Tokens principais (`:root` em `index.css`)

Disponíveis como classes Tailwind (`bg-deep`, `text-brand`, `border-cyan`...).

| Token          | Hex       | Uso                                                              |
| -------------- | --------- | ---------------------------------------------------------------- |
| `deep`         | `#08020F` | Fundo mais escuro: seções escuras e corpo das páginas internas   |
| `base`         | `#0E0421` | Fundo padrão do `body` e da navbar                               |
| `surface`      | `#150829` | Superfície de cards genéricos                                    |
| `surface-2`    | `#1D0C38` | Superfície elevada, popovers                                     |
| `ink` / `paper`| `#F3ECFF` | Texto principal (claro sobre fundo escuro)                       |
| `ink-2`        | `#12061F` | Superfície escura de apoio                                       |
| `ink-3`        | `#1D0C38` | Superfície escura de apoio                                       |
| `brand`        | `#E60AE6` | Magenta assinatura: CTAs, destaques, números, barras de gráfico  |
| `brand-strong` | `#F25CF2` | Magenta claro: texto de tags magenta, hover                      |
| `brand-soft`   | `#34103F` | Fundo suave magenta                                              |
| `violet`       | `#7B2FF7` | Fim do degradê magenta → violeta e brilhos de fundo              |
| `cyan`         | `#4CC9DE` | Acento técnico: rótulos (eyebrows), MINT Labs, botões contornados, links secundários |
| `node`         | `#3A4A7A` | Azul acinzentado dos nós e hexágonos de fundo                    |
| `lilac`        | `#9B6BFF` | Cor de apoio por categoria (Ciência, Palestra)                   |
| `sun`          | `#7F93E0` | Cor de apoio por categoria (Comunidade, Meetup)                  |
| `sky` / `signal` | `#4CC9DE` | Apelidos do ciano                                              |

### 1.2 Tokens semânticos (shadcn/ui)

| Token                | Valor                    |
| -------------------- | ------------------------ |
| `background`         | `base` (`#0E0421`)       |
| `foreground`         | `ink` (`#F3ECFF`)        |
| `card` / `popover`   | `surface` / `surface-2`  |
| `primary` / `accent` | `brand` (`#E60AE6`), texto `#FFFFFF` |
| `muted`              | `surface-2`              |
| `muted-foreground`   | `#A99BC6`                |
| `border`             | `#2A1A47`                |
| `input`              | `#34225A`                |
| `ring`               | `brand`                  |
| `destructive`        | `#FF5C7A`                |

### 1.3 Cores dos layouts (valores usados direto nas telas)

| Hex         | Uso                                                                 |
| ----------- | ------------------------------------------------------------------- |
| `#130230`   | Fundo dos cards (`panel`) em todas as seções novas                  |
| `#160436` / `#170438` | Fundo de cards sobre seções em degradê (Público, Depoimentos, Parcerias) |
| `#2A1552`   | Borda dos cards e trilho das barras de progresso                    |
| `#33205A`   | Borda das tags neutras e dos filtros inativos                       |
| `#7D6AA6`   | Texto das tags neutras (linguagens, temas)                          |
| `#BBA2EE`   | Texto de apoio lilás (parágrafos, descrições de cards)              |
| `#8F7BBF`   | Descrição nas linhas de "Todos os eventos"                          |
| `#CFC3EA` / `#B9A6E6` | Textos do hero e links do rodapé                          |

### 1.4 Degradês

| Nome                 | Valor                                                                                   | Onde |
| -------------------- | --------------------------------------------------------------------------------------- | ---- |
| Texto magenta → violeta (`.text-gradient`) | `linear-gradient(90deg, #E60AE6 0%, #C41EF0 45%, #7B2FF7 100%)` | "Conecte.", "Labs", "MINT" |
| Cabeçalho de página  | `linear-gradient(180deg, #0E0322 0%, #16043A 70%, #1E0548 100%)`                         | Notícias, Eventos, Trilhas, Admin |
| Hero diagonal        | `linear-gradient(135deg, #12022C 0%, #1A0540 55%, #120234 100%)`                         | A MINT, Iniciativas, Comunidade |
| Fim de seção         | `linear-gradient(180deg, #0C0220 0%, #16043A 60%, #1E0548 100%)`                         | Público, Depoimentos, Ecossistema integrado |
| Hero da home (`.bg-hero`) | radiais violeta e magenta sobre `linear-gradient(160deg, #0A0218, #1A0538, #0C0320)` | Início |
| Rodapé               | `linear-gradient(180deg, #07020F 0%, #120428 60%, #1E0640 100%)`                         | Footer |
| Brilhos              | círculos `bg-violet/15`, `bg-brand/10` ou `bg-node/30` com `blur-[120px]` a `blur-[140px]` | Fundos de hero |
| Grade (`.bg-grid-dark`) | linhas de 1px em magenta a 8%, a cada 48px                                           | Seções "Em breve" |

### 1.5 Regras de cor

- **Magenta (`brand`)** é a cor de ação: botão principal, números de destaque, "Saiba mais →", barras de gráfico.
- **Ciano (`cyan`)** é a cor técnica: rótulos de seção, botão contornado, títulos em hover, links de cabeçalho.
- Tags e datas alternam magenta e ciano. Nos eventos: Hackathon, Competição e Palestra em magenta, as demais em ciano.
  Nas trilhas: Iniciante ciano, Intermediário magenta, Avançado branco.
- Hover padrão de card: borda `brand/60`, título vira `cyan` e brilho `shadow-[0_0_32px_-12px_var(--brand)]`.
- Texto nunca usa a cor da série de um gráfico: valores e rótulos ficam em `ink`.

---

## 2. Tipografia

Carregadas do Google Fonts em `frontend/index.html`.

| Fonte          | Classe        | Pesos         | Uso                                               |
| -------------- | ------------- | ------------- | ------------------------------------------------- |
| **Rajdhani**   | `font-display`| 500, 600, 700 | Títulos (`h1` a `h4`), botões, nomes em cards     |
| **Barlow**     | `font-sans`   | 400, 500, 600 | Texto corrido, parágrafos (fonte do `body`)       |
| **Space Mono** | `font-mono`   | 400, 700      | Rótulos técnicos, tags, datas, contadores, filtros |

### Escala

| Classe         | Tamanho                          | Uso                          |
| -------------- | -------------------------------- | ---------------------------- |
| `.display-xl`  | `clamp(3.25rem, 9vw, 7.5rem)`, bold, altura 0.95 | Hero da home      |
| `.display-lg`  | `clamp(2.5rem, 5.5vw, 4.75rem)`, bold, altura 1  | Título de página   |
| `.display-md`  | `clamp(2rem, 3.6vw, 3.25rem)`, bold, altura 1.05 | Título de seção    |
| `.eyebrow`     | Space Mono 11px, maiúsculas, espaçamento 0.22em, ciano | Rótulo acima de títulos |
| Cards          | Rajdhani `text-lg` a `text-xl` bold              | Título de card     |
| Apoio          | Barlow `text-sm` / `text-[15px]` em `#BBA2EE`    | Descrições         |

---

## 3. Bibliotecas e frameworks de componentes

| Biblioteca                 | Versão  | Para que serve                                           |
| -------------------------- | ------- | -------------------------------------------------------- |
| React                      | 19      | Interface                                                |
| React Router DOM           | 7       | Rotas do SPA                                             |
| Vite                       | 8       | Build e servidor de desenvolvimento                      |
| TailwindCSS                | 4       | Estilos utilitários e tokens (`@theme inline`)           |
| `@tailwindcss/vite`        | 4       | Integração do Tailwind com o Vite                        |
| tw-animate-css             | 1       | Animações de entrada/saída dos componentes Radix         |
| **shadcn/ui** (estilo `new-york`) | atual | Base dos componentes em `components/ui`               |
| Radix UI                   | atual   | Primitivas acessíveis: `react-dialog` (Sheet), `react-label`, `react-progress`, `react-select`, `react-slot`, `react-tabs` |
| class-variance-authority   | 0.7     | Variantes do `Button` e do `Badge`                       |
| clsx + tailwind-merge      | atual   | Função `cn()` para juntar classes                        |
| lucide-react               | 1       | Ícones de interface                                      |

### Componentes base (`components/ui`)

`Button`, `Badge`, `Card`, `Input`, `Textarea`, `Label`, `Select`, `Tabs`, `Sheet` (menu mobile), `Progress`.

**Button** (`components/ui/button.tsx`):

| Variante        | Visual                                              |
| --------------- | --------------------------------------------------- |
| `default` / `brand` | Fundo magenta, texto branco, brilho magenta no hover |
| `outline` / `outline-light` | Borda ciano 70%, texto ciano, fundo ciano 10% no hover |
| `secondary`     | Fundo claro, texto escuro                           |
| `ghost`         | Sem fundo, leve realce no hover                     |
| `link`          | Texto sublinhado no hover                           |

Tamanhos: `sm` (h-9), `default` (h-11), `lg` (h-13), `icon` (40px). Cantos de 3px, fonte Rajdhani bold.

**Input / Textarea**: altura 48px, borda `brand/25`, foco com borda magenta e anel `brand/30`.

### Componentes do site (`components/site`)

| Componente      | Função                                                      |
| --------------- | ----------------------------------------------------------- |
| `Navbar`        | Menu fixo, botão "Entrar na comunidade" ou chip do usuário; botão Dashboard para ADMIN |
| `Footer`        | Logo, redes sociais, colunas de links e contato             |
| `Logo`          | Wordmark "MINT" + selo "ECOSYSTEM"                          |
| `sections.tsx`  | Seções da home (O que é a MINT, Labs, Além da sala de aula, Agenda, Open Source, Parcerias) e `AgendaCard` |
| `primitives.tsx`| `Reveal` (animação ao rolar), `SkeletonGrid`, `ErrorState`, `EmptyState`, `SectionHeader`, `PageHeader` |
| `visuals.tsx`   | `HeroNetwork`, `HexField` (hexágonos do Labs), `Thumb` (arte geométrica de fallback) |
| `brand-icons.tsx` | SVGs de GitHub, Discord, Instagram, LinkedIn e YouTube    |
| `admin/admin-shell.tsx` | Proteção de acesso, cabeçalho, sub-navegação e `Field` do painel |

### Classes utilitárias próprias (`index.css`)

| Classe            | O que faz                                          |
| ----------------- | -------------------------------------------------- |
| `.container-mint` | Largura máxima 1280px com margens laterais         |
| `.eyebrow`        | Rótulo mono ciano em maiúsculas                    |
| `.display-*`      | Escala de títulos                                  |
| `.text-gradient`  | Texto em degradê magenta → violeta                 |
| `.tag`, `.tag-cyan`, `.tag-brand` | Tags mono maiúsculas com borda e fundo a 10% |
| `.bg-hero`, `.bg-grid`, `.bg-grid-dark`, `.bg-dots` | Fundos             |
| `.reveal`         | Entrada suave ao aparecer na tela                  |
| `.link-arrow`     | Link com seta que anda no hover                    |

---

## 4. Ícones

| Fonte                     | Onde                                                                 |
| ------------------------- | -------------------------------------------------------------------- |
| **lucide-react**          | Ícones de interface: menu, setas, lápis/lixeira do admin, relógio, mapa, calendário, gráfico |
| **Ícones de marca (SVG próprios)** | Redes sociais no rodapé e Discord (`brand-icons.tsx`)       |
| **Glifos Unicode** em magenta/ciano | ◎ ◈ ⬡ ◇ ◉ △ nos pilares, fases do Labs, valores e metodologia |
| **Emojis**                | Cards de oportunidades, públicos, iniciativas, trilhas e atividades (🔬 ⚡ 🏆 🎯 📅 🎤 💻 🤝 🧪 🎓 🏢 🏫 📚 ⚙️ ✍️ 🐍 📊 🤖 🌐 🔀 🔐 💬 🚀 📖 💼 🔮 📍) |
| **Setas em texto**        | "→" nos links de ação ("Saiba mais →", "Explorar →")                |
| Indicador pulsante        | `animate-pulse-dot` (bolinha magenta ou ciano) em "Em breve" e "projetos ativos" |

---

## 5. Padrões de layout

- **Cantos retos**: raio de 2px a 10px (`--radius-sm` a `--radius-3xl`); cards usam 4px.
- **Card padrão (`panel`)**: `rounded-[4px] border border-[#2A1552] bg-[#130230]`, padding 24px a 32px.
- **Seções**: `py-24 md:py-28`, sempre dentro de `.container-mint`.
- **Cabeçalho de seção**: eyebrow ciano, título `display-md` (às vezes quebrado em duas linhas) e link ciano "… →" alinhado à direita.
- **Filtros**: botões mono 11px em maiúsculas, borda `#33205A`; ativo em magenta (eventos, trilhas) ou ciano (notícias).
- **Grades**: 3 colunas para cards, 4 para fases e números, 2 para projetos e parcerias; empilham no celular.
- **Gráficos do dashboard**: barras horizontais de uma série só, em magenta sobre trilho `#2A1552`, com rótulo e valor em
  texto ao lado e tooltip no hover.
- **Movimento**: `Reveal` com 0.7s e atraso escalonado; respeita `prefers-reduced-motion`.
- **Foco**: contorno ciano de 2px (`:focus-visible`).
