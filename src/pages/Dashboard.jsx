import { useState } from "react";
import Card, { CardHeader } from "../components/Card";
import Badge from "../components/Badge";
import Button from "../components/Button";
import Tabs from "../components/Tabs";
import Table from "../components/Table";
import Progress from "../components/Progress";
import Avatar, { AvatarGroup } from "../components/Avatar";
import Dropdown from "../components/Dropdown";
import { AreaChart, BarChart } from "../components/Chart";
import { Bolt, Layers, Shield, Palette, Arrow } from "../components/Icons";

const SERIES = {
  "7d": [12, 18, 14, 22, 19, 28, 26],
  "30d": [10, 14, 13, 17, 16, 21, 19, 24, 22, 27, 25, 31, 29, 34],
  "90d": [8, 11, 10, 14, 13, 12, 16, 19, 17, 23, 21, 26, 24, 30, 28, 33, 31, 38],
};

const STATS = [
  { label: "Revenue", value: "$48.2k", delta: "+12.4%", tone: "success", icon: <Bolt width={18} height={18} />, spark: [8, 10, 9, 13, 12, 16, 18] },
  { label: "Active users", value: "8,914", delta: "+5.1%", tone: "success", icon: <Layers width={18} height={18} />, spark: [20, 18, 22, 19, 24, 23, 28] },
  { label: "Orders", value: "1,203", delta: "-2.3%", tone: "danger", icon: <Palette width={18} height={18} />, spark: [30, 28, 31, 27, 25, 26, 24] },
  { label: "Conversion", value: "3.6%", delta: "+0.8%", tone: "success", icon: <Shield width={18} height={18} />, spark: [2, 3, 2.5, 3.1, 3.3, 3.4, 3.6] },
];

const CATEGORIES = [
  { label: "Mon", value: 32 }, { label: "Tue", value: 48 }, { label: "Wed", value: 41 },
  { label: "Thu", value: 64 }, { label: "Fri", value: 58 }, { label: "Sat", value: 72 }, { label: "Sun", value: 50 },
];

const TX = [
  { id: 1, name: "Ada Lovelace", img: 12, plan: "Pro", amount: 129, status: "paid" },
  { id: 2, name: "Grace Hopper", img: 32, plan: "Team", amount: 499, status: "paid" },
  { id: 3, name: "Alan Turing", img: 5, plan: "Pro", amount: 129, status: "pending" },
  { id: 4, name: "Katherine Johnson", img: 45, plan: "Starter", amount: 29, status: "failed" },
  { id: 5, name: "Linus Torvalds", img: 60, plan: "Team", amount: 499, status: "paid" },
];

const STATUS_TONE = { paid: "success", pending: "warning", failed: "danger" };

function Sparkline({ data }) {
  const max = Math.max(...data), min = Math.min(...data), range = max - min || 1;
  const pts = data.map((v, i) => `${(i / (data.length - 1)) * 100},${28 - ((v - min) / range) * 24 - 2}`).join(" ");
  return (
    <svg viewBox="0 0 100 28" preserveAspectRatio="none" className="h-7 w-20">
      <polyline points={pts} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export default function Dashboard() {
  const [range, setRange] = useState("7d");

  return (
    <div className="space-y-6 py-10">
      {/* Page header */}
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-content">Overview</h1>
          <p className="mt-1 text-sm text-content/50">Welcome back — here's how things look today.</p>
        </div>
        <div className="flex items-center gap-3">
          <AvatarGroup max={3}>
            {[12, 32, 5, 45, 60].map((n) => (
              <Avatar key={n} src={`https://i.pravatar.cc/100?img=${n}`} name={`U${n}`} size="sm" />
            ))}
          </AvatarGroup>
          <Dropdown
            align="right"
            trigger={<Button size="sm" variant="outline" icon={<Arrow width={15} height={15} />}>Export</Button>}
            items={[{ label: "Download CSV" }, { label: "Download PDF" }, { divider: true }, { label: "Schedule report" }]}
          />
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {STATS.map((s, i) => (
          <Card key={s.label} className="animate-fade-up" style={{ animationDelay: `${i * 70}ms` }}>
            <div className="flex items-center justify-between">
              <div className="grid size-9 place-items-center rounded-xl bg-surface/5 border border-edge/10 text-aurora-300">
                {s.icon}
              </div>
              <Badge tone={s.tone}>{s.delta}</Badge>
            </div>
            <p className="mt-4 text-2xl font-bold tracking-tight text-content tabular-nums">{s.value}</p>
            <div className="mt-1 flex items-center justify-between">
              <p className="text-sm text-content/45">{s.label}</p>
              <span className={s.tone === "danger" ? "text-rose-400" : "text-teal-400"}>
                <Sparkline data={s.spark} />
              </span>
            </div>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid gap-5 lg:grid-cols-3">
        <Card hover={false} className="lg:col-span-2">
          <CardHeader
            title="Revenue"
            subtitle="Trend over the selected range"
            action={
              <Tabs
                tabs={[{ value: "7d", label: "7D" }, { value: "30d", label: "30D" }, { value: "90d", label: "90D" }]}
                value={range}
                onChange={setRange}
              />
            }
          />
          <AreaChart data={SERIES[range]} height={180} />
        </Card>
        <Card hover={false}>
          <CardHeader title="Traffic" subtitle="Visits this week" />
          <BarChart data={CATEGORIES} />
        </Card>
      </div>

      {/* Transactions + goals */}
      <div className="grid gap-5 lg:grid-cols-3">
        <Card hover={false} className="lg:col-span-2">
          <CardHeader title="Recent transactions" subtitle="Latest 5 payments" action={<Button size="sm" variant="ghost">View all</Button>} />
          <Table
            getRowKey={(r) => r.id}
            data={TX}
            columns={[
              {
                key: "name",
                header: "Customer",
                render: (r) => (
                  <div className="flex items-center gap-3">
                    <Avatar src={`https://i.pravatar.cc/100?img=${r.img}`} name={r.name} size="sm" />
                    <span className="font-medium text-content">{r.name}</span>
                  </div>
                ),
              },
              { key: "plan", header: "Plan", render: (r) => <Badge tone="aurora">{r.plan}</Badge> },
              { key: "status", header: "Status", render: (r) => <Badge tone={STATUS_TONE[r.status]}>{r.status}</Badge> },
              { key: "amount", header: "Amount", align: "right", render: (r) => `$${r.amount}` },
            ]}
          />
        </Card>
        <Card hover={false}>
          <CardHeader title="Monthly goals" subtitle="Q2 targets" />
          <div className="space-y-5">
            <Progress value={82} label="Revenue target" />
            <Progress value={64} label="New signups" />
            <Progress value={47} label="Support SLA" />
            <Progress value={91} label="Uptime" />
          </div>
          <div className="mt-6 rounded-xl border border-edge/10 bg-surface/[0.04] p-4">
            <p className="text-sm font-medium text-content">On track 🎯</p>
            <p className="mt-1 text-sm text-content/50">3 of 4 goals are ahead of schedule this quarter.</p>
          </div>
        </Card>
      </div>
    </div>
  );
}
