import { useEffect, useState } from "react";
import { cn } from "./lib/cn";
import { useToast } from "./components/Toast";

import Button from "./components/Button";
import Card, { CardHeader } from "./components/Card";
import Input from "./components/Input";
import Badge from "./components/Badge";
import Toggle from "./components/Toggle";
import Modal from "./components/Modal";
import Tabs from "./components/Tabs";
import Progress from "./components/Progress";
import Slider from "./components/Slider";
import Tooltip from "./components/Tooltip";
import Dropdown from "./components/Dropdown";
import Accordion from "./components/Accordion";
import Avatar, { AvatarGroup } from "./components/Avatar";
import ThemeToggle from "./components/ThemeToggle";
import LiveData from "./components/LiveData";
import CodeBlock from "./components/CodeBlock";
import SignupForm from "./components/SignupForm";
import Dashboard from "./pages/Dashboard";
import {
  Sparkle, Search, Mail, Bolt, Layers, Shield, Palette, Github, Arrow,
} from "./components/Icons";

const NAV = [
  { id: "foundations", label: "Foundations" },
  { id: "actions", label: "Actions" },
  { id: "forms", label: "Forms" },
  { id: "navigation", label: "Navigation" },
  { id: "data", label: "Data display" },
  { id: "live", label: "Live data" },
  { id: "overlays", label: "Overlays" },
];

/* Scroll-spy: highlight the nav item for the section in view */
function useScrollSpy(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [ids]);
  return active;
}

