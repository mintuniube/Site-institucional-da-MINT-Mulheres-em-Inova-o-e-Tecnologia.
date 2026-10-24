import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, Clock, Layers, Lock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ErrorState, Reveal } from "@/components/site/primitives";
import { useApi } from "@/hooks/use-api";
import type { Track } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { TRACK_ICON } from "@/lib/content";
import { cn } from "@/lib/utils";

export default function TrackDetailPage() {
  const { slug } = useParams();
  const { data, error, loading } = useApi<Track>(`/tracks/${slug}`);
  const { user } = useAuth();

  if (loading)
    return (
      <div className="container-mint py-16">
        <div className="h-96 animate-pulse rounded-2xl bg-surface/60" />
      </div>
    );
  if (error || !data)
    return (
      <div className="container-mint py-16">
        <ErrorState message={error?.message} />
      </div>
    );

  const Icon = TRACK_ICON[data.slug] ?? Layers;
  const done = Math.round((data.progress / 100) * data.steps.length);

  return (
    <div className="container-mint py-12 md:py-16">
      <Link to="/trilhas" className="link-arrow text-sm text-muted-foreground hover:text-ink">
        <ArrowLeft className="size-4" /> Todas as trilhas
      </Link>

      <div className="mt-10 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <span className="grid size-16 place-items-center rounded-2xl bg-deep text-brand">
              <Icon className="size-7" strokeWidth={1.5} />
            </span>
            <h1 className="display-lg mt-8">{data.title}</h1>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{data.description}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              <Badge variant="outline">{data.level}</Badge>
              <Badge variant="outline">
                <Layers className="size-3" /> {data.steps.length} etapas
              </Badge>
              <Badge variant="outline">
                <Clock className="size-3" /> ~{data.durationHours}h
              </Badge>
            </div>
            <div className="mt-8 rounded-xl border border-ink/10 bg-surface p-5">
              <div className="mb-2 flex justify-between font-mono text-xs text-muted-foreground">
                <span>
                  {done} de {data.steps.length} etapas
                </span>
                <span>{data.progress}%</span>
              </div>
              <Progress value={data.progress} />
            </div>
            <Button asChild variant="brand" size="lg" className="mt-6 w-full sm:w-auto">
              <Link to={user ? "#etapas" : "/entrar"}>
                {data.progress > 0 ? "Continuar trilha" : "Começar trilha"} <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>

        <ol id="etapas" className="scroll-mt-24 lg:col-span-7">
          {data.steps.map((step, i) => {
            const state = i < done ? "done" : i === done ? "current" : "locked";
            return (
              <Reveal as="li" key={step} delay={i * 50} className="relative flex gap-5 pb-4 last:pb-0">
                {i < data.steps.length - 1 && (
                  <span aria-hidden className={cn("absolute top-12 bottom-0 left-[19px] w-0.5", state === "done" ? "bg-brand" : "bg-ink/10")} />
                )}
                <span
                  className={cn(
                    "relative z-10 grid size-10 shrink-0 place-items-center rounded-full border-2 font-mono text-xs font-semibold",
                    state === "done" && "border-brand bg-brand text-ink",
                    state === "current" && "border-ink bg-deep text-paper",
                    state === "locked" && "border-ink/15 bg-base text-ink/40",
                  )}
                >
                  {state === "done" ? <Check className="size-4" /> : String(i + 1).padStart(2, "0")}
                </span>
                <div
                  className={cn(
                    "flex-1 rounded-xl border p-5 transition-colors",
                    state === "current" ? "border-ink bg-surface shadow-sm" : "border-ink/10 bg-surface/60",
                  )}
                >
                  <div className="flex items-start justify-between gap-4">
                    <p className={cn("font-display text-lg font-semibold", state === "locked" && "text-ink/60")}>{step}</p>
                    {state === "locked" && <Lock className="mt-1 size-4 shrink-0 text-ink/30" />}
                  </div>
                  <p className="mt-1 font-mono text-xs text-muted-foreground">
                    {state === "done" ? "Concluída" : state === "current" ? "Em andamento · próxima etapa" : "Etapa " + (i + 1)}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
