import { useId } from "react";
import { cn } from "../lib/cn";

/* Smooth area/line chart — pure SVG, no dependencies. */
export function AreaChart({ data = [], height = 120, className }) {
  const gid = useId();
  const w = 320;
  const h = height;
  const pad = 6;
  const max = Math.max(...data, 1);
  const min = Math.min(...data, 0);
  const range = max - min || 1;

  const pts = data.map((v, i) => {
    const x = pad + (i / (data.length - 1 || 1)) * (w - pad * 2);
    const y = pad + (1 - (v - min) / range) * (h - pad * 2);
    return [x, y];
  });

  // Catmull-Rom → cubic bezier for a smooth curve.
  const line = pts
    .map((p, i, a) => {
      if (i === 0) return `M ${p[0]},${p[1]}`;
      const prev = a[i - 1];
      const cx = (prev[0] + p[0]) / 2;
      return `C ${cx},${prev[1]} ${cx},${p[1]} ${p[0]},${p[1]}`;
    })
    .join(" ");

  const area = `${line} L ${w - pad},${h - pad} L ${pad},${h - pad} Z`;

  return (
    <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className={cn("w-full", className)} style={{ height }}>
      <defs>
        <linearGradient id={`fill-${gid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--color-aurora-500)" stopOpacity="0.35" />
          <stop offset="100%" stopColor="var(--color-aurora-500)" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`stroke-${gid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="var(--color-aurora-400)" />
          <stop offset="60%" stopColor="var(--color-teal-400)" />
          <stop offset="100%" stopColor="var(--color-sky-400)" />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#fill-${gid})`} />
      <path d={line} fill="none" stroke={`url(#stroke-${gid})`} strokeWidth="2.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/* Simple bar chart with labels. */
export function BarChart({ data = [], className }) {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <div className={cn("flex items-end gap-2", className)} style={{ height: 140 }}>
      {data.map((d, i) => (
        <div key={i} className="group flex flex-1 flex-col items-center justify-end gap-2">
          <div className="relative flex w-full flex-1 items-end">
            <div
              className="w-full rounded-t-md bg-gradient-to-t from-aurora-600/70 to-teal-400/80 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:from-aurora-500 group-hover:to-teal-300"
              style={{ height: `${(d.value / max) * 100}%` }}
              title={`${d.label}: ${d.value}`}
            />
          </div>
          <span className="text-[11px] text-content/45">{d.label}</span>
        </div>
      ))}
    </div>
  );
}
