import type { ReactNode } from "react";
import { Navigate, NavLink } from "react-router-dom";
import { CalendarPlus, ChartColumn, FilePlus2 } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { cn } from "@/lib/utils";

export const panel = "rounded-[4px] border border-[#2a1552] bg-[#130230]";
export const lead = "text-[#bba2ee]";

const LINKS = [
  { to: "/admin", label: "Dashboard", icon: ChartColumn, end: true },
  { to: "/admin/noticias/nova", label: "Nova notícia", icon: FilePlus2, end: false },
  { to: "/admin/eventos/novo", label: "Novo evento", icon: CalendarPlus, end: false },
];

/** Estrutura das telas de administração: só abre para usuários com papel ADMIN. */
export function AdminShell({ eyebrow, title, description, children }: { eyebrow: string; title: string; description?: string; children: ReactNode }) {
  const { user, ready } = useAuth();

  if (!ready) return <div className="min-h-[60svh] bg-deep" />;
  if (!user) return <Navigate to="/entrar" replace />;
  if (user.role !== "ADMIN") return <Navigate to="/perfil" replace />;

  return (
    <>
      <section className="bg-[linear-gradient(180deg,#0e0322_0%,#16043a_70%,#1e0548_100%)]">
        <div className="container-mint pt-12 pb-10 md:pt-16">
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="display-md mt-4">{title}</h1>
          {description && <p className={cn("mt-4 max-w-2xl text-[15px] leading-relaxed", lead)}>{description}</p>}
          <nav aria-label="Administração" className="mt-8 flex flex-wrap gap-2">
            {LINKS.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  cn(
                    "inline-flex h-9 items-center gap-2 rounded-[3px] border px-4 font-display text-sm font-bold tracking-[0.03em] transition-colors",
                    isActive ? "border-brand bg-brand text-white" : "border-[#33205a] text-ink/75 hover:border-brand/60 hover:text-ink",
                  )
                }
              >
                <Icon className="size-4" />
                {label}
              </NavLink>
            ))}
          </nav>
        </div>
      </section>
      <div className="bg-deep">
        <div className="container-mint py-12 pb-24">{children}</div>
      </div>
    </>
  );
}

/** Campo de formulário com rótulo, dica e mensagem de erro vinda da API. */
export function Field({
  label,
  htmlFor,
  hint,
  error,
  className,
  children,
}: {
  label: string;
  htmlFor: string;
  hint?: string;
  error?: string[];
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("space-y-2", className)}>
      <label htmlFor={htmlFor} className="font-mono text-[11px] tracking-[0.12em] text-cyan uppercase">
        {label}
      </label>
      {children}
      {error?.length ? (
        <p className="text-xs text-destructive">{error[0]}</p>
      ) : hint ? (
        <p className="text-xs text-muted-foreground/70">{hint}</p>
      ) : null}
    </div>
  );
}

export const selectClass =
  "flex h-12 w-full rounded-[3px] border border-brand/25 bg-deep px-4 text-sm outline-none transition-[border-color,box-shadow] hover:border-brand/50 focus-visible:border-brand focus-visible:ring-[3px] focus-visible:ring-brand/30";
