import { useState, type FormEvent } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { ArrowRight, Check, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LogoMark } from "@/components/site/logo";
import { ApiError, type User } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { cn } from "@/lib/utils";

const PROFILES = ["Estudante", "Desenvolvedor(a)", "Pesquisador(a)", "Professor(a)", "Curioso(a)"];
const INTERESTS = ["Python", "IA", "Web", "Data Science", "Robótica", "Pesquisa", "Hackathons", "Open source", "Hardware", "Astronomia"];

const BENEFITS = [
  "Acesso às trilhas e ao seu progresso",
  "Inscrição com um clique em eventos",
  "Chamadas do MINT Labs e oportunidades",
  "Acesso antecipado ao MINT Discord",
];

export default function AuthPage() {
  const { user, ready } = useAuth();
  if (ready && user) return <Navigate to={user.role === "ADMIN" ? "/admin" : "/perfil"} replace />;

  return (
    <section className="container-mint grid gap-12 py-12 md:py-20 lg:grid-cols-2 lg:items-center">
      <div className="relative hidden overflow-hidden rounded-3xl bg-deep p-12 text-paper lg:block">
        <div className="bg-grid-dark pointer-events-none absolute inset-0" />
        <div className="relative">
          <LogoMark className="size-12" tone="light" />
          <h1 className="display-md mt-10">Aprenda aqui. Participe aqui. Crie aqui.</h1>
          <p className="mt-4 text-paper/60">Junte-se a pessoas que também querem construir o futuro.</p>
          <ul className="mt-10 space-y-4">
            {BENEFITS.map((b) => (
              <li key={b} className="flex items-center gap-3">
                <span className="grid size-6 place-items-center rounded-full bg-brand text-ink">
                  <Check className="size-3.5" />
                </span>
                {b}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mx-auto w-full max-w-md">
        <span className="eyebrow">Comunidade MINT</span>
        <h2 className="display-md mt-4 lg:hidden">Entrar na comunidade</h2>
        <Tabs defaultValue="register" className="mt-8">
          <TabsList>
            <TabsTrigger value="register">Criar conta</TabsTrigger>
            <TabsTrigger value="login">Já sou membro</TabsTrigger>
          </TabsList>
          <TabsContent value="register" className="mt-8">
            <RegisterForm />
          </TabsContent>
          <TabsContent value="login" className="mt-8">
            <LoginForm />
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}

function useSubmit() {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  async function run(fn: () => Promise<User>) {
    setPending(true);
    setError("");
    try {
      const user = await fn();
      navigate(user.role === "ADMIN" ? "/admin" : "/perfil");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Algo deu errado.");
    } finally {
      setPending(false);
    }
  }
  return { pending, error, run };
}

function RegisterForm() {
  const { register } = useAuth();
  const { pending, error, run } = useSubmit();
  const [profile, setProfile] = useState("Estudante");
  const [interests, setInterests] = useState<string[]>([]);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    run(() =>
      register({
        name: String(form.get("name")),
        email: String(form.get("email")),
        password: String(form.get("password")),
        profile,
        interests,
      }),
    );
  }

  const toggle = (i: string) => setInterests((cur) => (cur.includes(i) ? cur.filter((x) => x !== i) : [...cur, i]));

  return (
    <form onSubmit={onSubmit} className="grid gap-5">
      <div className="grid gap-2">
        <Label htmlFor="r-name">Nome</Label>
        <Input id="r-name" name="name" required minLength={2} autoComplete="name" placeholder="Seu nome" />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="r-email">E-mail</Label>
        <Input id="r-email" name="email" type="email" required autoComplete="email" placeholder="voce@email.com" />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="r-password">Senha</Label>
        <Input id="r-password" name="password" type="password" required minLength={8} autoComplete="new-password" placeholder="Mínimo de 8 caracteres" />
      </div>
      <fieldset className="grid gap-2">
        <legend className="mb-2 text-sm font-medium">Você é…</legend>
        <div className="flex flex-wrap gap-2">
          {PROFILES.map((p) => (
            <Chip key={p} active={profile === p} onClick={() => setProfile(p)}>
              {p}
            </Chip>
          ))}
        </div>
      </fieldset>
      <fieldset className="grid gap-2">
        <legend className="mb-2 text-sm font-medium">
          Interesses <span className="font-normal text-muted-foreground">(escolha quantos quiser)</span>
        </legend>
        <div className="flex flex-wrap gap-2">
          {INTERESTS.map((i) => (
            <Chip key={i} active={interests.includes(i)} onClick={() => toggle(i)}>
              {i}
            </Chip>
          ))}
        </div>
      </fieldset>
      {error && <p role="alert" className="rounded-lg bg-signal/10 px-4 py-3 text-sm text-[#ff6b8b]">{error}</p>}
      <Button type="submit" size="lg" variant="brand" disabled={pending} className="mt-2">
        {pending ? <LoaderCircle className="animate-spin" /> : null}
        Entrar na comunidade <ArrowRight />
      </Button>
    </form>
  );
}

function LoginForm() {
  const { login } = useAuth();
  const { pending, error, run } = useSubmit();

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    run(() => login(String(form.get("email")), String(form.get("password"))));
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5">
      <div className="grid gap-2">
        <Label htmlFor="l-email">E-mail</Label>
        <Input id="l-email" name="email" type="email" required autoComplete="email" placeholder="voce@email.com" />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="l-password">Senha</Label>
        <Input id="l-password" name="password" type="password" required autoComplete="current-password" />
      </div>
      {error && <p role="alert" className="rounded-lg bg-signal/10 px-4 py-3 text-sm text-[#ff6b8b]">{error}</p>}
      <Button type="submit" size="lg" disabled={pending} className="mt-2">
        {pending ? <LoaderCircle className="animate-spin" /> : null}
        Entrar <ArrowRight />
      </Button>
    </form>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "rounded-sm border px-3.5 py-1.5 text-sm transition-all active:scale-95",
        active ? "border-brand bg-brand text-white" : "border-ink/12 bg-surface hover:border-cyan/60",
      )}
    >
      {children}
    </button>
  );
}
