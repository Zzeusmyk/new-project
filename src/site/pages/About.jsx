import Section from "../Section";
import CTA from "../CTA";
import Card, { CardHeader } from "../../components/Card";
import Avatar from "../../components/Avatar";
import Badge from "../../components/Badge";
import { Shield, Bolt, Palette, Sparkle } from "../../components/Icons";

const VALUES = [
  { icon: <Sparkle width={20} height={20} />, title: "Craft over volume", body: "We take fewer projects so each one gets our full attention and care." },
  { icon: <Bolt width={20} height={20} />, title: "Momentum matters", body: "We ship in small increments — progress you can see and feel every week." },
  { icon: <Shield width={20} height={20} />, title: "Honest partnership", body: "Transparent timelines, clear pricing, and no surprises. Ever." },
  { icon: <Palette width={20} height={20} />, title: "Design-led", body: "Beautiful and usable aren't a trade-off — they're the whole point." },
];

const TEAM = [
  { name: "Maya Chen", role: "Founder & CEO", img: 47 },
  { name: "Daniel Reyes", role: "Head of Design", img: 13 },
  { name: "Priya Nair", role: "Lead Engineer", img: 31 },
  { name: "Tom Becker", role: "Product Strategy", img: 52 },
  { name: "Sara Lind", role: "Brand Designer", img: 24 },
  { name: "Owen Park", role: "Mobile Lead", img: 68 },
];

const STATS = [
  { value: "8 yrs", label: "Building products" },
  { value: "120+", label: "Projects shipped" },
  { value: "18", label: "Team members" },
  { value: "4.9/5", label: "Client rating" },
];

export default function About() {
  return (
    <>
      <Section eyebrow="About us" title="A small studio with a big obsession for craft" subtitle="We're a remote-first team of designers and engineers who believe great software is a competitive advantage." center />

      {/* Story */}
      <section className="pb-8">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2">
          <div className="glass glass-edge overflow-hidden rounded-glass">
            <img src="https://picsum.photos/seed/studio/800/600" alt="Our studio" loading="lazy" className="aspect-[4/3] w-full object-cover" />
          </div>
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-content sm:text-3xl">Our story</h2>
            <p className="mt-4 text-content/60 leading-relaxed">
              Aurora Studio started in 2018 with a simple belief: that the best
              products come from tight collaboration between design and engineering —
              not handoffs between silos.
            </p>
            <p className="mt-4 text-content/60 leading-relaxed">
              Today we're a distributed team across three continents, helping
              startups and enterprises ship software their users genuinely love.
              We measure success by the outcomes we create, not the hours we bill.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <Badge tone="teal" dot>Remote-first</Badge>
              <Badge tone="aurora">Design-led</Badge>
              <Badge tone="fuchsia">Outcome-driven</Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <Section eyebrow="Our values" title="What we stand for">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v) => (
            <Card key={v.title} interactive>
              <CardHeader icon={v.icon} title={v.title} />
              <p className="text-sm leading-relaxed text-content/55">{v.body}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* Stats band */}
      <section className="border-y border-edge/8">
        <div className="mx-auto grid max-w-7xl grid-cols-2 px-5 sm:px-8 lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="px-2 py-10 text-center">
              <p className="text-3xl font-bold tracking-tight text-content sm:text-4xl">{s.value}</p>
              <p className="mt-1 text-sm text-content/50">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team */}
      <Section eyebrow="The team" title="The people behind the work" center>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TEAM.map((m) => (
            <Card key={m.name} hover={false} className="flex items-center gap-4">
              <Avatar src={`https://i.pravatar.cc/100?img=${m.img}`} name={m.name} size="lg" status="online" />
              <div>
                <p className="font-semibold text-content">{m.name}</p>
                <p className="text-sm text-content/50">{m.role}</p>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <CTA title="Like how we think? Let's talk." />
    </>
  );
}
