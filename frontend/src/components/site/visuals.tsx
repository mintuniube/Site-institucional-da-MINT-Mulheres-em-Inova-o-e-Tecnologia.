import { cn, hash } from "@/lib/utils";
import { CATEGORY_COLOR } from "@/lib/content";

type Node = { x: number; y: number; r: number; glow?: boolean };

/** Nó da rede: comum (azul-acinzentado) ou "brilhante" (magenta com halo e anel). */
function NetNode({ x, y, r, glow, ring }: Node & { ring?: number }) {
  if (!glow) return <circle cx={x} cy={y} r={r} fill="var(--node)" fillOpacity="0.9" />;
  return (
    <g>
      {ring && <circle cx={x} cy={y} r={ring} fill="none" stroke="var(--brand)" strokeOpacity="0.45" strokeWidth="1.5" />}
      <circle cx={x} cy={y} r={r * 2.4} fill="url(#glow)" className="animate-glow" />
      <circle cx={x} cy={y} r={r} fill="#9a0aa8" />
      <circle cx={x} cy={y} r={r * 0.55} fill="var(--brand)" fillOpacity="0.55" />
    </g>
  );
}

/**
 * Fundo do hero: rede de nós cobrindo toda a largura da tela, como no modelo.
 * Usa viewBox fixo com "slice" para manter a composição em qualquer proporção.
 */
export function HeroNetwork({ className }: { className?: string }) {
  const n: Node[] = [
    { x: 316, y: 166, r: 9 }, //0
    { x: 115, y: 603, r: 9 }, //1
    { x: 854, y: 267, r: 18, glow: true }, //2
    { x: 1392, y: 132, r: 9 }, //3
    { x: 585, y: 537, r: 12 }, //4
    { x: 1560, y: 671, r: 12 }, //5
    { x: 989, y: 973, r: 9 }, //6
    { x: 1460, y: 1040, r: 18, glow: true }, //7
    { x: 383, y: 872, r: 14, glow: true }, //8
    { x: -40, y: 250, r: 0 }, //9
    { x: 1760, y: 360, r: 0 }, //10
    { x: -40, y: 930, r: 0 }, //11
    { x: 1760, y: 880, r: 0 }, //12
    { x: 1250, y: 700, r: 0 }, //13
  ];
  const e: [number, number][] = [
    [9, 0], [0, 2], [2, 3], [3, 10], [0, 1], [1, 4], [4, 2], [1, 11], [1, 8], [8, 6], [4, 13], [13, 5],
    [6, 7], [7, 5], [5, 3], [5, 12], [7, 12], [6, 3], [8, 4],
  ];

  return (
    <svg
      viewBox="0 0 1712 1206"
      preserveAspectRatio="xMidYMid slice"
      className={cn("pointer-events-none absolute inset-0 h-full w-full", className)}
      aria-hidden
    >
      <defs>
        <radialGradient id="glow">
          <stop offset="0%" stopColor="var(--brand)" stopOpacity="0.55" />
          <stop offset="100%" stopColor="var(--brand)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g strokeWidth="1.4">
        {e.map(([a, b], i) => (
          <line
            key={i}
            x1={n[a].x}
            y1={n[a].y}
            x2={n[b].x}
            y2={n[b].y}
            stroke={i % 3 === 0 ? "var(--brand)" : "var(--node)"}
            strokeOpacity={i % 3 === 0 ? 0.28 : 0.55}
            className="draw-line"
            style={{ animationDelay: `${i * 0.06}s` }}
          />
        ))}
      </g>
      <circle cx="1550" cy="430" r="128" fill="none" stroke="var(--node)" strokeOpacity="0.35" strokeWidth="1.2" />
      <circle cx="483" cy="982" r="75" fill="none" stroke="var(--brand)" strokeOpacity="0.4" strokeWidth="1.5" />
      <rect x="63" y="778" width="127" height="127" fill="none" stroke="var(--node)" strokeOpacity="0.5" />
      {n.filter((x) => x.r > 0).map((node, i) => (
        <NetNode key={i} {...node} ring={node.glow ? node.r * 4.5 : undefined} />
      ))}
    </svg>
  );
}

