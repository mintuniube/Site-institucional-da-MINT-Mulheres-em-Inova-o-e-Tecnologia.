import { cn } from "@/lib/utils";

export function FilterChips({
  options,
  value,
  onChange,
  label,
}: {
  options: string[];
  value: string | null;
  onChange: (value: string | null) => void;
  label: string;
}) {
  const all = [null, ...options];
  return (
    <div role="radiogroup" aria-label={label} className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
      {all.map((opt) => {
        const active = value === opt;
        return (
          <button
            key={opt ?? "todas"}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(opt)}
            className={cn(
              "shrink-0 rounded-sm border px-4 py-2 font-display text-[15px] font-semibold transition-all duration-200 active:scale-95",
              active ? "border-brand bg-brand text-white shadow-[0_0_20px_-6px_var(--brand)]" : "border-ink/12 bg-surface text-ink/70 hover:border-cyan/60 hover:text-ink",
            )}
          >
            {opt ?? "Todas"}
          </button>
        );
      })}
    </div>
  );
}
