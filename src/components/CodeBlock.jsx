import { useState } from "react";
import { cn } from "../lib/cn";

function CopyIcon(p) {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15V5a2 2 0 0 1 2-2h10" />
    </svg>
  );
}
function CheckIcon(p) {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export default function CodeBlock({ code, lang = "jsx", className }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard unavailable — no-op */
    }
  };

  return (
    <div className={cn("group relative overflow-hidden rounded-xl border border-edge/10 bg-[rgb(var(--c-bg)/0.5)]", className)}>
      <div className="flex items-center justify-between border-b border-edge/8 px-3 py-1.5">
        <span className="text-[11px] font-medium uppercase tracking-wider text-content/40">{lang}</span>
        <button
          onClick={copy}
          aria-label="Copy code"
          className={cn(
            "inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium transition-all",
            "focus:outline-none focus-visible:ring-2 focus-visible:ring-aurora-400/60",
            copied ? "text-emerald-400" : "text-content/55 hover:bg-surface/10 hover:text-content"
          )}
        >
          {copied ? <CheckIcon /> : <CopyIcon />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 text-[13px] leading-relaxed">
        <code className="font-mono text-content/85">{code}</code>
      </pre>
    </div>
  );
}
