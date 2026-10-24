import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Thumb } from "@/components/site/visuals";
import { EmptyState, ErrorState, Reveal, SkeletonGrid } from "@/components/site/primitives";
import { useApi } from "@/hooks/use-api";
import type { News } from "@/lib/api";
import { NEWS_CATEGORIES } from "@/lib/content";
import { cn } from "@/lib/utils";

const lead = "text-[#bba2ee]";
const CYAN_TAGS = new Set(["Comunidade", "Ciência", "Oportunidades"]);

/* Fotos por posição na página, como nos prints; a composição geométrica fica por baixo caso a imagem falhe. */
const PHOTOS = [
  "1677442136019-21780ecad995",
  "1522202176988-66273c2fd55f",
  "1504384308090-c894fdcc538d",
  "1526374965328-7f61d4dc18c5",
  "1540575467063-178a50c2df87",
  "1460925895917-afdab827c52f",
  "1555066931-4365d14bab8c",
];

function shortDate(iso: string) {
  const d = new Date(iso);
  const month = d.toLocaleDateString("pt-BR", { month: "short" }).replace(".", "");
  return `${String(d.getDate()).padStart(2, "0")} ${month.charAt(0).toUpperCase()}${month.slice(1)} ${d.getFullYear()}`;
}

function Photo({ news, slot, className }: { news: News; slot: number; className?: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={cn("relative overflow-hidden", className)}>
      <Thumb seed={news.slug} category={news.category} dark />
      {!failed && (
        <img
          src={`https://images.unsplash.com/photo-${PHOTOS[slot % PHOTOS.length]}?auto=format&fit=crop&w=1200&q=70`}
          alt=""
          loading="lazy"
          onError={() => setFailed(true)}
          className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
      )}
    </div>
  );
}

function Tag({ category }: { category: string }) {
  return <span className={cn(CYAN_TAGS.has(category) ? "tag-cyan" : "tag-brand", "py-1")}>{category}</span>;
}

function Card({ news, slot, size }: { news: News; slot: number; size: "featured" | "medium" | "small" }) {
  const featured = size === "featured";
  const small = size === "small";

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-[4px] border border-[#2a1552] bg-[#130230] transition-all duration-300 hover:border-brand/60 hover:shadow-[0_0_32px_-12px_var(--brand)]",
        featured && "lg:flex-row",
      )}
    >
      <Photo
        news={news}
        slot={slot}
        className={cn(featured ? "aspect-[16/9] lg:aspect-auto lg:w-1/2" : small ? "aspect-[2/1]" : "aspect-[18/5]")}
      />
      <div className={cn("flex flex-1 flex-col", featured ? "justify-center p-6 lg:p-12" : small ? "p-5" : "p-6")}>
        <div className="flex items-center gap-3">
          <Tag category={news.category} />
          {!small && <span className="font-mono text-xs text-muted-foreground/70">{shortDate(news.publishedAt)}</span>}
        </div>
        <h3
          className={cn(
            "font-display leading-tight font-bold transition-colors group-hover:text-cyan",
            featured ? "mt-5 text-2xl md:text-[32px]" : small ? "mt-4 text-[15px]" : "mt-4 text-lg",
          )}
        >
          <Link to={`/noticias/${news.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">
            {news.title}
          </Link>
        </h3>
        {!small && (
          <p className={cn("mt-3 leading-relaxed", lead, featured ? "text-[15px]" : "line-clamp-2 text-sm")}>{news.excerpt}</p>
        )}
        <div className={cn("flex items-center justify-between gap-4", small ? "mt-auto pt-5" : "mt-6", featured && "lg:mt-8")}>
          {featured ? (
            <span className="font-mono text-xs text-muted-foreground/70">{news.readMinutes} min de leitura</span>
          ) : small ? (
            <span className="font-mono text-xs text-muted-foreground/70">{shortDate(news.publishedAt)}</span>
          ) : null}
          <span className="font-display text-xs font-semibold text-brand">{small ? "Ler" : "Ler mais"} →</span>
        </div>
      </div>
    </article>
  );
}

export default function NewsPage() {
  const [params, setParams] = useSearchParams();
  const category = params.get("categoria");
  const { data, error, loading } = useApi<News[]>("/news");

  const all = data ?? [];
  const lead0 = all.find((n) => n.featured) ?? all[0];
  const top = lead0 ? [lead0, ...all.filter((n) => n.id !== lead0.id).slice(0, 2)] : [];
  const recent = (category ? all.filter((n) => n.category === category) : all.filter((n) => !top.includes(n))).slice(0, 4);

  return (
    <>
      {/* Publicações */}
      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#0e0322_0%,#16043a_70%,#1e0548_100%)]">
        <div className="container-mint relative pt-16 pb-20 md:pt-20">
          <Reveal>
            <span className="eyebrow">Publicações</span>
            <h1 className="display-lg mt-6">Notícias</h1>
            <p className={cn("mt-8 max-w-xl text-lg leading-relaxed", lead)}>
              Tecnologia, ciência, comunidade e oportunidades: tudo que acontece no ecossistema MINT e no mundo ao redor.
            </p>
          </Reveal>
        </div>
      </section>

      <div className="bg-deep">
        <div className="container-mint pt-12 pb-24">
          {loading ? (
            <SkeletonGrid count={3} />
          ) : error ? (
            <ErrorState message={error.message} />
          ) : top.length === 0 ? (
            <EmptyState>Nenhuma notícia publicada por enquanto.</EmptyState>
          ) : (
            <>
              <Reveal>
                <Card news={top[0]} slot={0} size="featured" />
              </Reveal>
              {top.length > 1 && (
                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  {top.slice(1).map((n, i) => (
                    <Reveal key={n.id} delay={i * 80}>
                      <Card news={n} slot={i + 1} size="medium" />
                    </Reveal>
                  ))}
                </div>
              )}

              {/* Notícias recentes */}
              <section className="mt-12 pt-12">
                <span className="eyebrow">Notícias recentes</span>
                <div role="radiogroup" aria-label="Filtrar por categoria" className="mt-5 flex flex-wrap gap-2">
                  {[null, ...NEWS_CATEGORIES].map((opt) => {
                    const active = category === opt;
                    return (
                      <button
                        key={opt ?? "todos"}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => setParams(opt ? { categoria: opt } : {}, { replace: true })}
                        className={cn(
                          "rounded-[2px] border px-2.5 py-1 font-mono text-[11px] tracking-[0.08em] uppercase transition-colors",
                          active
                            ? "border-cyan bg-cyan text-deep"
                            : "border-[#33205a] text-ink/70 hover:border-cyan/60 hover:text-ink",
                        )}
                      >
                        {opt ?? "Todos"}
                      </button>
                    );
                  })}
                </div>

                {recent.length === 0 ? (
                  <div className="mt-8">
                    <EmptyState>Nenhuma notícia em “{category}” por enquanto.</EmptyState>
                  </div>
                ) : (
                  <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {recent.map((n, i) => (
                      <Reveal key={n.id} delay={i * 70}>
                        <Card news={n} slot={i + 3} size="small" />
                      </Reveal>
                    ))}
                  </div>
                )}
              </section>
            </>
          )}
        </div>
      </div>
    </>
  );
}
