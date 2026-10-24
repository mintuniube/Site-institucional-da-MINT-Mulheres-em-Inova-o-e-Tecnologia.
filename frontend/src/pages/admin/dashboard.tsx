import { useState } from "react";
import { Link } from "react-router-dom";
import { Pencil, Trash2 } from "lucide-react";
import { AdminShell, lead, panel } from "@/components/admin/admin-shell";
import { ErrorState, SkeletonGrid } from "@/components/site/primitives";
import { invalidateApi, useApi } from "@/hooks/use-api";
import { api, ApiError, type MintEvent, type News, type Reports } from "@/lib/api";
import { cn, dateParts, formatDate } from "@/lib/utils";

function Stat({ value, label, hint }: { value: number | string; label: string; hint?: string }) {
  return (
    <div className={cn(panel, "px-5 py-6")}>
      <p className="font-display text-3xl font-bold text-brand">{value}</p>
      <p className="mt-1 font-mono text-xs text-muted-foreground/80">{label}</p>
      {hint && <p className="mt-3 text-xs text-muted-foreground/60">{hint}</p>}
    </div>
  );
}

/** Barras horizontais de uma série só: rótulo e valor em texto, barra em magenta, tooltip no hover. */
function BarList({ title, items, format = (l: string) => l }: { title: string; items: { label: string; count: number }[]; format?: (label: string) => string }) {
  const max = Math.max(1, ...items.map((i) => i.count));
  const total = items.reduce((s, i) => s + i.count, 0);

  return (
    <figure className={cn(panel, "p-6")}>
      <figcaption className="flex items-baseline justify-between gap-4">
        <span className="font-display text-lg font-bold">{title}</span>
        <span className="font-mono text-xs text-muted-foreground/70">{total} no total</span>
      </figcaption>
      {items.length === 0 ? (
        <p className="mt-6 text-sm text-muted-foreground">Sem dados ainda.</p>
      ) : (
        <ul className="mt-6 space-y-3">
          {items.map((i) => {
            const pct = Math.round((i.count / Math.max(1, total)) * 100);
            return (
              <li
                key={i.label}
                className="group grid grid-cols-[7.5rem_1fr_2rem] items-center gap-3 rounded-[3px] py-1 hover:bg-ink/[0.03]"
                title={`${format(i.label)}: ${i.count} (${pct}%)`}
              >
                <span className="truncate text-sm text-ink/80">{format(i.label)}</span>
                <span className="h-2 rounded-full bg-[#2a1552]">
                  <span
                    className="block h-full rounded-full bg-brand transition-[filter] group-hover:brightness-125"
                    style={{ width: `${(i.count / max) * 100}%` }}
                  />
                </span>
                <span className="text-right font-mono text-xs text-ink/80">{i.count}</span>
              </li>
            );
          })}
        </ul>
      )}
    </figure>
  );
}

const monthLabel = (key: string) => {
  const [y, m] = key.split("-").map(Number);
  const label = new Date(y, m - 1, 1).toLocaleDateString("pt-BR", { month: "short", year: "numeric" }).replace(".", "");
  return label.charAt(0).toUpperCase() + label.slice(1);
};

