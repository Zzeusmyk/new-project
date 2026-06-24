import { Link } from "react-router-dom";
import Button from "../components/Button";
import { Arrow } from "../components/Icons";

export default function CTA({
  title = "Let's build something remarkable.",
  subtitle = "Tell us about your project — we'll get back within one business day.",
}) {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="glass glass-edge relative overflow-hidden rounded-glass px-8 py-14 text-center sm:px-16">
          {/* glow accents */}
          <div className="pointer-events-none absolute -left-20 -top-20 size-64 rounded-full bg-aurora-500/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -right-16 size-64 rounded-full bg-teal-400/20 blur-3xl" />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight text-content sm:text-4xl">
              {title}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-content/55 sm:text-lg">{subtitle}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link to="/contact">
                <Button size="lg" icon={<Arrow width={18} height={18} />}>Start a project</Button>
              </Link>
              <Link to="/work">
                <Button size="lg" variant="glass">See our work</Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
