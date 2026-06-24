import { cn } from "../lib/cn";

const TONES = {
  default: "bg-surface/[0.08] text-content/70 border-edge/10",
  aurora: "bg-aurora-500/15 text-aurora-300 border-aurora-400/25",
  teal: "bg-teal-500/15 text-teal-400 border-teal-400/25",
  fuchsia: "bg-fuchsia-400/15 text-fuchsia-400 border-fuchsia-400/25",
  success: "bg-emerald-500/15 text-emerald-400 border-emerald-400/25",
  warning: "bg-amber-500/15 text-amber-400 border-amber-400/25",
  danger: "bg-rose-500/15 text-rose-400 border-rose-400/25",
};

export default function Badge({ tone = "default", dot = false, className, children }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium backdrop-blur",
        TONES[tone],
        className
      )}
    >
      {dot && <span className="size-1.5 rounded-full bg-current animate-pulse" />}
      {children}
    </span>
  );
}
