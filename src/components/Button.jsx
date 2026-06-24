import { cn } from "../lib/cn";

const VARIANTS = {
  primary:
    "text-white bg-gradient-to-br from-aurora-500 to-aurora-600 hover:from-aurora-400 hover:to-aurora-500 shadow-lg shadow-aurora-600/30 hover:shadow-aurora-500/40 border border-white/10",
  glass:
    "glass text-content/90 hover:text-content hover:bg-surface/10",
  ghost:
    "text-content/70 hover:text-content hover:bg-surface/5 border border-transparent hover:border-edge/10",
  outline:
    "text-content/90 border border-edge/15 hover:border-edge/30 hover:bg-surface/5",
  danger:
    "text-white bg-gradient-to-br from-rose-500 to-red-600 hover:from-rose-400 hover:to-red-500 shadow-lg shadow-red-600/30 border border-white/10",
};

const SIZES = {
  sm: "text-sm px-3.5 py-1.5 rounded-lg gap-1.5",
  md: "text-sm px-5 py-2.5 rounded-xl gap-2",
  lg: "text-base px-6 py-3 rounded-xl gap-2.5",
};

export default function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  icon,
  loading = false,
  disabled,
  ...props
}) {
  return (
    <button
      className={cn(
        "relative inline-flex items-center justify-center font-medium select-none",
        "transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-aurora-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[rgb(var(--c-bg))]",
        "active:scale-[0.97] disabled:opacity-50 disabled:pointer-events-none",
        VARIANTS[variant],
        SIZES[size],
        className
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <span className="size-4 rounded-full border-2 border-current/30 border-t-current animate-spin" />
      )}
      {!loading && icon}
      {children}
    </button>
  );
}
