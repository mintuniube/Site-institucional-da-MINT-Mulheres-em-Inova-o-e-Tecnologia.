import { useState, type FormEvent } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { LoaderCircle } from "lucide-react";
import { AdminShell, Field, lead, panel, selectClass } from "@/components/admin/admin-shell";
import { ErrorState } from "@/components/site/primitives";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { invalidateApi, useApi } from "@/hooks/use-api";
import { api, ApiError, type EventInput, type MintEvent } from "@/lib/api";
import { EVENT_CATEGORIES } from "@/lib/content";
import { cn, toLocalInput } from "@/lib/utils";

const MODES = ["Online", "Presencial", "Híbrido"];

export default function EventFormPage() {
  const { id } = useParams();
  const editing = Boolean(id);
  const list = useApi<MintEvent[]>(editing ? "/admin/events" : null, { auth: true });
  const current = list.data?.find((e) => e.id === id);

  return (
    <AdminShell
      eyebrow="Eventos"
      title={editing ? "Editar evento" : "Novo evento"}
      description="Cadastre palestras, workshops, hackathons e encontros. O evento aparece na agenda de /eventos."
    >
      {editing && list.loading ? (
        <div className={cn(panel, "h-96 animate-pulse")} />
      ) : editing && !current ? (
        <ErrorState message={list.error?.message ?? "Evento não encontrado."} />
      ) : (
        <EventForm key={current?.id ?? "novo"} initial={current} />
      )}
    </AdminShell>
  );
}

function EventForm({ initial }: { initial?: MintEvent }) {
  const navigate = useNavigate();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [fields, setFields] = useState<Record<string, string[]>>({});

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const startsAt = String(form.get("startsAt") || "");
    const endsAt = String(form.get("endsAt") || "");
    const capacity = String(form.get("capacity") || "");

    if (!startsAt) {
      setFields({ startsAt: ["Informe a data e o horário de início."] });
      return;
    }

    const body: EventInput = {
      title: String(form.get("title")),
      category: String(form.get("category")),
      mode: String(form.get("mode")),
      location: String(form.get("location")),
      startsAt: new Date(startsAt).toISOString(),
      endsAt: endsAt ? new Date(endsAt).toISOString() : null,
      capacity: capacity ? Number(capacity) : null,
      featured: form.get("featured") === "on",
      description: String(form.get("description")),
      details: String(form.get("details")),
    };

    setPending(true);
    setError("");
    setFields({});
    try {
      await api(initial ? `/admin/events/${initial.id}` : "/admin/events", { method: initial ? "PUT" : "POST", body, auth: true });
      invalidateApi("/events");
      invalidateApi("/admin");
      navigate("/admin");
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
        setFields(err.fields ?? {});
      } else setError("Algo deu errado.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-6 lg:grid-cols-[1fr_20rem]" noValidate>
      <div className={cn(panel, "space-y-6 p-6 md:p-8")}>
        <Field label="Título" htmlFor="title" error={fields.title}>
          <Input id="title" name="title" required minLength={5} maxLength={160} defaultValue={initial?.title} />
        </Field>
        <div className="grid gap-6 sm:grid-cols-2">
          <Field label="Início" htmlFor="startsAt" error={fields.startsAt}>
            <Input id="startsAt" name="startsAt" type="datetime-local" required defaultValue={initial ? toLocalInput(initial.startsAt) : ""} />
          </Field>
          <Field label="Fim" htmlFor="endsAt" hint="Opcional." error={fields.endsAt}>
            <Input id="endsAt" name="endsAt" type="datetime-local" defaultValue={initial?.endsAt ? toLocalInput(initial.endsAt) : ""} />
          </Field>
        </div>
        <Field label="Resumo" htmlFor="description" hint="Aparece nos cards da agenda. Até 400 caracteres." error={fields.description}>
          <Textarea id="description" name="description" required maxLength={400} className="min-h-24" defaultValue={initial?.description} />
        </Field>
        <Field label="Detalhes" htmlFor="details" hint="Programação, pré-requisitos e o que levar." error={fields.details}>
          <Textarea id="details" name="details" required className="min-h-56" defaultValue={initial?.details} />
        </Field>
      </div>

      <aside className="space-y-6">
        <div className={cn(panel, "space-y-6 p-6")}>
          <Field label="Categoria" htmlFor="category" error={fields.category}>
            <select id="category" name="category" required className={selectClass} defaultValue={initial?.category ?? EVENT_CATEGORIES[0]}>
              {EVENT_CATEGORIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </Field>
          <Field label="Formato" htmlFor="mode" error={fields.mode}>
            <select id="mode" name="mode" required className={selectClass} defaultValue={initial?.mode ?? MODES[0]}>
              {MODES.map((m) => (
                <option key={m}>{m}</option>
              ))}
            </select>
          </Field>
          <Field label="Local" htmlFor="location" hint='Cidade e estado, ou "Online".' error={fields.location}>
            <Input id="location" name="location" required defaultValue={initial?.location ?? "Online"} />
          </Field>
          <Field label="Vagas" htmlFor="capacity" hint="Opcional." error={fields.capacity}>
            <Input id="capacity" name="capacity" type="number" min={1} defaultValue={initial?.capacity ?? ""} />
          </Field>
          <label className="flex items-center gap-3 text-sm">
            <input type="checkbox" name="featured" defaultChecked={initial?.featured} className="size-4 accent-[var(--brand)]" />
            Marcar como destaque
          </label>
        </div>

        {error && <p className="text-sm text-destructive">{error}</p>}
        <div className="flex flex-col gap-3">
          <Button type="submit" variant="brand" className="h-12" disabled={pending}>
            {pending && <LoaderCircle className="animate-spin" />}
            {initial ? "Salvar alterações" : "Criar evento"}
          </Button>
          <Link to="/admin" className={cn("text-center font-display text-sm hover:text-ink", lead)}>
            Cancelar
          </Link>
        </div>
      </aside>
    </form>
  );
}
