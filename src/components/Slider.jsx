import { useId } from "react";
import { cn } from "../lib/cn";

export default function Slider({
  value = 50,
  min = 0,
  max = 100,
  step = 1,
  label,
  suffix = "",
  onChange,
  className,
}) {
  const id = useId();
  const pct = ((value - min) / (max - min)) * 100;

  return (
    <div className={cn("w-full", className)}>
      {label && (
        <div className="mb-2 flex items-center justify-between text-sm">
          <label htmlFor={id} className="text-content/75">{label}</label>
          <span className="font-medium text-content tabular-nums">
            {value}
            {suffix}
          </span>
        </div>
      )}
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange?.(Number(e.target.value))}
        className="aurora-range w-full"
        style={{
          background: `linear-gradient(to right,
            var(--color-aurora-500) 0%,
            var(--color-teal-400) ${pct}%,
            rgb(var(--c-surface) / 0.12) ${pct}%,
            rgb(var(--c-surface) / 0.12) 100%)`,
        }}
      />
    </div>
  );
}
