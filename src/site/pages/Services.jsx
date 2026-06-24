import Section from "../Section";
import CTA from "../CTA";
import Card, { CardHeader } from "../../components/Card";
import Badge from "../../components/Badge";
import Accordion from "../../components/Accordion";
import Button from "../../components/Button";
import { Link } from "react-router-dom";
import { Palette, Layers, Bolt, Shield, Sparkle, Search } from "../../components/Icons";

const SERVICES = [
  { icon: <Palette width={20} height={20} />, title: "Product Design", body: "End-to-end UX/UI — research, wireframes, prototypes and polished interfaces.", tags: ["Figma", "Design systems", "Prototyping"] },
  { icon: <Layers width={20} height={20} />, title: "Web Development", body: "Production React/Next.js front-ends with accessible, performant components.", tags: ["React", "TypeScript", "Tailwind"] },
  { icon: <Bolt width={20} height={20} />, title: "Brand Identity", body: "Logo, typography, color and guidelines that make you unmistakable.", tags: ["Logo", "Guidelines", "Motion"] },
  { icon: <Shield width={20} height={20} />, title: "Mobile Apps", body: "Native-feeling iOS & Android apps built with React Native.", tags: ["iOS", "Android", "RN"] },
  { icon: <Search width={20} height={20} />, title: "Product Strategy", body: "Discovery workshops, roadmaps and metrics that align teams.", tags: ["Workshops", "Roadmap", "Analytics"] },
  { icon: <Sparkle width={20} height={20} />, title: "AI Integration", body: "Thoughtful AI features — assistants, search and automation that ship.", tags: ["LLMs", "RAG", "Agents"] },
];

const PROCESS = [
  { step: "01", title: "Discover", body: "We dig into your goals, users and constraints to define what success looks like." },
  { step: "02", title: "Design", body: "Rapid prototypes and tight feedback loops turn ideas into validated flows." },
  { step: "03", title: "Build", body: "We ship production code in weekly increments — you see progress constantly." },
  { step: "04", title: "Launch", body: "We deploy, measure, and iterate so your product keeps getting better." },
];

const TIERS = [
  { name: "Sprint", price: "$6k", period: "/week", desc: "A focused team for a fixed-scope sprint.", features: ["1 designer + 1 engineer", "Weekly deliverables", "Async + weekly calls"], popular: false },
  { name: "Squad", price: "$18k", period: "/month", desc: "A full product squad, dedicated to you.", features: ["2 designers + 2 engineers", "Dedicated PM", "Slack access", "Bi-weekly demos"], popular: true },
  { name: "Enterprise", price: "Custom", period: "", desc: "Scaled teams with SLAs and security reviews.", features: ["Multiple squads", "SLA & security review", "On-site workshops"], popular: false },
];

const FAQ = [
  { title: "How long does a typical project take?", content: "Most engagements run 6–12 weeks. We work in weekly sprints so you see value from week one." },
  { title: "Do you work with early-stage startups?", content: "Absolutely. We've helped many startups go from idea to launch — and several to funding." },
  { title: "Can you join an existing team?", content: "Yes. We frequently embed alongside in-house teams to add design and engineering capacity." },
  { title: "What's your tech stack?", content: "Primarily React, Next.js, TypeScript and Tailwind on the front-end, with Node or serverless back-ends." },
];

export default function Services() {
  return (
    <>
      <Section eyebrow="Services" title="Everything you need to ship great software" subtitle="A multidisciplinary team that plugs into your business at any stage." center />

      {/* Services grid */}
      <section className="pb-8">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s) => (
              <Card key={s.title} interactive>
                <CardHeader icon={s.icon} title={s.title} />
                <p className="text-sm leading-relaxed text-content/55">{s.body}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {s.tags.map((t) => <Badge key={t}>{t}</Badge>)}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <Section eyebrow="How we work" title="A proven, transparent process">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((p) => (
            <Card key={p.step} hover={false}>
              <p className="text-aurora text-4xl font-bold">{p.step}</p>
              <h3 className="mt-3 font-semibold text-content">{p.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-content/55">{p.body}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* Pricing */}
      <Section eyebrow="Engagements" title="Flexible ways to work together" center className="pt-0">
        <div className="grid gap-5 lg:grid-cols-3">
          {TIERS.map((t) => (
            <Card key={t.name} hover={false} className={t.popular ? "glow ring-1 ring-aurora-400/40" : ""}>
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-content">{t.name}</h3>
                {t.popular && <Badge tone="aurora">Most popular</Badge>}
              </div>
              <p className="mt-4">
                <span className="text-3xl font-bold tracking-tight text-content">{t.price}</span>
                <span className="text-sm text-content/50">{t.period}</span>
              </p>
              <p className="mt-2 text-sm text-content/55">{t.desc}</p>
              <ul className="mt-5 space-y-2.5">
                {t.features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-sm text-content/70">
                    <span className="text-teal-400">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <Link to="/contact" className="mt-6 block">
                <Button variant={t.popular ? "primary" : "outline"} className="w-full">Get started</Button>
              </Link>
            </Card>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section eyebrow="FAQ" title="Questions, answered" className="pt-0">
        <div className="mx-auto max-w-3xl">
          <Accordion items={FAQ} />
        </div>
      </Section>

      <CTA />
    </>
  );
}