function Section({ id, title, subtitle, children }) {
  return (
    <section id={id} className="scroll-mt-24">
      <div className="mb-6">
        <h2 className="text-xl font-semibold tracking-tight text-content">{title}</h2>
        {subtitle && <p className="mt-1 text-sm text-content/50">{subtitle}</p>}
      </div>
      {children}
    </section>
  );
}

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [notify, setNotify] = useState(true);
  const [autoplay, setAutoplay] = useState(false);
  const [tab, setTab] = useState("design");
  const [loading, setLoading] = useState(false);
  const [volume, setVolume] = useState(60);
  const [menuOpen, setMenuOpen] = useState(false);
  const [view, setView] = useState("components");
  const active = useScrollSpy(NAV.map((n) => n.id));
  const { toast } = useToast();

  const simulateLoad = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 1600);
  };

  return (
    <div className="min-h-screen">
      {/* ---------- Sticky header ---------- */}
      <header className="sticky top-0 z-40 border-b border-edge/8 bg-[rgb(var(--c-bg)/0.65)] backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#top" className="flex items-center gap-3">
            <div className="grid size-10 place-items-center rounded-2xl bg-gradient-to-br from-aurora-500 via-teal-500 to-sky-400 shadow-lg shadow-aurora-600/40">
              <Sparkle className="text-white" width={20} height={20} />
            </div>
            <div className="leading-tight">
              <p className="font-semibold tracking-tight text-content">Aurora</p>
              <p className="text-[11px] text-content/45">Glass UI</p>
            </div>
          </a>

          <Tabs
            className="hidden md:inline-flex"
            tabs={[{ value: "components", label: "Components" }, { value: "dashboard", label: "Dashboard" }]}
            value={view}
            onChange={setView}
          />

          <div className="flex items-center gap-2.5">
            <Badge tone="teal" dot className="hidden lg:inline-flex">v0.2 · live</Badge>
            <ThemeToggle />
            <Tooltip label="Star on GitHub" position="bottom">
              <Button variant="outline" size="sm" icon={<Github width={16} height={16} />}>
                <span className="hidden sm:inline">Star</span>
              </Button>
            </Tooltip>
            <button
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Toggle menu"
              className="grid size-9 place-items-center rounded-xl glass text-content/80 lg:hidden"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                {menuOpen ? <path d="M18 6 6 18M6 6l12 12" /> : <path d="M3 6h18M3 12h18M3 18h18" />}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile nav drawer */}
        {menuOpen && (
          <nav className="border-t border-edge/8 px-5 pb-4 pt-3 lg:hidden animate-fade-up">
            <Tabs
              className="mb-3 flex"
              tabs={[{ value: "components", label: "Components" }, { value: "dashboard", label: "Dashboard" }]}
              value={view}
              onChange={(v) => { setView(v); setMenuOpen(false); }}
            />
            {view === "components" && (
              <ul className="grid grid-cols-2 gap-1">
                {NAV.map((n) => (
                  <li key={n.id}>
                    <a
                      href={`#${n.id}`}
                      onClick={() => setMenuOpen(false)}
                      className="block rounded-lg px-3 py-2 text-sm text-content/70 transition hover:bg-surface/10 hover:text-content"
                    >
                      {n.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </nav>
        )}
      </header>

      <div id="top" className="mx-auto max-w-7xl px-5 sm:px-8">
        {view === "dashboard" ? (
          <Dashboard />
        ) : (
        <>
        {/* ---------- Hero ---------- */}
        <div className="py-16 sm:py-24">
          <Badge tone="aurora" className="mb-5 animate-fade-up">
            <Sparkle width={13} height={13} /> Frosted-glass components for React
          </Badge>
          <h1 className="max-w-3xl animate-fade-up text-4xl font-bold leading-[1.08] tracking-tight text-content sm:text-6xl" style={{ animationDelay: "60ms" }}>
            Build interfaces that feel like <span className="text-aurora">liquid glass</span>.
          </h1>
          <p className="mt-5 max-w-xl animate-fade-up text-base leading-relaxed text-content/55 sm:text-lg" style={{ animationDelay: "120ms" }}>
            A themeable dark/light component library built with Vite, React and
            Tailwind v4 — translucent surfaces, soft glows, and motion that
            respects your users.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3 animate-fade-up" style={{ animationDelay: "180ms" }}>
            <Button size="lg" icon={<Bolt width={18} height={18} />}
              onClick={() => toast({ title: "Welcome to Aurora ✨", description: "Toggle the theme up top — every token flips.", variant: "info" })}>
              Get started
            </Button>
            <a href="#foundations">
              <Button variant="glass" size="lg" icon={<Arrow width={18} height={18} />}>
                Browse components
              </Button>
            </a>
          </div>
        </div>

        {/* ---------- Docs layout ---------- */}
        <div className="grid gap-10 pb-24 lg:grid-cols-[200px_1fr]">
          {/* Sidebar */}
          <aside className="hidden lg:block">
            <nav className="sticky top-24">
              <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-content/40">
                Components
              </p>
              <ul className="space-y-0.5">
                {NAV.map((n) => (
                  <li key={n.id}>
                    <a
                      href={`#${n.id}`}
                      className={cn(
                        "block rounded-lg px-3 py-1.5 text-sm transition-all",
                        active === n.id
                          ? "bg-surface/10 font-medium text-content"
                          : "text-content/50 hover:text-content/80"
                      )}
                    >
                      {n.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          {/* Main content */}
          <main className="min-w-0 space-y-20">
            {/* Foundations */}
            <Section id="foundations" title="Foundations" subtitle="Composable primitives from one token source.">
              <div className="grid gap-5 sm:grid-cols-3">
                {[
                  { icon: <Layers width={20} height={20} />, title: "Token-driven", body: "Colors, radii and motion live in one @theme layer and flow into every component." },
                  { icon: <Palette width={20} height={20} />, title: "Glassmorphic", body: "Backdrop blur, gradient edges and layered shadows for real depth." },
                  { icon: <Shield width={20} height={20} />, title: "Accessible", body: "Focus rings, ARIA roles, keyboard support and reduced-motion baked in." },
                ].map((f, i) => (
                  <Card key={f.title} interactive className="animate-fade-up" style={{ animationDelay: `${i * 80}ms` }}>
                    <CardHeader icon={f.icon} title={f.title} />
                    <p className="text-sm leading-relaxed text-content/55">{f.body}</p>
                  </Card>
                ))}
              </div>
            </Section>

            {/* Actions */}
            <Section id="actions" title="Actions" subtitle="Buttons & badges in every variant.">
              <div className="grid gap-5 lg:grid-cols-2">
                <Card hover={false}>
                  <CardHeader title="Buttons" subtitle="Five variants, three sizes" />
                  <div className="flex flex-wrap gap-3">
                    <Button>Primary</Button>
                    <Button variant="glass">Glass</Button>
                    <Button variant="outline">Outline</Button>
                    <Button variant="ghost">Ghost</Button>
                    <Button variant="danger">Danger</Button>
                    <Button loading={loading} onClick={simulateLoad}>
                      {loading ? "Loading" : "Click to load"}
                    </Button>
                  </div>
                </Card>
                <Card hover={false}>
                  <CardHeader title="Badges" subtitle="Status & labels" />
                  <div className="flex flex-wrap gap-2.5">
                    <Badge>Default</Badge>
                    <Badge tone="aurora">Aurora</Badge>
                    <Badge tone="teal" dot>Live</Badge>
                    <Badge tone="fuchsia">New</Badge>
                    <Badge tone="success">Success</Badge>
                    <Badge tone="warning">Beta</Badge>
                    <Badge tone="danger">Error</Badge>
                  </div>
                </Card>
              </div>
              <CodeBlock
                className="mt-5"
                code={`import { Button, Badge } from "@/components";

<Button variant="primary" size="lg" loading={busy}>
  Get started
</Button>

<Badge tone="teal" dot>Live</Badge>`}
              />
            </Section>

            {/* Forms */}
            <Section id="forms" title="Forms" subtitle="Inputs, toggles & sliders.">
              <div className="grid gap-5 lg:grid-cols-2">
                <Card hover={false}>
                  <CardHeader title="Inputs" subtitle="Icons, hints & errors" />
                  <div className="space-y-4">
                    <Input label="Search" placeholder="Search components…" icon={<Search width={16} height={16} />} />
                    <Input label="Email" type="email" placeholder="you@example.com" icon={<Mail width={16} height={16} />} hint="We'll never share your email." />
                    <Input label="Username" defaultValue="taken_name" error="That username is already in use." />
                  </div>
                </Card>
                <Card hover={false}>
                  <CardHeader title="Toggles & sliders" subtitle="Stateful controls" />
                  <div className="space-y-6">
                    <div className="space-y-3">
                      <Toggle checked={notify} onChange={setNotify} label="Email notifications" />
                      <Toggle checked={autoplay} onChange={setAutoplay} label="Autoplay videos" />
                    </div>
                    <Slider label="Volume" value={volume} onChange={setVolume} suffix="%" />
                  </div>
                </Card>
              </div>
              <div className="mt-5 grid gap-5 lg:grid-cols-2">
                <SignupForm />
                <div className="flex flex-col gap-3">
                  <p className="text-sm text-content/50">
                    Validation is a 40-line <code className="rounded bg-surface/10 px-1.5 py-0.5 font-mono text-xs text-content/80">useForm</code> hook —
                    no dependencies. Try submitting empty fields.
                  </p>
                  <CodeBlock
                    code={`const form = useForm(
  { email: "", password: "" },
  {
    email: (v) =>
      !/^[^@]+@[^@]+\\.[^@]+$/.test(v)
        ? "Enter a valid email" : null,
    password: (v) =>
      v.length < 8 ? "Min 8 characters" : null,
  }
);`}
                  />
                </div>
              </div>
            </Section>

            {/* Navigation */}
            <Section id="navigation" title="Navigation" subtitle="Tabs, dropdowns & tooltips.">
              <Card hover={false}>
                <div className="flex flex-wrap items-center gap-x-10 gap-y-6">
                  <div>
                    <p className="mb-2 text-xs font-medium uppercase tracking-wide text-content/40">Tabs</p>
                    <Tabs
                      tabs={[{ value: "design", label: "Design" }, { value: "code", label: "Code" }, { value: "ship", label: "Ship" }]}
                      value={tab} onChange={setTab}
                    />
                  </div>
                  <div>
                    <p className="mb-2 text-xs font-medium uppercase tracking-wide text-content/40">Dropdown</p>
                    <Dropdown
                      trigger={<Button variant="outline" size="sm" icon={<Layers width={16} height={16} />}>Menu</Button>}
                      items={[
                        { label: "Profile", icon: <Shield width={15} height={15} />, onClick: () => toast({ title: "Profile", variant: "info" }) },
                        { label: "Settings", icon: <Palette width={15} height={15} />, onClick: () => toast({ title: "Settings", variant: "info" }) },
                        { divider: true },
                        { label: "Sign out", danger: true, onClick: () => toast({ title: "Signed out", variant: "error" }) },
                      ]}
                    />
                  </div>
                  <div>
                    <p className="mb-2 text-xs font-medium uppercase tracking-wide text-content/40">Tooltip</p>
                    <div className="flex gap-2">
                      <Tooltip label="Top tooltip"><Button variant="glass" size="sm">Hover me</Button></Tooltip>
                      <Tooltip label="It even works on focus" position="bottom"><Button variant="ghost" size="sm">And me</Button></Tooltip>
                    </div>
                  </div>
                </div>
              </Card>
            </Section>

            {/* Data display */}
            <Section id="data" title="Data display" subtitle="Avatars, accordions & progress.">
              <div className="grid gap-5 lg:grid-cols-2">
                <Card hover={false}>
                  <CardHeader title="Avatars" subtitle="Images, fallbacks & status" />
                  <div className="space-y-5">
                    <div className="flex items-center gap-3">
                      <Avatar src="https://i.pravatar.cc/100?img=12" name="Ada Lovelace" status="online" />
                      <Avatar src="https://i.pravatar.cc/100?img=32" name="Grace Hopper" status="away" />
                      <Avatar name="No Image" status="busy" />
                      <Avatar src="broken-url" name="Alan Turing" />
                    </div>
                    <div>
                      <p className="mb-2 text-xs font-medium uppercase tracking-wide text-content/40">Group</p>
                      <AvatarGroup max={3}>
                        <Avatar src="https://i.pravatar.cc/100?img=1" name="A" />
                        <Avatar src="https://i.pravatar.cc/100?img=2" name="B" />
                        <Avatar src="https://i.pravatar.cc/100?img=3" name="C" />
                        <Avatar src="https://i.pravatar.cc/100?img=4" name="D" />
                        <Avatar src="https://i.pravatar.cc/100?img=5" name="E" />
                      </AvatarGroup>
                    </div>
                    <div className="space-y-3">
                      <Progress value={72} label="Adoption" />
                      <Progress value={38} label="Coverage" />
                    </div>
                  </div>
                </Card>
                <Card hover={false}>
                  <CardHeader title="Accordion" subtitle="Smooth grid-row reveal" />
                  <Accordion
                    items={[
                      { title: "Is it accessible?", content: "Yes — every interactive element has focus styles, ARIA attributes and full keyboard support." },
                      { title: "Does it support theming?", content: "Light and dark are driven by semantic tokens, so every component flips automatically." },
                      { title: "Is it production ready?", content: "It's a starter design system — fully typed-friendly, tree-shakeable and dependency-light." },
                    ]}
                  />
                </Card>
              </div>
            </Section>

            {/* Live data */}
            <Section id="live" title="Live data" subtitle="A real API call composed from Aurora components.">
              <LiveData />
            </Section>

            {/* Overlays */}
            <Section id="overlays" title="Overlays" subtitle="Modals & toasts.">
              <Card hover={false} className="flex flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
                <div>
                  <h3 className="text-lg font-semibold text-content">Dialogs & notifications</h3>
                  <p className="mt-1 text-sm text-content/55">Portal-rendered, focus-aware glass overlays.</p>
                </div>
                <div className="flex flex-wrap justify-center gap-3">
                  <Button variant="outline" onClick={() => toast({ title: "Saved", description: "Your changes are live.", variant: "success" })}>
                    Toast me
                  </Button>
                  <Button onClick={() => setModalOpen(true)}>Open modal</Button>
                </div>
              </Card>
            </Section>
          </main>
        </div>
        </>
        )}
      </div>

      {/* ---------- Footer ---------- */}
      <footer className="border-t border-edge/8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-8 text-sm text-content/40 sm:flex-row sm:px-8">
          <p>Aurora · Glass UI — crafted with React + Tailwind v4</p>
          <p className="flex items-center gap-1.5">
            Made with <span className="text-rose-400">♥</span> for clean interfaces
          </p>
        </div>
      </footer>

      {/* ---------- Modal ---------- */}
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Subscribe to Aurora"
        footer={
          <>
            <Button variant="ghost" onClick={() => setModalOpen(false)}>Maybe later</Button>
            <Button onClick={() => { setModalOpen(false); toast({ title: "Subscribed 🎉", description: "You're on the list.", variant: "success" }); }}>
              Subscribe
            </Button>
          </>
        }>
        <p>Get notified when new glass components drop. No spam — just tasteful UI, occasionally.</p>
        <div className="mt-4">
          <Input placeholder="you@example.com" icon={<Mail width={16} height={16} />} />
        </div>
      </Modal>
    </div>
  );
}
