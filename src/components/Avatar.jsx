import { useState } from "react";
import { cn } from "../lib/cn";

const SIZES = {
  sm: "size-8 text-xs",
  md: "size-10 text-sm",
  lg: "size-14 text-base",
};

const STATUS = {
  online: "bg-emerald-400",
  away: "bg-amber-400",
  busy: "bg-rose-400",
  offline: "bg-zinc-400",
};

function initials(name = "") {
  return name
    .split(" ")
    .map((p) => p[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default function Avatar({ src, name = "", size = "md", status, className }) {
  const [broken, setBroken] = useState(false);
  const showImg = src && !broken;

  return (
    <span className={cn("relative inline-flex shrink-0", className)}>
      <span
        className={cn(
          "grid place-items-center overflow-hidden rounded-full font-semibold text-white",
          "bg-gradient-to-br from-aurora-500 to-teal-500 ring-2 ring-edge/10",
          SIZES[size]
        )}
      >
        {showImg ? (
          <img
            src={src}
            alt={name}
            onError={() => setBroken(true)}
            className="size-full object-cover"
          />
        ) : (
          initials(name) || "?"
        )}
      </span>
      {status && (
        <span
          className={cn(
            "absolute -bottom-0.5 -right-0.5 size-3 rounded-full ring-2 ring-[rgb(var(--c-bg))]",
            STATUS[status]
          )}
          title={status}
        />
      )}
    </span>
  );
}

export function AvatarGroup({ children, max = 4 }) {
  const items = Array.isArray(children) ? children : [children];
  const shown = items.slice(0, max);
  const extra = items.length - shown.length;
  return (
    <div className="flex items-center -space-x-3">
      {shown.map((child, i) => (
        <span key={i} className="ring-2 ring-[rgb(var(--c-bg))] rounded-full">
          {child}
        </span>
      ))}
      {extra > 0 && (
        <span className="grid size-10 place-items-center rounded-full bg-surface/10 text-xs font-semibold text-content/70 ring-2 ring-[rgb(var(--c-bg))]">
          +{extra}
        </span>
      )}
    </div>
  );
}
