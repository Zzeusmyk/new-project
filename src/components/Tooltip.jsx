import { useState } from "react";
import { cn } from "../lib/cn";

const POS = {
  top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
  bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
  left: "right-full top-1/2 -translate-y-1/2 mr-2",
  right: "left-full top-1/2 -translate-y-1/2 ml-2",
};

export default function Tooltip({ label, position = "top", children, className }) {
  const [show, setShow] = useState(false);

  return (
    <span
      className={cn("relative inline-flex", className)}
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
      onFocus={() => setShow(true)}
      onBlur={() => setShow(false)}
    >
      {children}
      <span
        role="tooltip"
        className={cn(
          "pointer-events-none absolute z-40 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-medium",
          "glass text-content shadow-xl",
          "transition-all duration-150",
          show ? "opacity-100 scale-100" : "opacity-0 scale-95",
          POS[position]
        )}
      >
        {label}
      </span>
    </span>
  );
}
