import { cn } from "@/lib/utils";

/** Símbolo compacto (favicon, telas pequenas): "M" de circuito com nó central. */
export function LogoMark({ className }: { className?: string; tone?: "dark" | "light" }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden className={cn("size-8", className)}>
      <rect width="32" height="32" rx="4" fill="var(--deep)" stroke="var(--brand)" strokeOpacity="0.5" />
      <path d="M8 23V9l8 8 8-8v14" fill="none" stroke="var(--brand)" strokeWidth="2.6" strokeLinecap="square" strokeLinejoin="miter" />
      <circle cx="16" cy="17" r="2.2" fill="var(--cyan)" />
    </svg>
  );
}

/** Wordmark do modelo: "MINT" espaçado + tag ciano "ECOSYSTEM". */
export function Logo({ className, showTag = true }: { className?: string; tone?: "dark" | "light"; showTag?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <span className="font-display text-[22px] leading-none font-bold tracking-[0.28em] text-ink">MINT</span>
      {showTag && <span className="tag-cyan">Ecosystem</span>}
    </span>
  );
}
