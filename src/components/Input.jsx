import { useId } from "react";
import { cn } from "../lib/cn";

export default function Input({
  label,
  hint,
  error,
  icon,
  className,
  id,
  ...props
}) {
  const autoId = useId();
  const inputId = id || autoId;

  return (
    <div className={cn("w-full", className)}>
      {label && (
        <label
          htmlFor={inputId}
          className="mb-1.5 block text-sm font-medium text-content/75"
        >
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-content/40">
            {icon}
          </span>
        )}
        <input
          id={inputId}
          className={cn(
            "w-full rounded-xl bg-surface/[0.04] text-content placeholder:text-content/35",
            "border border-edge/10 px-4 py-2.5 text-sm",
            "transition-all duration-200",
            "focus:outline-none focus:border-aurora-400/60 focus:bg-surface/[0.06] focus:ring-4 focus:ring-aurora-500/15",
            icon && "pl-10",
            error &&
              "border-rose-400/60 focus:border-rose-400/80 focus:ring-rose-500/15"
          )}
          aria-invalid={!!error}
          {...props}
        />
      </div>
      {(hint || error) && (
        <p
          className={cn(
            "mt-1.5 text-xs",
            error ? "text-rose-400" : "text-content/45"
          )}
        >
          {error || hint}
        </p>
      )}
    </div>
  );
}
