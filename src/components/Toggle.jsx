import { cn } from "../lib/cn";

export default function Toggle({ checked, onChange, label, disabled, className }) {
  return (
    <label
      className={cn(
        "inline-flex cursor-pointer items-center gap-3 select-none",
        disabled && "cursor-not-allowed opacity-50",
        className
      )}
    >
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange?.(!checked)}
        className={cn(
          "relative h-6 w-11 shrink-0 rounded-full border transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-aurora-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[rgb(var(--c-bg))]",
          checked
            ? "border-aurora-400/40 bg-gradient-to-r from-aurora-500 to-teal-500 shadow-lg shadow-aurora-500/30"
            : "border-edge/15 bg-surface/10"
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 left-0.5 size-5 rounded-full bg-white shadow-md transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
            checked && "translate-x-5"
          )}
        />
      </button>
      {label && <span className="text-sm text-content/80">{label}</span>}
    </label>
  );
}
