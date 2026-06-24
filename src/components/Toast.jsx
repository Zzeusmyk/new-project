import { createContext, useCallback, useContext, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { cn } from "../lib/cn";

const ToastContext = createContext({ toast: () => {} });
export const useToast = () => useContext(ToastContext);

const ICONS = {
  success: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
  ),
  error: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="m15 9-6 6M9 9l6 6" /></svg>
  ),
  info: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M12 16v-4M12 8h.01" /></svg>
  ),
};

const ACCENT = {
  success: "text-emerald-400",
  error: "text-rose-400",
  info: "text-aurora-300",
};

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const idRef = useRef(0);

  const remove = useCallback((id) => {
    setToasts((t) => t.filter((x) => x.id !== id));
  }, []);

  const toast = useCallback(
    ({ title, description, variant = "info", duration = 4000 }) => {
      const id = ++idRef.current;
      setToasts((t) => [...t, { id, title, description, variant }]);
      if (duration) setTimeout(() => remove(id), duration);
      return id;
    },
    [remove]
  );

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      {createPortal(
        <div className="pointer-events-none fixed bottom-5 right-5 z-[60] flex w-full max-w-sm flex-col gap-3">
          {toasts.map((t) => (
            <div
              key={t.id}
              className="glass glass-edge pointer-events-auto flex items-start gap-3 rounded-2xl p-4 shadow-2xl animate-slide-in"
            >
              <span className={cn("mt-0.5 shrink-0", ACCENT[t.variant])}>
                {ICONS[t.variant]}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-content">{t.title}</p>
                {t.description && (
                  <p className="mt-0.5 text-sm text-content/55">{t.description}</p>
                )}
              </div>
              <button
                onClick={() => remove(t.id)}
                aria-label="Dismiss"
                className="grid size-6 shrink-0 place-items-center rounded-md text-content/40 transition hover:bg-surface/10 hover:text-content"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M18 6 6 18M6 6l12 12" /></svg>
              </button>
            </div>
          ))}
        </div>,
        document.body
      )}
    </ToastContext.Provider>
  );
}
