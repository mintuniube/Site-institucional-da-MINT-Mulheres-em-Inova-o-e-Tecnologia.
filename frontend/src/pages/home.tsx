import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HeroNetwork, LabsPanel } from "@/components/site/visuals";
import { TrackCard } from "@/components/site/cards";
import { ErrorState, Reveal, SectionHeader, SkeletonGrid } from "@/components/site/primitives";
import {
  ExtracurricularSection,
  GithubSection,
  LabsSection,
  PartnersSection,
  PillarsSection,
  UpcomingEventsSection,
} from "@/components/site/sections";
import { useApi } from "@/hooks/use-api";
import type { Track } from "@/lib/api";
import { HERO_STATS } from "@/lib/content";

function Hero() {
  return (
    <section className="bg-hero relative overflow-hidden">
      <HeroNetwork />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(8,2,15,0.6)_100%)]" />

      <div className="container-mint relative grid min-h-[min(calc(100svh-72px),930px)] items-center gap-14 pt-16 pb-28 lg:grid-cols-12 lg:gap-10 lg:pt-12">
        <div className="lg:col-span-6 lg:pl-[6%]">
          <span className="eyebrow">Ecossistema MINT 2026</span>
          <h1 className="display-xl mt-8">
            <span className="block">Aprenda.</span>
            <span className="text-gradient block">Conecte.</span>
            <span className="block">Crie.</span>
          </h1>
          <p className="mt-8 max-w-[26rem] text-lg leading-relaxed font-medium text-[#cfc3ea] md:text-[19px]">
            Um ecossistema para pessoas que querem explorar tecnologia, ciência e inovação e construir o futuro junto.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button asChild size="lg">
              <a href="#o-que-e">Explorar a MINT</a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/entrar">Entrar na comunidade</Link>
            </Button>
          </div>

          <dl className="mt-12 flex gap-10">
            {HERO_STATS.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-2xl font-bold">{s.value}</dd>
                <dd className="mt-1 font-mono text-xs text-muted-foreground">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mx-auto w-full max-w-md lg:col-span-6 lg:max-w-[448px] lg:justify-self-end lg:pr-[4%]">
          <LabsPanel />
        </div>
      </div>

      <a
        href="#o-que-e"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 font-mono text-xs text-muted-foreground transition-colors hover:text-ink md:flex"
      >
        scroll
        <span className="h-12 w-px bg-ink/40 animate-[scroll-line_2.4s_ease-in-out_infinite]" />
      </a>
    </section>
  );
}

function TracksPreview() {
  const { data, error, loading } = useApi<Track[]>("/tracks");
  return (
    <section className="container-mint py-24 md:py-32">
      <SectionHeader
        eyebrow="Aprendizado"
        title="Trilhas de aprendizado"
        description="Caminhos estruturados para desenvolver habilidades, do primeiro comando no terminal até um projeto de IA no Labs."
        action={
          <Button asChild variant="outline">
            <Link to="/trilhas">
              Ver todas as trilhas <ArrowRight />
            </Link>
          </Button>
        }
      />
      <div className="mt-14">
        {loading ? (
          <SkeletonGrid />
        ) : error ? (
          <ErrorState message={error.message} />
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {data?.slice(1, 4).map((t, i) => (
              <Reveal key={t.id} delay={i * 80}>
                <TrackCard track={t} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <PillarsSection />
      <LabsSection />
      <ExtracurricularSection />
      <UpcomingEventsSection />
      <TracksPreview />
      <GithubSection />
      <PartnersSection />
    </>
  );
}