/** Botão de exclusão em dois passos, sem diálogo do navegador. */
function DeleteButton({ onConfirm }: { onConfirm: () => Promise<void> }) {
  const [armed, setArmed] = useState(false);
  const [pending, setPending] = useState(false);

  if (!armed) {
    return (
      <button
        type="button"
        onClick={() => setArmed(true)}
        aria-label="Excluir"
        className="grid size-8 place-items-center rounded-[3px] border border-[#33205a] text-ink/60 transition-colors hover:border-destructive hover:text-destructive"
      >
        <Trash2 className="size-3.5" />
      </button>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5">
      <button
        type="button"
        disabled={pending}
        onClick={async () => {
          setPending(true);
          await onConfirm().finally(() => setPending(false));
        }}
        className="h-8 rounded-[3px] bg-destructive px-3 font-display text-xs font-bold text-white disabled:opacity-60"
      >
        {pending ? "Excluindo…" : "Confirmar"}
      </button>
      <button type="button" onClick={() => setArmed(false)} className="h-8 px-2 font-display text-xs text-ink/60 hover:text-ink">
        Cancelar
      </button>
    </span>
  );
}

function EditLink({ to }: { to: string }) {
  return (
    <Link
      to={to}
      aria-label="Editar"
      className="grid size-8 place-items-center rounded-[3px] border border-[#33205a] text-ink/60 transition-colors hover:border-cyan hover:text-cyan"
    >
      <Pencil className="size-3.5" />
    </Link>
  );
}

export default function DashboardPage() {
  const [version, setVersion] = useState(0);
  const reports = useApi<Reports>(`/admin/reports?v=${version}`, { auth: true });
  const events = useApi<MintEvent[]>(`/admin/events?v=${version}`, { auth: true });
  const news = useApi<News[]>(`/admin/news?v=${version}`, { auth: true });
  const [actionError, setActionError] = useState("");

  async function remove(kind: "news" | "events", id: string) {
    setActionError("");
    try {
      await api(`/admin/${kind}/${id}`, { method: "DELETE", auth: true });
      invalidateApi("/news");
      invalidateApi("/events");
      setVersion((v) => v + 1);
    } catch (err) {
      setActionError(err instanceof ApiError ? err.message : "Não foi possível excluir.");
    }
  }

  const r = reports.data;
  const now = Date.now();

  return (
    <AdminShell
      eyebrow="Painel administrativo"
      title="Dashboard"
      description="Relatórios de notícias, eventos e membros da MINT. Crie, edite e remova conteúdo publicado no site."
    >
      {reports.loading && !r ? (
        <SkeletonGrid count={4} className="lg:grid-cols-4" />
      ) : reports.error ? (
        <ErrorState message={reports.error.message} />
      ) : r ? (
        <div className="space-y-12">
          <section aria-label="Resumo">
            <span className="eyebrow">Resumo</span>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <Stat value={r.totals.events} label="Eventos cadastrados" hint={`${r.totals.upcomingEvents} próximos · ${r.totals.pastEvents} realizados`} />
              <Stat value={r.totals.upcomingCapacity} label="Vagas em eventos futuros" hint="Soma da capacidade informada" />
              <Stat value={r.totals.news} label="Notícias publicadas" hint={`${r.totals.featuredNews} em destaque`} />
              <Stat value={r.totals.users} label="Membros" hint={`${r.totals.admins} administradores · ${r.totals.contacts} mensagens de contato`} />
            </div>
          </section>

          <section aria-label="Relatórios de eventos">
            <span className="eyebrow">Relatórios de eventos</span>
            <div className="mt-5 grid gap-4 lg:grid-cols-3">
              <BarList title="Por categoria" items={r.eventsByCategory} />
              <BarList title="Por formato" items={r.eventsByMode} />
              <BarList title="Próximos por mês" items={r.eventsByMonth} format={monthLabel} />
            </div>
          </section>

          <section aria-label="Relatório de notícias">
            <span className="eyebrow">Relatório de notícias</span>
            <div className="mt-5 grid gap-4 lg:grid-cols-3">
              <BarList title="Notícias por categoria" items={r.newsByCategory} />
              <div className={cn(panel, "p-6 lg:col-span-2")}>
                <p className="font-display text-lg font-bold">Novos membros</p>
                <table className="mt-5 w-full text-left text-sm">
                  <thead className="font-mono text-[11px] tracking-[0.08em] text-muted-foreground/70 uppercase">
                    <tr>
                      <th className="pb-3 font-normal">Nome</th>
                      <th className="hidden pb-3 font-normal sm:table-cell">E-mail</th>
                      <th className="pb-3 font-normal">Papel</th>
                      <th className="pb-3 text-right font-normal">Entrada</th>
                    </tr>
                  </thead>
                  <tbody>
                    {r.recentUsers.map((u) => (
                      <tr key={u.id} className="border-t border-[#2a1552]">
                        <td className="py-3">{u.name}</td>
                        <td className={cn("hidden py-3 sm:table-cell", lead)}>{u.email}</td>
                        <td className="py-3">
                          <span className={cn(u.role === "ADMIN" ? "tag-brand" : "tag-cyan")}>{u.role === "ADMIN" ? "Admin" : "User"}</span>
                        </td>
                        <td className="py-3 text-right font-mono text-xs text-muted-foreground">{formatDate(u.createdAt)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </div>
      ) : null}

      {actionError && <p className="mt-10 text-sm text-destructive">{actionError}</p>}

      <section aria-label="Eventos" className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="eyebrow">Eventos</span>
            <h2 className="mt-3 font-display text-2xl font-bold">Todos os eventos</h2>
          </div>
          <Link to="/admin/eventos/novo" className="font-display text-sm font-semibold text-cyan hover:text-ink">
            Novo evento →
          </Link>
        </div>
        <div className="mt-6 space-y-3">
          {events.error ? (
            <ErrorState message={events.error.message} />
          ) : (
            events.data?.map((e) => {
              const { day, month } = dateParts(e.startsAt);
              const past = new Date(e.startsAt).getTime() < now;
              return (
                <article key={e.id} className={cn(panel, "flex items-center gap-5 px-5 py-4")}>
                  <div className="w-16 shrink-0 font-mono">
                    <p className={cn("text-sm font-bold uppercase", past ? "text-muted-foreground" : "text-cyan")}>
                      {day} {month}
                    </p>
                    <p className="text-xs text-muted-foreground/60">{new Date(e.startsAt).getFullYear()}</p>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="tag-cyan">{e.category}</span>
                      <span className="font-mono text-xs text-muted-foreground/70">{e.mode} · {e.location}</span>
                      {past && <span className="tag text-muted-foreground">Realizado</span>}
                      {e.featured && <span className="tag-brand">Destaque</span>}
                    </div>
                    <p className="mt-1.5 truncate font-display font-bold">{e.title}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <EditLink to={`/admin/eventos/${e.id}`} />
                    <DeleteButton onConfirm={() => remove("events", e.id)} />
                  </div>
                </article>
              );
            })
          )}
        </div>
      </section>

      <section aria-label="Notícias" className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="eyebrow">Notícias</span>
            <h2 className="mt-3 font-display text-2xl font-bold">Todas as notícias</h2>
          </div>
          <Link to="/admin/noticias/nova" className="font-display text-sm font-semibold text-cyan hover:text-ink">
            Nova notícia →
          </Link>
        </div>
        <div className="mt-6 space-y-3">
          {news.error ? (
            <ErrorState message={news.error.message} />
          ) : (
            news.data?.map((n) => (
              <article key={n.id} className={cn(panel, "flex items-center gap-5 px-5 py-4")}>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="tag-brand">{n.category}</span>
                    <span className="font-mono text-xs text-muted-foreground/70">
                      {formatDate(n.publishedAt)} · {n.author}
                    </span>
                    {n.featured && <span className="tag-cyan">Destaque</span>}
                  </div>
                  <p className="mt-1.5 truncate font-display font-bold">{n.title}</p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <EditLink to={`/admin/noticias/${n.id}`} />
                  <DeleteButton onConfirm={() => remove("news", n.id)} />
                </div>
              </article>
            ))
          )}
        </div>
      </section>
    </AdminShell>
  );
}
