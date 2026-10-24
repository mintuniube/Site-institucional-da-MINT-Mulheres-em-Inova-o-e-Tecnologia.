import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { useSearchParams } from "react-router-dom";
import { CheckCircle2, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { SOCIALS } from "@/components/site/brand-icons";
import { api, ApiError } from "@/lib/api";
import { CONTACT_TYPES } from "@/lib/content";
import { cn } from "@/lib/utils";

type Fields = { name: string; email: string; organization: string; type: string; message: string };

const PATHS = [
  {
    emoji: "🏢",
    title: "Sou uma empresa",
    text: "Hackathons, desafios técnicos, workshops, parcerias estratégicas e acesso a talentos da comunidade MINT.",
    cta: "Quero conversar sobre uma parceria",
    type: "Empresa",
  },
  {
    emoji: "🏫",
    title: "Sou uma escola ou instituição",
    text: "Palestras, atividades, eventos educacionais e conexão com a comunidade para sua turma ou instituição.",
    cta: "Quero levar a MINT para minha comunidade",
    type: "Escola",
  },
  {
    emoji: "🎓",
    title: "Sou estudante",
    text: "Quer participar da comunidade, do MINT Labs ou de uma trilha? Entre em contato e comece hoje.",
    cta: "Quero participar da MINT",
    type: "Quero participar",
  },
];

const EMPTY: Fields = { name: "", email: "", organization: "", type: "", message: "" };

export default function ContactPage() {
  const [params] = useSearchParams();
  const preset = params.get("tipo");
  const formRef = useRef<HTMLDivElement>(null);
  const [fields, setFields] = useState<Fields>({
    ...EMPTY,
    type: CONTACT_TYPES.includes(preset as never) ? preset! : "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [serverError, setServerError] = useState("");

  const set = (k: keyof Fields) => (v: string) => {
    setFields((f) => ({ ...f, [k]: v }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  };

  function choosePath(type: string) {
    set("type")(type);
    if (status === "sent") setStatus("idle");
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function validate() {
    const e: typeof errors = {};
    if (fields.name.trim().length < 2) e.name = "Conte pra gente seu nome.";
    if (!/^\S+@\S+\.\S+$/.test(fields.email)) e.email = "Informe um e-mail válido.";
    if (!fields.type) e.type = "Escolha o tipo de contato.";
    if (fields.message.trim().length < 10) e.message = "Escreva pelo menos algumas palavras (10+ caracteres).";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function onSubmit(ev: FormEvent) {
    ev.preventDefault();
    if (!validate()) return;
    setStatus("sending");
    try {
      await api("/contact", { method: "POST", body: fields });
      setStatus("sent");
    } catch (err) {
      setServerError(err instanceof ApiError ? err.message : "Não foi possível enviar.");
      setStatus("error");
    }
  }

  return (
    <>
      {/* Faixa do título */}
      <section className="bg-[linear-gradient(180deg,#0c0320_0%,#1a0538_100%)]">
        <div className="container-mint max-w-[1008px] pt-4 pb-14 md:pb-16">
          <h1 className="display-lg">
            <span className="block">Vamos construir</span>
            <span className="text-gradient block pb-1">alguma coisa juntos?</span>
          </h1>
          <p className="mt-6 max-w-md text-[17px] leading-relaxed font-medium text-[#cfc3ea]">
            Seja você um estudante, empresa, escola ou parceiro, a MINT está aberta para conversar.
          </p>
        </div>
      </section>

      <section className="bg-deep">
        <div className="container-mint grid max-w-[1008px] gap-14 py-14 md:py-16 lg:grid-cols-2 lg:gap-12">
          {/* Caminhos + redes */}
          <div>
            <p className="eyebrow">Caminhos</p>
            <ul className="mt-6 grid gap-3">
              {PATHS.map((p) => (
                <li key={p.title}>
                  <button
                    type="button"
                    onClick={() => choosePath(p.type)}
                    aria-pressed={fields.type === p.type}
                    className={cn(
                      "group flex w-full gap-4 border bg-surface p-5 text-left transition-all duration-200 md:p-6",
                      fields.type === p.type
                        ? "border-brand shadow-[0_0_32px_-12px_var(--brand)]"
                        : "border-brand/25 hover:border-brand/60",
                    )}
                  >
                    <span aria-hidden className="text-xl leading-none">
                      {p.emoji}
                    </span>
                    <span className="flex-1">
                      <span className="block font-display text-lg font-bold">{p.title}</span>
                      <span className="mt-2 block text-sm leading-relaxed font-medium text-[#cfc3ea]">{p.text}</span>
                      <span className="mt-4 inline-flex items-center gap-1 font-display text-sm font-semibold text-cyan">
                        {p.cta}
                        <span className="transition-transform group-hover:translate-x-1">→</span>
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>

            <p className="eyebrow mt-12">Redes sociais</p>
            <ul className="mt-5 space-y-2">
              {SOCIALS.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="group inline-flex items-center gap-1 text-sm font-medium text-[#b9a6e6] transition-colors hover:text-brand-strong"
                  >
                    {label}
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Formulário */}
          <div ref={formRef} className="scroll-mt-24">
            <p className="eyebrow">Formulário de contato</p>

            {status === "sent" ? (
              <div className="page-enter mt-6 flex min-h-[420px] flex-col items-center justify-center border border-brand/30 bg-surface p-8 text-center">
                <span className="grid size-16 place-items-center bg-brand">
                  <CheckCircle2 className="size-8 text-white" />
                </span>
                <h2 className="mt-8 font-display text-3xl font-bold">Mensagem enviada!</h2>
                <p className="mt-3 max-w-sm text-muted-foreground">
                  Obrigado, {fields.name.split(" ")[0]}. A equipe da MINT responde em até 3 dias úteis no e-mail {fields.email}.
                </p>
                <Button
                  variant="outline"
                  className="mt-8"
                  onClick={() => {
                    setFields(EMPTY);
                    setStatus("idle");
                  }}
                >
                  Enviar outra mensagem
                </Button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="mt-6 grid gap-5">
                <div className="grid gap-5 sm:grid-cols-2 sm:gap-3">
                  <Field id="name" label="Nome" required error={errors.name}>
                    <Input id="name" autoComplete="name" value={fields.name} onChange={(e) => set("name")(e.target.value)} aria-invalid={!!errors.name} placeholder="Seu nome completo" />
                  </Field>
                  <Field id="email" label="E-mail" required error={errors.email}>
                    <Input id="email" type="email" autoComplete="email" value={fields.email} onChange={(e) => set("email")(e.target.value)} aria-invalid={!!errors.email} placeholder="seu@email.com" />
                  </Field>
                </div>
                <Field id="organization" label="Organização">
                  <Input id="organization" autoComplete="organization" value={fields.organization} onChange={(e) => set("organization")(e.target.value)} placeholder="Escola, empresa ou organização (opcional)" />
                </Field>
                <Field id="type" label="Tipo de contato" required error={errors.type}>
                  <Select value={fields.type} onValueChange={set("type")}>
                    <SelectTrigger id="type" aria-invalid={!!errors.type} className="border-brand/40 bg-surface-2 data-[placeholder]:text-ink">
                      <SelectValue placeholder="Selecione uma opção" />
                    </SelectTrigger>
                    <SelectContent>
                      {CONTACT_TYPES.map((t) => (
                        <SelectItem key={t} value={t}>
                          {t}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
                <Field id="message" label="Mensagem" required error={errors.message}>
                  <Textarea id="message" value={fields.message} onChange={(e) => set("message")(e.target.value)} aria-invalid={!!errors.message} placeholder="Conte o que você tem em mente..." className="min-h-28" />
                </Field>

                {status === "error" && (
                  <p role="alert" className="border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-[#ff6b8b]">
                    {serverError}
                  </p>
                )}

                <Button type="submit" size="lg" disabled={status === "sending"} className="mt-1 w-full">
                  {status === "sending" && <LoaderCircle className="animate-spin" />}
                  Enviar mensagem
                </Button>
                <p className="text-center font-mono text-[11px] text-muted-foreground/70">
                  Este é um protótipo conceitual: as mensagens ficam só no ambiente de demonstração.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

function Field({ id, label, required, error, children }: { id: string; label: string; required?: boolean; error?: string; children: ReactNode }) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={id} className="font-mono text-[11px] font-normal tracking-wide text-[#b9a6e6]">
        {label}
        {required && <span className="ml-1 text-brand-strong">*</span>}
      </Label>
      {children}
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}
