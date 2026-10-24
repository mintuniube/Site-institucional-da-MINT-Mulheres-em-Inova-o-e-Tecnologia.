import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, CalendarDays, Clock, Layers, MapPin, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { GithubIcon } from "./brand-icons";
import { Thumb } from "./visuals";
import { CATEGORY_COLOR, EVENT_ICON, LANGUAGE_COLOR, TRACK_ICON } from "@/lib/content";
import type { MintEvent, News, Project, Track } from "@/lib/api";
import { cn, dateParts, formatDate, formatTime } from "@/lib/utils";

const cardBase =
  "group relative flex flex-col overflow-hidden rounded-xl border border-ink/10 bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-ink/25 hover:shadow-[0_24px_48px_-24px_rgba(230,10,230,0.28)] focus-within:ring-[3px] focus-within:ring-brand/40";

/* ---------------------------------- Eventos --------------------------------- */

export function EventCard({ event, highlight = false }: { event: MintEvent; highlight?: boolean }) {
  const { day, month, weekday } = dateParts(event.startsAt);
  const Icon = EVENT_ICON[event.category] ?? CalendarDays;

  return (
    <article className={cn(cardBase, highlight && "bg-deep text-paper hover:border-brand/50")}>
      <div className="flex items-start justify-between gap-4 p-6 pb-0">
        <div className="flex items-baseline gap-2">
          <span className="font-display text-5xl leading-none font-semibold tracking-tighter">{day}</span>
          <span className={cn("font-mono text-xs leading-tight uppercase", highlight ? "text-paper/60" : "text-muted-foreground")}>
            {month}
            <br />
            {weekday}
          </span>
        </div>
        <span
          className="inline-flex items-center gap-1.5 rounded-sm border px-2 py-1 font-mono text-[10px] tracking-wider uppercase"
          style={{ color: CATEGORY_COLOR[event.category] ?? "var(--brand)", borderColor: "currentColor", background: "color-mix(in oklab, currentColor 10%, transparent)" }}
        >
          <Icon className="size-3" />
          {event.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl leading-tight font-semibold tracking-tight">
          <Link to={`/eventos/${event.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">
            {event.title}
          </Link>
        </h3>
        <p className={cn("mt-3 text-sm leading-relaxed", highlight ? "text-paper/65" : "text-muted-foreground")}>
          {event.description}
        </p>
        <dl className={cn("mt-5 space-y-1.5 text-xs", highlight ? "text-paper/60" : "text-muted-foreground")}>
          <div className="flex items-center gap-2">
            <MapPin className="size-3.5 shrink-0" />
            <dd className="truncate">{event.location}</dd>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="size-3.5 shrink-0" />
            <dd>
              {formatTime(event.startsAt)} · {event.mode}
            </dd>
          </div>
        </dl>
        <span
          className={cn(
            "link-arrow mt-6 text-sm",
            highlight ? "text-brand" : "text-ink",
          )}
        >
          Saiba mais <ArrowRight className="size-4" />
        </span>
      </div>
    </article>
  );
}

/* --------------------------------- Notícias --------------------------------- */

export function NewsCard({ news, variant = "default" }: { news: News; variant?: "featured" | "default" | "compact" }) {
  if (variant === "compact") {
    return (
      <article className="group relative flex gap-4 border-t border-ink/10 py-5 first:border-t-0">
        <div className="aspect-[4/3] w-24 shrink-0 overflow-hidden rounded-lg sm:w-28">
          <Thumb seed={news.slug} category={news.category} className="transition-transform duration-500 group-hover:scale-105" />
        </div>
        <div className="min-w-0">
          <p className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
            {news.category} · {formatDate(news.publishedAt)}
          </p>
          <h3 className="mt-1.5 font-display text-base leading-snug font-semibold tracking-tight group-hover:underline group-hover:decoration-brand group-hover:decoration-2 group-hover:underline-offset-4">
            <Link to={`/noticias/${news.slug}`} className="after:absolute after:inset-0">
              {news.title}
            </Link>
          </h3>
        </div>
      </article>
    );
  }

  const featured = variant === "featured";
  return (
    <article className={cn(cardBase, featured && "lg:flex-row")}>
      <div className={cn("overflow-hidden", featured ? "aspect-[16/10] lg:aspect-auto lg:w-3/5" : "aspect-[16/10]")}>
        <Thumb seed={news.slug} category={news.category} dark={featured} className="transition-transform duration-700 group-hover:scale-[1.04]" />
      </div>
      <div className={cn("flex flex-1 flex-col p-6", featured && "lg:p-10")}>
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="brand">{news.category}</Badge>
          <span className="font-mono text-[11px] text-muted-foreground">
            {formatDate(news.publishedAt)} · {news.readMinutes} min
          </span>
        </div>
        <h3
          className={cn(
            "mt-4 font-display leading-tight font-semibold tracking-tight",
            featured ? "text-2xl md:text-4xl" : "text-xl",
          )}
        >
          <Link to={`/noticias/${news.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">
            {news.title}
          </Link>
        </h3>
        <p className={cn("mt-3 leading-relaxed text-muted-foreground", featured ? "text-base md:text-lg" : "line-clamp-3 text-sm")}>
          {news.excerpt}
        </p>
        <span className="link-arrow mt-auto pt-6 text-sm">
          Ler mais <ArrowRight className="size-4" />
        </span>
      </div>
    </article>
  );
}

/* ---------------------------------- Trilhas --------------------------------- */

export function TrackCard({ track }: { track: Track }) {
  const Icon = TRACK_ICON[track.slug] ?? Layers;
  const status = track.progress === 100 ? "Concluída" : track.progress > 0 ? "Em andamento" : "Não iniciada";

  return (
    <article className={cardBase}>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between">
          <span className="grid size-12 place-items-center rounded-xl bg-deep text-brand transition-transform duration-300 group-hover:-rotate-6">
            <Icon className="size-5" strokeWidth={1.75} />
          </span>
          <Badge variant="outline">{track.level}</Badge>
        </div>
        <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight">
          <Link to={`/trilhas/${track.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">
            {track.title}
          </Link>
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{track.description}</p>

        <div className="mt-6 flex gap-5 font-mono text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <Layers className="size-3.5" /> {track.steps.length} etapas
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="size-3.5" /> ~{track.durationHours}h
          </span>
        </div>

        <div className="mt-auto pt-6">
          <div className="mb-2 flex justify-between font-mono text-[11px] text-muted-foreground">
            <span>{status}</span>
            <span>{track.progress}%</span>
          </div>
          <Progress value={track.progress} />
          <span className="link-arrow mt-5 text-sm">
            Explorar trilha <ArrowRight className="size-4" />
          </span>
        </div>
      </div>
    </article>
  );
}

/* --------------------------------- Projetos --------------------------------- */

export function ProjectCard({ project, tone = "light" }: { project: Project; tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <article
      className={cn(
        "group flex flex-col rounded-xl border p-6 transition-all duration-300 hover:-translate-y-1",
        dark ? "border-paper/10 bg-ink-2 text-paper hover:border-brand/40" : "border-ink/10 bg-surface hover:border-ink/25 hover:shadow-[0_24px_48px_-24px_rgba(230,10,230,0.28)]",
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2 font-mono text-sm">
          <GithubIcon className={cn("size-4 shrink-0", dark ? "text-paper/50" : "text-ink/50")} />
          <span className={dark ? "text-paper/50" : "text-muted-foreground"}>mint-org /</span>
          <span className="truncate font-semibold">{project.name}</span>
        </div>
        {project.fromLabs && (
          <Badge variant={dark ? "dark" : "brand"} className="shrink-0">
            Labs
          </Badge>
        )}
      </div>
      <p className={cn("mt-4 text-sm leading-relaxed", dark ? "text-paper/65" : "text-muted-foreground")}>{project.description}</p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.tags.map((t) => (
          <span
            key={t}
            className={cn("rounded-md px-2 py-0.5 font-mono text-[11px]", dark ? "bg-paper/5 text-paper/60" : "bg-surface-2 text-ink/70")}
          >
            #{t}
          </span>
        ))}
      </div>
      <div className={cn("mt-auto flex items-center justify-between pt-6 text-xs", dark ? "text-paper/60" : "text-muted-foreground")}>
        <div className="flex items-center gap-4 font-mono">
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2.5 rounded-full" style={{ background: LANGUAGE_COLOR[project.language] ?? "var(--brand)" }} />
            {project.language}
          </span>
          <span className="inline-flex items-center gap-1">
            <Star className="size-3.5" /> {project.stars}
          </span>
        </div>
        <Button asChild size="sm" variant={dark ? "outline-light" : "outline"} className="h-8 px-3 text-xs">
          <a href={project.repoUrl} target="_blank" rel="noreferrer">
            Ver no GitHub <ArrowUpRight />
          </a>
        </Button>
      </div>
    </article>
  );
}
