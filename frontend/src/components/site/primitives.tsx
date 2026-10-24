import type { CSSProperties, ElementType, ReactNode } from "react";
import { AlertCircle } from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";
import { cn } from "@/lib/utils";

export function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: ElementType;
}) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <Tag ref={ref} className={cn("reveal", className)} style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}>
      {children}
    </Tag>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  action,
  tone = "dark",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <Reveal className={cn("flex flex-col gap-6 md:flex-row md:items-end md:justify-between", className)}>
      <div className="max-w-3xl">
        {eyebrow && <span className={cn("eyebrow", tone === "light" && "text-paper/50")}>{eyebrow}</span>}
        <h2 className={cn("display-md mt-4", tone === "light" && "text-paper")}>{title}</h2>
        {description && (
          <p className={cn("mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground", tone === "light" && "text-paper/60")}>
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </Reveal>
  );
}

export function PageHeader({
  eyebrow,
  title,
  description,
  children,
  aside,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-ink/8">
      <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_right,black_20%,transparent_70%)]" />
      <div className="container-mint relative grid gap-10 pt-14 pb-16 md:pt-20 md:pb-20 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="display-lg mt-5">{title}</h1>
          {description && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">{description}</p>}
          {children && <div className="mt-8">{children}</div>}
        </div>
        {aside && <div className="hidden lg:col-span-4 lg:block">{aside}</div>}
      </div>
    </section>
  );
}

export function IconTile({ icon: Icon, className }: { icon: ElementType; className?: string }) {
  return (
    <span
      className={cn(
        "grid size-11 place-items-center rounded-xl border border-ink/10 bg-base text-ink transition-colors duration-300",
        className,
      )}
    >
      <Icon className="size-5" strokeWidth={1.75} />
    </span>
  );
}

export function SkeletonGrid({ count = 3, className }: { count?: number; className?: string }) {
  return (
    <div className={cn("grid gap-5 md:grid-cols-2 lg:grid-cols-3", className)}>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="h-72 animate-pulse rounded-xl border bg-surface/60" />
      ))}
    </div>
  );
}

export function ErrorState({ message }: { message?: string }) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-dashed border-ink/20 bg-surface/50 p-6 text-sm text-muted-foreground">
      <AlertCircle className="mt-0.5 size-4 shrink-0 text-signal" />
      <div>
        <p className="font-medium text-ink">Conteúdo indisponível no momento.</p>
        <p className="mt-1">{message ?? "Verifique se a API da MINT está rodando."}</p>
      </div>
    </div>
  );
}

export function EmptyState({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-xl border border-dashed border-ink/20 p-10 text-center text-muted-foreground">{children}</div>
  );
}
