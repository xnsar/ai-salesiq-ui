import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { getDashboard } from "@/lib/api";
import {
  ArrowRight,
  LayoutDashboard,
  LineChart,
  Sparkles,
  FileText,
  Upload,
  ShieldCheck,
  Zap,
} from "lucide-react";

import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  component: Home,
});

const features = [
  {
    title: "Dashboard",
    to: "/dashboard",
    icon: LayoutDashboard,
    desc: "Real-time KPIs across revenue, orders, customers, and profit — with trendlines and comparisons.",
    accent: "chart-1",
  },
  {
    title: "Analytics",
    to: "/analytics",
    icon: LineChart,
    desc: "Salesperson leaderboards, payment methods, category profit, region breakdowns, and forecasts.",
    accent: "chart-3",
  },
  {
    title: "AI Insights",
    to: "/ai-insights",
    icon: Sparkles,
    desc: "Gemini-powered summaries and recommendations from your live sales data in seconds.",
    accent: "chart-2",
  },
  {
    title: "Reports",
    to: "/reports",
    icon: FileText,
    desc: "One-click export to CSV, Excel, or PDF. Ship polished reports to stakeholders.",
    accent: "chart-4",
  },
] as const;

function Home() {

  const [dashboard, setDashboard] = useState<any>(null);

  useEffect(() => {
    getDashboard().then(setDashboard);
  }, []);

  if (!dashboard) {
    return (
      <AppShell title="Home" subtitle="Welcome to AI SalesIQ">
        <div className="p-10 text-white">Loading...</div>
      </AppShell>
    );
  }
  return (
    <AppShell title="Home" subtitle="Welcome to AI SalesIQ">
      <div className="mx-auto max-w-6xl">
        {/* Hero */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-3xl border border-border/60 bg-card/40 p-8 shadow-[var(--shadow-card)] backdrop-blur-xl md:p-14"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 opacity-70"
            style={{
              background:
                "radial-gradient(60% 80% at 15% 10%, oklch(0.63 0.19 258 / 0.35), transparent 60%), radial-gradient(50% 60% at 90% 0%, oklch(0.55 0.24 295 / 0.28), transparent 60%)",
            }}
          />
          <div className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/60 px-3 py-1 text-xs text-muted-foreground backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-success" />
            Powered by Google Gemini
          </div>
          <h1 className="mt-5 max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
            Turn your sales data into <span className="gradient-text">decisions</span>, not
            spreadsheets.
          </h1>
          <p className="mt-5 max-w-2xl text-base text-muted-foreground md:text-lg">
            AI SalesIQ is a modern business intelligence platform that unifies revenue,
            customers, and forecasts — with AI-generated insights on top of your live data.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button
              asChild
              className="h-11 rounded-xl bg-[image:var(--gradient-primary)] px-5 text-white shadow-[var(--shadow-glow)] hover:opacity-95"
            >
              <Link to="/dashboard">
                <Upload className="h-4 w-4" /> Upload sales data
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-11 rounded-xl border-border/70 bg-card/50 px-5 backdrop-blur hover:bg-card"
            >
              <Link to="/dashboard">
                Open dashboard <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 border-t border-border/60 pt-6 md:grid-cols-4">
            {[
  {
    k: `$${(dashboard.revenue / 1000000).toFixed(2)}M`,
    v: "Revenue tracked",
  },
  {
    k: dashboard.orders.toLocaleString(),
    v: "Orders analyzed",
  },
  {
    k: dashboard.customers.toLocaleString(),
    v: "Customers profiled",
  },
  {
    k: `$${(dashboard.profit / 1000000).toFixed(2)}M`,
    v: "Total Profit",
  },
].map((s) => (
  <div key={s.v}>
    <div className="font-display text-2xl font-bold tracking-tight">
      {s.k}
    </div>
    <div className="text-xs text-muted-foreground">
      {s.v}
    </div>
  </div>
))}
          </div>
        </motion.section>

        {/* Feature cards */}
        <section className="mt-10">
          <div className="mb-5 flex items-end justify-between">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight">
                Everything you need, in one workspace
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Four surfaces, one source of truth.
              </p>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * i, duration: 0.35 }}
              >
                <Link
                  to={f.to}
                  className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border/60 bg-card/70 p-5 shadow-[var(--shadow-card)] backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:border-border hover:shadow-[0_20px_60px_-20px_oklch(0_0_0_/_0.6)]"
                >
                  <div
                    aria-hidden
                    className="absolute inset-x-0 top-0 h-px opacity-70"
                    style={{
                      background: `linear-gradient(90deg, transparent, var(--color-${f.accent}), transparent)`,
                    }}
                  />
                  <div
                    className="grid h-11 w-11 place-items-center rounded-xl border border-border/60 bg-background/40"
                    style={{ color: `var(--color-${f.accent})` }}
                  >
                    <f.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold tracking-tight">
                    {f.title}
                  </h3>
                  <p className="mt-1.5 flex-1 text-sm text-muted-foreground">{f.desc}</p>
                  <div className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-primary opacity-0 transition group-hover:opacity-100">
                    Explore <ArrowRight className="h-3 w-3" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Trust strip */}
        <section className="mt-10 grid gap-4 md:grid-cols-3">
          {[
            { icon: Zap, title: "Sub-second queries", desc: "Optimized SQLite + Pandas pipeline for instant analytics." },
            { icon: ShieldCheck, title: "Your data stays yours", desc: "Local-first storage, exported only when you export." },
            { icon: Sparkles, title: "AI that explains itself", desc: "Every insight cites the metric and window it came from." },
          ].map((t) => (
            <div
              key={t.title}
              className="rounded-2xl border border-border/60 bg-card/50 p-5 backdrop-blur-xl"
            >
              <t.icon className="h-4 w-4 text-primary" />
              <h3 className="mt-3 text-sm font-semibold">{t.title}</h3>
              <p className="mt-1 text-xs text-muted-foreground">{t.desc}</p>
            </div>
          ))}
        </section>
      </div>
    </AppShell>
  );
}
