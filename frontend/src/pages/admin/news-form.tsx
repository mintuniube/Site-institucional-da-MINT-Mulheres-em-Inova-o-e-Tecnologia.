import { useState, type FormEvent } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { LoaderCircle } from "lucide-react";
import { AdminShell, Field, lead, panel, selectClass } from "@/components/admin/admin-shell";
import { ErrorState } from "@/components/site/primitives";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { invalidateApi, useApi } from "@/hooks/use-api";
import { api, ApiError, type NewsFull, type NewsInput } from "@/lib/api";
import { NEWS_CATEGORIES } from "@/lib/content";
import { cn, toLocalInput } from "@/lib/utils";

export default function NewsFormPage() {
  const { id } = useParams();
  const editing = Boolean(id);
  const list = useApi<NewsFull[]>(editing ? "/admin/news" : null, { auth: true });
  const current = list.data?.find((n) => n.id === id);

  return (
    <AdminShell
      eyebrow="Notícias"
      title={editing ? "Editar notícia" : "Nova notícia"}
      description="Publique artigos, comunicados e oportunidades. A notícia aparece em /noticias assim que for salva."
    >
      {editing && list.loading ? (
        <div className={cn(panel, "h-96 animate-pulse")} />
      ) : editing && !current ? (
        <ErrorState message={list.error?.message ?? "Notícia não encontrada."} />
      ) : (
        <NewsForm key={current?.id ?? "nova"} initial={current} />
      )}
    </AdminShell>
  );
}

function NewsForm({ initial }: { initial?: NewsFull }) {
  const navigate = useNavigate();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [fields, setFields] = useState<Record<string, string[]>>({});

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const publishedAt = String(form.get("publishedAt") || "");
    const body: NewsInput = {
      title: String(form.get("title")),
      category: String(form.get("category")),
      author: String(form.get("author")),
      readMinutes: Number(form.get("readMinutes")),
      featured: form.get("featured") === "on",
      excerpt: String(form.get("excerpt")),
      content: String(form.get("content")),
      publishedAt: publishedAt ? new Date(publishedAt).toISOString() : undefined,
    };

    setPending(true);
    setError("");
    setFields({});
    try {
      await api(initial ? `/admin/news/${initial.id}` : "/admin/news", { method: initial ? "PUT" : "POST", body, auth: true });
      invalidateApi("/news");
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
        <Field label="Resumo" htmlFor="excerpt" hint="Aparece nos cards da listagem. Até 400 caracteres." error={fields.excerpt}>
          <Textarea id="excerpt" name="excerpt" required maxLength={400} className="min-h-24" defaultValue={initial?.excerpt} />
        </Field>
        <Field label="Conteúdo" htmlFor="content" hint="Separe os parágrafos com uma linha em branco." error={fields.content}>
          <Textarea id="content" name="content" required className="min-h-72" defaultValue={initial?.content} />
        </Field>
      </div>

      <aside className="space-y-6">
        <div className={cn(panel, "space-y-6 p-6")}>
          <Field label="Categoria" htmlFor="category" error={fields.category}>
            <select id="category" name="category" required className={selectClass} defaultValue={initial?.category ?? NEWS_CATEGORIES[0]}>
              {NEWS_CATEGORIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </Field>
          <Field label="Autor" htmlFor="author" error={fields.author}>
            <Input id="author" name="author" required defaultValue={initial?.author ?? "Equipe MINT"} />
          </Field>
          <Field label="Tempo de leitura (min)" htmlFor="readMinutes" error={fields.readMinutes}>
            <Input id="readMinutes" name="readMinutes" type="number" min={1} max={60} required defaultValue={initial?.readMinutes ?? 4} />
          </Field>
          <Field label="Publicação" htmlFor="publishedAt" hint="Vazio publica agora." error={fields.publishedAt}>
            <Input id="publishedAt" name="publishedAt" type="datetime-local" defaultValue={initial ? toLocalInput(initial.publishedAt) : ""} />
          </Field>
          <label className="flex items-center gap-3 text-sm">
            <input type="checkbox" name="featured" defaultChecked={initial?.featured} className="size-4 accent-[var(--brand)]" />
            Destacar no topo de /noticias
          </label>
        </div>

        {error && <p className="text-sm text-destructive">{error}</p>}
        <div className="flex flex-col gap-3">
          <Button type="submit" variant="brand" className="h-12" disabled={pending}>
            {pending && <LoaderCircle className="animate-spin" />}
            {initial ? "Salvar alterações" : "Publicar notícia"}
          </Button>
          <Link to="/admin" className={cn("text-center font-display text-sm hover:text-ink", lead)}>
            Cancelar
          </Link>
        </div>
      </aside>
    </form>
  );
}
