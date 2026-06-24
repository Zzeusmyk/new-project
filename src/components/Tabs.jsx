import { cn } from "../lib/cn";

export default function Tabs({ tabs, value, onChange, className }) {
  return (
    <div
      className={cn(
        "inline-flex gap-1 rounded-xl border border-edge/10 bg-surface/[0.03] p-1 backdrop-blur",
        className
      )}
    >
      {tabs.map((tab) => {
        const active = tab.value === value;
        return (
          <button
            key={tab.value}
            onClick={() => onChange?.(tab.value)}
            className={cn(
              "relative rounded-lg px-4 py-1.5 text-sm font-medium transition-all duration-200",
              "focus:outline-none focus-visible:ring-2 focus-visible:ring-aurora-400/70",
              active ? "text-content" : "text-content/50 hover:text-content/80"
            )}
          >
            {active && (
              <span className="absolute inset-0 rounded-lg bg-gradient-to-br from-aurora-500/30 to-teal-500/20 border border-edge/10 shadow-inner" />
            )}
            <span className="relative">{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}