/** Painel enquadrado do hero com a "placa" do MINT Labs. */
export function LabsPanel({ className }: { className?: string }) {
  const p = [
    { x: 25, y: 62, r: 3.5, c: "var(--cyan)" },
    { x: 222, y: 99, r: 7, c: "var(--brand)", ring: 30 },
    { x: 422, y: 50, r: 3.5, c: "#c9c1e0" },
    { x: 124, y: 198, r: 5, c: "#c9c1e0" },
    { x: 236, y: 225, r: 9, c: "#8a1196" },
    { x: 322, y: 235, r: 3.5, c: "var(--brand)" },
    { x: 50, y: 322, r: 6, c: "var(--brand)" },
    { x: 272, y: 359, r: 3.5, c: "var(--cyan)" },
    { x: 446, y: 383, r: 6, c: "var(--brand)", ring: 28 },
  ];
  const e: [number, number][] = [[0, 1], [1, 2], [1, 3], [3, 4], [4, 5], [2, 5], [3, 6], [6, 7], [7, 5], [7, 8], [4, 8]];

  return (
    <div className={cn("relative aspect-[448/448] w-full border border-brand/25 bg-deep/30 backdrop-blur-[2px]", className)}>
      <svg viewBox="0 0 448 448" className="absolute inset-0 h-full w-full" aria-hidden>
        <line x1="0" y1="218" x2="124" y2="198" stroke="var(--node)" strokeOpacity="0.6" />
        <line x1="0" y1="330" x2="50" y2="322" stroke="var(--node)" strokeOpacity="0.6" />
        <line x1="0" y1="118" x2="25" y2="62" stroke="var(--node)" strokeOpacity="0.6" />
        <line x1="322" y1="235" x2="448" y2="246" stroke="var(--node)" strokeOpacity="0.6" />
        <line x1="422" y1="50" x2="448" y2="66" stroke="var(--node)" strokeOpacity="0.6" />
        {e.map(([a, b], i) => (
          <line
            key={i}
            x1={p[a].x}
            y1={p[a].y}
            x2={p[b].x}
            y2={p[b].y}
            stroke={i % 2 ? "var(--brand)" : "#8e86b8"}
            strokeOpacity={i % 2 ? 0.45 : 0.55}
            className="draw-line"
            style={{ animationDelay: `${0.4 + i * 0.08}s` }}
          />
        ))}
        <circle cx="86" cy="362" r="28" fill="none" stroke="var(--brand)" strokeOpacity="0.55" strokeWidth="1.2" />
        {p.map((d, i) => (
          <g key={i}>
            {d.ring && <circle cx={d.x} cy={d.y} r={d.ring} fill="none" stroke="var(--brand)" strokeOpacity="0.5" strokeWidth="1.2" />}
            {d.c === "var(--brand)" && <circle cx={d.x} cy={d.y} r={d.r * 2.6} fill="url(#panel-glow)" className="animate-glow" />}
            <circle cx={d.x} cy={d.y} r={d.r} fill={d.c} />
          </g>
        ))}
        <defs>
          <radialGradient id="panel-glow">
            <stop offset="0%" stopColor="var(--brand)" stopOpacity="0.6" />
            <stop offset="100%" stopColor="var(--brand)" stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>
      <span className="tag-cyan absolute top-7 left-6">MINT Labs</span>
      <span className="tag-brand absolute right-6 bottom-6">Ecosystem</span>
    </div>
  );
}

