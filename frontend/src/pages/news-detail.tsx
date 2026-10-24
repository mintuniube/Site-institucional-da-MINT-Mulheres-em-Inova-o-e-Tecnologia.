import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { NewsCard } from "@/components/site/cards";
import { Thumb } from "@/components/site/visuals";
import { ErrorState, Reveal } from "@/components/site/primitives";
import { useApi } from "@/hooks/use-api";
import type { NewsDetail } from "@/lib/api";
import { formatDate } from "@/lib/utils";

export default function NewsDetailPage() {
  const { slug } = useParams();
  const { data, error, loading } = useApi<NewsDetail>(`/news/${slug}`);

  return (
    <article className="container-mint py-12 md:py-16">
      <Link to="/noticias" className="link-arrow text-sm text-muted-foreground hover:text-ink">
        <ArrowLeft className="size-4" /> Todas as notícias
      </Link>

      {loading ? (
        <div className="mt-10 h-96 animate-pulse rounded-2xl bg-surface/60" />
      ) : error || !data ? (
        <div className="mt-10">
          <ErrorState message={error?.message} />
        </div>
      ) : (
        <>
          <header className="mx-auto mt-10 max-w-3xl">
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="brand">{data.category}</Badge>
              <span className="font-mono text-xs text-muted-foreground">
                {formatDate(data.publishedAt)} · {data.readMinutes} min de leitura
              </span>
            </div>
            <h1 className="display-md mt-6">{data.title}</h1>
            <p className="mt-6 text-xl leading-relaxed text-muted-foreground">{data.excerpt}</p>
            <p className="mt-6 text-sm">
              Por <span className="font-semibold">{data.author}</span>
            </p>
          </header>

          <div className="mx-auto mt-12 aspect-[21/9] max-w-5xl overflow-hidden rounded-2xl border border-ink/10">
            <Thumb seed={data.slug} category={data.category} />
          </div>

          <div className="mx-auto mt-12 max-w-2xl space-y-6 text-lg leading-[1.75] text-ink/85">
            {data.content.split("\n\n").map((para, i) => (
              <p key={i} className={i === 0 ? "first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-6xl first-letter:leading-[0.9] first-letter:font-semibold first-letter:text-brand-strong" : undefined}>
                {para}
              </p>
            ))}
          </div>

          {data.related.length > 0 && (
            <section className="mt-24 border-t border-ink/10 pt-14">
              <h2 className="display-md">Continue lendo</h2>
              <div className="mt-10 grid gap-5 md:grid-cols-3">
                {data.related.map((n, i) => (
                  <Reveal key={n.id} delay={i * 70}>
                    <NewsCard news={n} />
                  </Reveal>
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </article>
  );
}
