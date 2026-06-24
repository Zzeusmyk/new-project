import { cn } from "../lib/cn";

export default function Card({
  className,
  children,
  hover = true,
  interactive = false,
  ...props
}) {
  return (
    <div
      className={cn(
        "glass glass-edge rounded-glass p-6",
        "transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
        hover && "hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/40",
        interactive &&
          "cursor-pointer hover:border-edge/20 hover:bg-surface/[0.07]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({ title, subtitle, icon, action }) {
  return (
    <div className="mb-4 flex items-start justify-between gap-4">
      <div className="flex items-start gap-3">
        {icon && (
          <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-surface/5 border border-edge/10 text-aurora-300">
            {icon}
          </div>
        )}
        <div>
          <h3 className="font-semibold leading-tight text-content">{title}</h3>
          {subtitle && (
            <p className="mt-0.5 text-sm text-content/55">{subtitle}</p>
          )}
        </div>
      </div>
      {action}
    </div>
  );
}
