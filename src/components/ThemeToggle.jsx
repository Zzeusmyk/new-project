import { useTheme } from "../lib/theme";
import { cn } from "../lib/cn";

function Sun(p) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  );
}
function Moon(p) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
    </svg>
  );
}

export default function ThemeToggle({ className }) {
  const { theme, toggle } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
      title={`Switch to ${isDark ? "light" : "dark"} theme`}
      className={cn(
        "relative grid size-9 place-items-center overflow-hidden rounded-xl",
        "glass text-content/80 transition-all duration-300 hover:text-content",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-aurora-400/70",
        className
      )}
    >
      <span
        className={cn(
          "absolute transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
          isDark ? "translate-y-0 opacity-100 rotate-0" : "-translate-y-8 opacity-0 -rotate-90"
        )}
      >
        <Moon />
      </span>
      <span
        className={cn(
          "absolute transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
          !isDark ? "translate-y-0 opacity-100 rotate-0" : "translate-y-8 opacity-0 rotate-90"
        )}
      >
        <Sun />
      </span>
    </button>
  );
}
