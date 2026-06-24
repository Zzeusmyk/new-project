import { useEffect, useRef, useState } from "react";
import { cn } from "../lib/cn";

export default function Dropdown({ trigger, items, align = "left", className }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className={cn("relative inline-block", className)}>
      <span onClick={() => setOpen((o) => !o)}>{trigger}</span>
      {open && (
        <div
          role="menu"
          className={cn(
            "absolute z-30 mt-2 min-w-48 origin-top rounded-xl p-1.5",
            "glass glass-edge shadow-2xl animate-pop-in",
            align === "right" ? "right-0" : "left-0"
          )}
        >
          {items.map((item, i) =>
            item.divider ? (
              <div key={i} className="my-1 h-px bg-edge/10" />
            ) : (
              <button
                key={i}
                role="menuitem"
                onClick={() => {
                  item.onClick?.();
                  setOpen(false);
                }}
                className={cn(
                  "flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm transition-colors",
                  "focus:outline-none focus-visible:bg-surface/10",
                  item.danger
                    ? "text-rose-400 hover:bg-rose-500/10"
                    : "text-content/80 hover:bg-surface/10 hover:text-content"
                )}
              >
                {item.icon && <span className="text-content/50">{item.icon}</span>}
                {item.label}
              </button>
            )
          )}
        </div>
      )}
    </div>
  );
}
