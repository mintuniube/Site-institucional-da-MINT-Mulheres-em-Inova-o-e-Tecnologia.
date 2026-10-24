import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CalendarDays, Check, Clock, MapPin, Monitor, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ErrorState } from "@/components/site/primitives";
import { useApi } from "@/hooks/use-api";
import type { MintEvent } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { CATEGORY_COLOR } from "@/lib/content";
import { formatDate, formatTime } from "@/lib/utils";

export default function EventDetailPage() {
  const { slug } = useParams();
  const { data, error, loading } = useApi<MintEvent>(`/events/${slug}`);
  const { user } = useAuth();
  const [joined, setJoined] = useState(false);

  return (
    <div className="container-mint py-12 md:py-16">
      <Link to="/eventos" className="link-arrow text-sm text-muted-foreground hover:text-ink">
        <ArrowLeft className="size-4" /> Todos os eventos
      </Link>

      {loading ? (
        <div className="mt-10 h-96 animate-pulse rounded-2xl bg-surface/60" />
      ) : error || !data ? (
        <div className="mt-10">
          <ErrorState message={error?.message} />
        </div>
      ) : (
        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span
              className="inline-flex rounded-sm border px-3 py-1 font-mono text-[11px] tracking-wider uppercase"
              style={{ color: CATEGORY_COLOR[data.category] ?? "var(--brand)", borderColor: "currentColor" }}
            >
              {data.category}
            </span>
            <h1 className="display-lg mt-6">{data.title}</h1>
            <p className="mt-6 text-xl leading-relaxed text-muted-foreground">{data.description}</p>
            <div className="mt-10 space-y-5 text-lg leading-relaxed text-ink/85">
              {data.details.split("\n\n").map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="sticky top-24 overflow-hidden rounded-2xl bg-deep text-paper">
              <div className="bg-grid-dark p-7">
                <p className="font-mono text-xs text-brand">// detalhes</p>
                <dl className="mt-6 space-y-5">
                  {[
                    { icon: CalendarDays, label: "Data", value: formatDate(data.startsAt) },
                    { icon: Clock, label: "Horário", value: `${formatTime(data.startsAt)}${data.endsAt ? ` às ${formatTime(data.endsAt)}` : ""}` },
                    { icon: MapPin, label: "Local", value: data.location },
                    { icon: Monitor, label: "Formato", value: data.mode },
                    ...(data.capacity ? [{ icon: Users, label: "Vagas", value: `${data.capacity} pessoas` }] : []),
                  ].map((row) => (
                    <div key={row.label} className="flex gap-4">
                      <row.icon className="mt-0.5 size-5 shrink-0 text-brand" strokeWidth={1.75} />
                      <div>
                        <dt className="text-xs text-paper/50">{row.label}</dt>
                        <dd className="mt-0.5 font-medium">{row.value}</dd>
                      </div>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="border-t border-paper/10 p-7">
                {joined ? (
                  <p className="flex items-center gap-2 font-medium text-brand">
                    <Check className="size-5" /> Presença confirmada (demonstração)
                  </p>
                ) : user ? (
                  <Button variant="brand" size="lg" className="w-full" onClick={() => setJoined(true)}>
                    Quero participar
                  </Button>
                ) : (
                  <>
                    <Button asChild variant="brand" size="lg" className="w-full">
                      <Link to="/entrar">Entrar para participar</Link>
                    </Button>
                    <p className="mt-3 text-center text-xs text-paper/50">Membros da comunidade garantem vaga com um clique.</p>
                  </>
                )}
              </div>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
