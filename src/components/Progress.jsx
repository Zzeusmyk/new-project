import { cn } from "../lib/cn";

export default function Progress({ value = 0, label, className }) {
  const pct = Math.min(100, Math.max(0, value));
  return (
    <div className={cn("w-full", className)}>
      {label && (
        <div className="mb-1.5 flex items-center justify-between text-xs">
          <span className="text-content/65">{label}</span>
          <span className="font-medium text-content/80 tabular-nums">{pct}%</span>
        </div>
      )}
      <div className="h-2 w-full overflow-hidden rounded-full bg-surface/[0.08]">
        <div
          className="relative h-full rounded-full bg-gradient-to-r from-aurora-500 via-teal-400 to-sky-400 transition-[width] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ width: `${pct}%` }}
        >
          <span className="absolute inset-0 overflow-hidden">
            <span className="absolute inset-y-0 -left-full w-full bg-gradient-to-r from-transparent via-white/40 to-transparent" style={{ animation: "shimmer 1.8s infinite" }} />
          </span>
        </div>
      </div>
    </div>
  );
}
