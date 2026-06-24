import { cn } from "../lib/cn";
import Badge from "../components/Badge";

/* Shared section wrapper with an eyebrow badge + heading. */
export default function Section({ id, eyebrow, title, subtitle, center, children, className }) {
  return (
    <section id={id} className={cn("py-16 sm:py-24", className)}>
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {(eyebrow || title || subtitle) && (
          <div className={cn("mb-12 max-w-2xl", center && "mx-auto text-center")}>
            {eyebrow && (
              <Badge tone="aurora" className="mb-4">{eyebrow}</Badge>
            )}
            {title && (
              <h2 className="text-3xl font-bold tracking-tight text-content sm:text-4xl">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-4 text-base leading-relaxed text-content/55 sm:text-lg">
                {subtitle}
              </p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
