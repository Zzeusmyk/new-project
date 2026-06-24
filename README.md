# Aurora · Glass UI

A dark/light **glassmorphism design system** built with **Vite + React + Tailwind v4** — translucent surfaces, soft glows, semantic theming, and motion that respects user preferences. Zero runtime UI dependencies.

![tech](https://img.shields.io/badge/React-18-61dafb) ![tech](https://img.shields.io/badge/Tailwind-v4-38bdf8) ![tech](https://img.shields.io/badge/Vite-6-646cff)

## Quick start

```bash
npm install
npm run dev      # start dev server (http://localhost:5173)
npm run build    # production build
npm run preview  # preview the build
```

## Highlights

- 🎨 **Light & dark themes** driven by semantic tokens — every component flips automatically, persisted to `localStorage`.
- 🧩 **17 components** + 3 hooks, all accessible (focus rings, ARIA, keyboard) and `prefers-reduced-motion`-aware.
- 🌐 **Real-data ready** — `useFetch` hook with loading/error/retry, demoed against a live REST API.
- 📊 **Dependency-free charts** — area & bar charts in pure SVG/CSS.
- 📋 **Copy-paste friendly** — `CodeBlock` with one-click copy.
- 🖥️ **Two demos** — a component gallery and a full dashboard, toggled in the header.

## Architecture

```
src/
├── index.css            # Tailwind v4 @theme tokens + glass utilities + animations
├── lib/
│   ├── cn.js            # className joiner
│   ├── theme.jsx        # ThemeProvider + useTheme
│   ├── useFetch.js      # data fetching hook
│   └── useForm.js       # form state + validation hook
├── components/          # the design system (barrel-exported via index.js)
├── pages/
│   └── Dashboard.jsx    # sample dashboard assembling the components
└── App.jsx              # component gallery + view switcher
```

### Theming

Colors resolve through runtime CSS variables that flip per `[data-theme]`, so utilities like
`text-content/55`, `bg-surface/[0.04]` and `border-edge/10` are theme-aware with no `dark:` variants:

```css
:root, [data-theme="dark"]  { --c-content: 241 243 255; --c-surface: 255 255 255; }
[data-theme="light"]        { --c-content: 23 26 45;   --c-surface: 18 20 38;   }
```

## Usage

```jsx
import { ThemeProvider } from "@/lib/theme";
import { ToastProvider } from "@/components";
import { Button, Card, Modal, useToast, useForm } from "@/components";

function App() {
  const { toast } = useToast();
  return (
    <Button onClick={() => toast({ title: "Saved", variant: "success" })}>
      Save
    </Button>
  );
}

// Wrap your tree once:
<ThemeProvider>
  <ToastProvider>
    <App />
  </ToastProvider>
</ThemeProvider>
```

## Components

| Component | Notes |
|---|---|
| `Button` | 5 variants, 3 sizes, loading state, icons |
| `Card` / `CardHeader` | glass surface with hover lift |
| `Input` | label, icon, hint & error states |
| `Badge` | 7 tones, optional pulse dot |
| `Toggle` | accessible `role="switch"` |
| `Slider` | custom gradient track + thumb |
| `Tabs` | animated active pill |
| `Dropdown` | menu, dividers, click-outside / Esc |
| `Tooltip` | 4 positions, hover & focus |
| `Modal` | portal, focus-aware, Esc to close |
| `Toast` | provider + `useToast()`, auto-dismiss |
| `Accordion` | smooth grid-row reveal |
| `Avatar` / `AvatarGroup` | image, initials fallback, status |
| `Progress` | gradient bar with shimmer |
| `Table` | column config with custom renderers |
| `AreaChart` / `BarChart` | pure SVG/CSS |
| `CodeBlock` | syntax panel with copy button |
| `ThemeToggle` | animated sun/moon |

## Hooks

- `useTheme()` — `{ theme, toggle, setTheme }`
- `useToast()` — `toast({ title, description, variant, duration })`
- `useFetch(url, { auto, transform })` — `{ data, loading, error, refetch }`
- `useForm(initial, validators)` — values, errors, blur/submit validation

---

Made with ♥ for clean interfaces.
