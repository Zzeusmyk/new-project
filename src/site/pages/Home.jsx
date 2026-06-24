import { Link } from "react-router-dom";
import Section from "../Section";
import CTA from "../CTA";
import Button from "../../components/Button";
import Card, { CardHeader } from "../../components/Card";
import Badge from "../../components/Badge";
import Avatar from "../../components/Avatar";
import { Sparkle, Arrow, Palette, Layers, Bolt, Shield } from "../../components/Icons";

const STATS = [
  { value: "120+", label: "Products shipped" },
  { value: "45", label: "Happy clients" },
  { value: "9", label: "Design awards" },
  { value: "8 yrs", label: "In business" },
];

const SERVICES = [
  { icon: <Palette width={20} height={20} />, title: "Product Design", body: "Research, UX and pixel-perfect UI that users love." },
  { icon: <Layers width={20} height={20} />, title: "Web Development", body: "Fast, accessible, scalable front-ends and APIs." },
  { icon: <Bolt width={20} height={20} />, title: "Brand Identity", body: "Distinctive visual systems that scale across touchpoints." },
];

const WORK = [
  { slug: "fintech", title: "Lumen — fintech app", tag: "Product Design", seed: "lumen" },
  { slug: "saas", title: "Orbit — SaaS platform", tag: "Web Development", seed: "orbit" },
  { slug: "brand", title: "Pulse — brand identity", tag: "Branding", seed: "pulse" },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-32">
          <Badge tone="teal" dot className="mb-6 animate-fade-up">Now booking Q3 2026 projects</Badge>
          <h1 className="max-w-4xl animate-fade-up text-4xl font-bold leading-[1.05] tracking-tight text-content sm:text-6xl lg:text-7xl" style={{ animationDelay: "60ms" }}>
            We craft digital products that feel like <span className="text-aurora">magic</span>.
          </h1>
          <p className="mt-6 max-w-xl animate-fade-up text-lg leading-relaxed text-content/55" style={{ animationDelay: "120ms" }}>
            Aurora Studio is a design &amp; engineering team helping ambitious
            companies launch beautiful, high-performing software.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3 animate-fade-up" style={{ animationDelay: "180ms" }}>
            <Link to="/contact"><Button size="lg" icon={<Arrow width={18} height={18} />}>Start a project</Button></Link>
            <Link to="/work"><Button size="lg" variant="glass">View our work</Button></Link>
          </div>

          {/* Trust row */}
          <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-3 animate-fade-up" style={{ animationDelay: "240ms" }}>
            <div className="flex -space-x-3">
              {[12, 32, 5, 45].map((n) => (
                <Avatar key={n} src={`https://i.pravatar.cc/100?img=${n}`} name={`C${n}`} size="sm" className="ring-2 ring-[rgb(var(--c-bg))] rounded-full" />
              ))}
            </div>
            <p className="text-sm text-content/50">Trusted by 45+ teams from startups to enterprises</p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-edge/8">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px px-5 sm:px-8 lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="px-2 py-10 text-center">
              <p className="text-3xl font-bold tracking-tight text-content sm:text-4xl">{s.value}</p>
              <p className="mt-1 text-sm text-content/50">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services preview */}
      <Section
        eyebrow="What we do"
        title="Design and engineering under one roof"
        subtitle="From strategy to launch, we cover every stage of building a great product."
      >
        <div className="grid gap-5 sm:grid-cols-3">
          {SERVICES.map((s) => (
            <Card key={s.title} interactive>
              <CardHeader icon={s.icon} title={s.title} />
              <p className="text-sm leading-relaxed text-content/55">{s.body}</p>
            </Card>
          ))}
        </div>
        <div className="mt-8">
          <Link to="/services" className="inline-flex items-center gap-1.5 text-sm font-medium text-aurora-300 hover:text-aurora-200">
            Explore all services <Arrow width={15} height={15} />
          </Link>
        </div>
      </Section>

      {/* Featured work */}
      <Section
        eyebrow="Selected work"
        title="Recent projects we're proud of"
        className="pt-0"
      >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WORK.map((w) => (
            <Link key={w.slug} to="/work" className="group">
              <div className="glass glass-edge overflow-hidden rounded-glass transition-all duration-300 hover:-translate-y-1 hover:border-edge/20">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={`https://picsum.photos/seed/${w.seed}/640/480`}
                    alt={w.title}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-center justify-between gap-3 p-5">
                  <div>
                    <Badge tone="aurora" className="mb-2">{w.tag}</Badge>
                    <p className="font-semibold text-content">{w.title}</p>
                  </div>
                  <Arrow width={18} height={18} className="text-content/40 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* Testimonial */}
      <Section className="pt-0">
        <Card hover={false} className="mx-auto max-w-3xl text-center">
          <div className="mb-4 flex justify-center text-aurora-300"><Sparkle width={28} height={28} /></div>
          <p className="text-xl font-medium leading-relaxed text-content sm:text-2xl">
            “Aurora Studio shipped our app in half the time we expected — and it's
            the best-looking product in our category. They feel like part of our team.”
          </p>
          <div className="mt-6 flex items-center justify-center gap-3">
            <Avatar src="https://i.pravatar.cc/100?img=47" name="Maya Chen" />
            <div className="text-left">
              <p className="text-sm font-semibold text-content">Maya Chen</p>
              <p className="text-sm text-content/50">CPO, Lumen</p>
            </div>
          </div>
        </Card>
      </Section>

      <CTA />
    </>
  );
}
