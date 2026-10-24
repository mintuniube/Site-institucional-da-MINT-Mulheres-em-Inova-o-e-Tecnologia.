import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProjectCard } from "@/components/site/cards";
import { GithubIcon } from "@/components/site/brand-icons";
import { FilterChips } from "@/components/site/filter-chips";
import { ErrorState, PageHeader, Reveal, SkeletonGrid } from "@/components/site/primitives";
import { CommunityCTA } from "@/components/site/sections";
import { useApi } from "@/hooks/use-api";
import type { Project } from "@/lib/api";

const GITHUB_URL = import.meta.env.VITE_GITHUB_URL || "https://github.com/";

export default function ProjectsPage() {
  const { data, error, loading } = useApi<Project[]>("/projects");
  const [lang, setLang] = useState<string | null>(null);

  const languages = useMemo(() => [...new Set(data?.map((p) => p.language))], [data]);
  const projects = lang ? data?.filter((p) => p.language === lang) : data;
  const stars = data?.reduce((s, p) => s + p.stars, 0) ?? 0;

  return (
    <>
      <PageHeader
        eyebrow="GitHub · Open source"
        title="O que estamos construindo?"
        description="Todo projeto da MINT é aberto. Leia o código, aprenda com ele, abra uma issue ou envie sua primeira contribuição."
        aside={
          <div className="rounded-2xl bg-deep p-6 font-mono text-sm text-paper">
            <p className="text-paper/50">github.com/</p>
            <p className="text-xl text-brand">mint-org</p>
            <div className="mt-6 grid grid-cols-2 gap-4 border-t border-paper/10 pt-5">
              <div>
                <p className="font-display text-3xl font-semibold">{data?.length ?? 0}</p>
                <p className="text-xs text-paper/50">repositórios</p>
              </div>
              <div>
                <p className="font-display text-3xl font-semibold">{stars}</p>
                <p className="text-xs text-paper/50">stars</p>
              </div>
            </div>
          </div>
        }
      >
        <Button asChild>
          <a href={GITHUB_URL} target="_blank" rel="noreferrer">
            <GithubIcon className="size-4" /> Explorar GitHub <ArrowUpRight />
          </a>
        </Button>
      </PageHeader>

      <section className="container-mint py-12 md:py-16">
        <FilterChips label="Filtrar por linguagem" options={languages} value={lang} onChange={setLang} />
        <div className="mt-10">
          {loading ? (
            <SkeletonGrid count={6} />
          ) : error ? (
            <ErrorState message={error.message} />
          ) : (
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {projects?.map((p, i) => (
                <Reveal key={p.id} delay={(i % 3) * 70}>
                  <ProjectCard project={p} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="container-mint pb-24">
        <div className="grid gap-8 rounded-2xl border border-ink/10 bg-surface p-8 md:grid-cols-[1fr_auto] md:items-center md:p-10">
          <div>
            <h2 className="font-display text-2xl font-semibold">Nunca contribuiu com open source?</h2>
            <p className="mt-2 text-muted-foreground">
              Procure issues com a etiqueta <code className="rounded bg-brand-soft px-1.5 py-0.5 font-mono text-sm text-brand-strong">primeira-contribuição</code>.{" "}
              Ou comece pela trilha de Git & GitHub.
            </p>
          </div>
          <Button asChild variant="outline">
            <Link to="/trilhas/git-e-github">Trilha Git & GitHub</Link>
          </Button>
        </div>
      </section>

      <CommunityCTA />
    </>
  );
}
