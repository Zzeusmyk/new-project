import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { cn } from "../lib/cn";
import Button from "../components/Button";
import ThemeToggle from "../components/ThemeToggle";
import { Sparkle, Arrow } from "../components/Icons";

const LINKS = [
  { to: "/", label: "Home", end: true },
  { to: "/services", label: "Services" },
  { to: "/work", label: "Work" },
  { to: "/about", label: "About" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-edge/8 bg-[rgb(var(--c-bg)/0.65)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
        <Link to="/" className="flex items-center gap-3">
          <div className="grid size-10 place-items-center rounded-2xl bg-gradient-to-br from-aurora-500 via-teal-500 to-sky-400 shadow-lg shadow-aurora-600/40">
            <Sparkle className="text-white" width={20} height={20} />
          </div>
          <div className="leading-tight">
            <p className="font-semibold tracking-tight text-content">Aurora Studio</p>
            <p className="text-[11px] text-content/45">Digital product agency</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) =>
                cn(
                  "rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
                  isActive ? "bg-surface/10 text-content" : "text-content/55 hover:text-content"
                )
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          <Link to="/contact" className="hidden sm:block">
            <Button size="sm" icon={<Arrow width={15} height={15} />}>Start a project</Button>
          </Link>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            className="grid size-9 place-items-center rounded-xl glass text-content/80 md:hidden"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {open ? <path d="M18 6 6 18M6 6l12 12" /> : <path d="M3 6h18M3 12h18M3 18h18" />}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav className="border-t border-edge/8 px-5 pb-4 pt-2 md:hidden animate-fade-up">
          <ul className="space-y-1">
            {LINKS.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  end={l.end}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      "block rounded-lg px-3 py-2 text-sm transition-colors",
                      isActive ? "bg-surface/10 text-content" : "text-content/70 hover:bg-surface/10 hover:text-content"
                    )
                  }
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
            <li className="pt-2">
              <Link to="/contact" onClick={() => setOpen(false)}>
                <Button className="w-full" icon={<Arrow width={15} height={15} />}>Start a project</Button>
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
