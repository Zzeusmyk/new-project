import { useState } from "react";
import Section from "../Section";
import CTA from "../CTA";
import Tabs from "../../components/Tabs";
import Badge from "../../components/Badge";
import { Arrow } from "../../components/Icons";

const PROJECTS = [
  { title: "Lumen", blurb: "A fintech app that makes budgeting feel effortless.", category: "design", tag: "Product Design", seed: "lumen", metric: "+38% retention" },
  { title: "Orbit", blurb: "A SaaS analytics platform rebuilt for speed.", category: "web", tag: "Web Development", seed: "orbit", metric: "2.1s → 0.4s load" },
  { title: "Pulse", blurb: "A bold brand identity for a health startup.", category: "brand", tag: "Branding", seed: "pulse", metric: "3x brand recall" },
  { title: "Nimbus", blurb: "A weather app with a delightful, glanceable UI.", category: "design", tag: "Mobile App", seed: "nimbus", metric: "4.9★ App Store" },
  { title: "Vertex", blurb: "A developer platform with world-class docs.", category: "web", tag: "Web Development", seed: "vertex", metric: "+120% signups" },
  { title: "Halo", blurb: "A unified design system for an enterprise suite.", category: "design", tag: "Design System", seed: "halo", metric: "60% faster builds" },
];

const FILTERS = [
  { value: "all", label: "All" },
  { value: "design", label: "Design" },
  { value: "web", label: "Web" },
  { value: "brand", label: "Branding" },
];

export default function Work() {
  const [filter, setFilter] = useState("all");
  const shown = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <>
      <Section eyebrow="Our work" title="Products we've helped bring to life" subtitle="A selection of recent projects across design, engineering and brand." center />

      <section className="pb-8">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-8 flex justify-center">
            <Tabs tabs={FILTERS} value={filter} onChange={setFilter} />
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((p) => (
              <a key={p.title} href="#" className="group">
                <div className="glass glass-edge overflow-hidden rounded-glass transition-all duration-300 hover:-translate-y-1 hover:border-edge/20">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={`https://picsum.photos/seed/${p.seed}/640/480`}
                      alt={p.title}
                      loading="lazy"
                      className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <Badge tone="aurora" className="absolute left-3 top-3">{p.tag}</Badge>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="text-lg font-semibold text-content">{p.title}</h3>
                      <Arrow width={18} height={18} className="text-content/40 transition-transform group-hover:translate-x-1" />
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-content/55">{p.blurb}</p>
                    <Badge tone="teal" className="mt-4">{p.metric}</Badge>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <CTA title="Want to be our next case study?" />
    </>
  );
}