/** Thumbnail generativa: cada conteúdo recebe uma composição geométrica única a partir do seu slug. */
export function Thumb({ seed, category, className, dark = false }: { seed: string; category: string; className?: string; dark?: boolean }) {
  const h = hash(seed);
  const accent = CATEGORY_COLOR[category] ?? "var(--brand)";
  const variant = h % 4;
  const rot = (h >> 3) % 360;
  const cx = 30 + ((h >> 5) % 40);
  const cy = 30 + ((h >> 9) % 40);
  const bg = dark ? "var(--deep)" : "var(--surface-2)";
  const fg = "var(--ink)";

  return (
    <svg viewBox="0 0 100 62" preserveAspectRatio="xMidYMid slice" className={cn("h-full w-full", className)} aria-hidden>
      <defs>
        <radialGradient id={`tg-${h}`} cx="70%" cy="20%" r="80%">
          <stop offset="0%" stopColor="var(--violet)" stopOpacity="0.35" />
          <stop offset="100%" stopColor="var(--violet)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="100" height="62" fill={bg} />
      <rect width="100" height="62" fill={`url(#tg-${h})`} />
      <g stroke={fg} strokeOpacity="0.06" strokeWidth="0.3">
        {Array.from({ length: 11 }).map((_, i) => (
          <line key={`v${i}`} x1={i * 10} y1="0" x2={i * 10} y2="62" />
        ))}
        {Array.from({ length: 7 }).map((_, i) => (
          <line key={`h${i}`} x1="0" y1={i * 10} x2="100" y2={i * 10} />
        ))}
      </g>
      {variant === 0 && (
        <>
          <circle cx={cx} cy={cy - 6} r="20" fill="none" stroke={accent} strokeWidth="0.8" />
          <circle cx={cx} cy={cy - 6} r="7" fill={accent} />
          <line x1={cx} y1={cy - 6} x2={cx + 28} y2={cy + 6} stroke="var(--node)" strokeWidth="0.6" />
          <circle cx={cx + 28} cy={cy + 6} r="2.2" fill={fg} />
        </>
      )}
      {variant === 1 && (
        <>
          <rect x={cx - 16} y="14" width="32" height="32" fill="none" stroke={accent} strokeWidth="0.8" transform={`rotate(${rot % 45} ${cx} 30)`} />
          <line x1="0" y1="52" x2="100" y2={20 + (h % 20)} stroke="var(--node)" strokeWidth="0.8" />
          <circle cx={cx} cy="30" r="4" fill={accent} />
          <circle cx={cx + 30} cy="18" r="2.5" fill={fg} />
        </>
      )}
      {variant === 2 && (
        <>
          {[[cx - 25, 50], [cx, 12], [cx + 25, 44], [cx + 40, 20]].map(([x, y], i, arr) =>
            i < arr.length - 1 ? (
              <line key={i} x1={x} y1={y} x2={arr[i + 1][0]} y2={arr[i + 1][1]} stroke="var(--node)" strokeWidth="0.7" />
            ) : null,
          )}
          <circle cx={cx} cy="12" r="5" fill={accent} />
          <circle cx={cx + 25} cy="44" r="12" fill="none" stroke={accent} strokeWidth="0.6" strokeDasharray="2 2" />
          <circle cx={cx - 25} cy="50" r="2.5" fill={fg} />
          <circle cx={cx + 40} cy="20" r="2" fill="var(--cyan)" />
        </>
      )}
      {variant === 3 && (
        <>
          {[0, 1, 2, 3, 4].map((i) => (
            <rect
              key={i}
              x={14 + i * 15}
              y={50 - ((h >> (i * 3)) % 30) - 8}
              width="9"
              height={((h >> (i * 3)) % 30) + 8}
              fill={i === 2 ? accent : "var(--node)"}
            />
          ))}
          <circle cx="86" cy="14" r="5" fill="none" stroke={accent} strokeWidth="0.8" />
        </>
      )}
    </svg>
  );
}

/** Hexágono "pointy-top" centrado em (cx, cy). */
function hexPoints(cx: number, cy: number, r: number) {
  return Array.from({ length: 6 }, (_, i) => {
    const a = ((60 * i - 90) * Math.PI) / 180;
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  }).join(" ");
}

type Hex = [number, number, "brand" | "node" | "faint"];

/** Fundo do hero do MINT Labs: colmeia de hexágonos + linhas tracejadas, como no modelo. */
export function HexField({ className }: { className?: string }) {
  const rowA = [397, 650, 903, 1156];
  const rowB = [270, 523, 776, 1029, 1282];
  const tone: Record<string, "brand" | "node" | "faint">[] = [
    { 397: "brand", 650: "node", 903: "faint", 1156: "brand" },
    { 270: "node", 523: "faint", 776: "brand", 1029: "node", 1282: "faint" },
    { 397: "brand", 650: "faint", 903: "faint", 1156: "brand" },
    { 270: "node", 523: "faint", 776: "brand", 1029: "node" },
  ];
  const ys = [236, 405, 574, 743];
  const hexes: Hex[] = ys.flatMap((y, row) =>
    (row % 2 === 0 ? rowA : rowB).filter((x) => tone[row][x]).map((x) => [x, y, tone[row][x]] as Hex),
  );
  const stroke = { brand: "var(--brand)", node: "var(--node)", faint: "var(--node)" };
  const opacity = { brand: 0.45, node: 0.7, faint: 0.25 };

  return (
    <svg
      viewBox="0 0 1600 1105"
      preserveAspectRatio="xMidYMid slice"
      className={cn("pointer-events-none absolute inset-0 h-full w-full", className)}
      aria-hidden
    >
      <g fill="none" strokeWidth="2" strokeDasharray="14 12">
        <line x1="397" y1="236" x2="1282" y2="743" stroke="var(--brand)" strokeOpacity="0.25" />
        <line x1="1156" y1="236" x2="270" y2="743" stroke="var(--node)" strokeOpacity="0.45" />
        <line x1="1029" y1="574" x2="1300" y2="745" stroke="var(--brand)" strokeOpacity="0.2" />
      </g>
      {hexes.map(([x, y, t], i) => (
        <polygon
          key={i}
          points={hexPoints(x, y, 68)}
          fill="none"
          stroke={stroke[t]}
          strokeOpacity={opacity[t]}
          strokeWidth="2.5"
          className="transition-[stroke-opacity] duration-500 hover:[stroke-opacity:0.9]"
        />
      ))}
    </svg>
  );
}
