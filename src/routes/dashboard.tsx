import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { getDashboard } from "@/lib/api";
import {
  Boxes,
  CalendarDays,
  ChevronDown,
  CircleDollarSign,
  Download,
  Filter,
  Package,
  ShoppingCart,
  Trophy,
  TrendingUp,
  Users,
  Wallet,
} from "lucide-react";

import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { KpiCard } from "@/components/dashboard/kpi-card";
import { ChartCard } from "@/components/dashboard/chart-card";
import {
  CategoryDonut,
  CategoryLegend,
  MonthlySalesChart,
  RegionBarChart,
  TopProductsChart,
} from "@/components/dashboard/charts";
import {
  kpis,
  topCustomers,
  topProducts,
  recentOrders,
  formatCurrency,
  formatNumber,
} from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard — AI SalesIQ" },
      { name: "description", content: "Live sales KPIs, revenue trends, category breakdowns, and top performers in one modern dashboard." },
      { property: "og:title", content: "Dashboard — AI SalesIQ" },
      { property: "og:description", content: "Live sales KPIs, trends, and top performers." },
    ],
  }),
  component: DashboardPage,
});

const kpiIcons = {
  revenue: CircleDollarSign,
  orders: ShoppingCart,
  customers: Users,
  profit: Wallet,
} as const;

const kpiAccents: Record<string, "primary" | "accent" | "chart-3" | "chart-4"> = {
  revenue: "primary",
  orders: "accent",
  customers: "chart-3",
  profit: "chart-4",
};

function DashboardPage() {
  const [dashboard, setDashboard] = useState<any>(null);

useEffect(() => {
  getDashboard().then(setDashboard);
}, []);

if (!dashboard) {
  return <div className="p-10 text-white">Loading...</div>;
}
  return (
    <AppShell title="Sales Dashboard" subtitle="Overview of your revenue engine">
      {/* Filter bar */}
      <div className="mb-6 flex flex-wrap items-center gap-2">
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Filter className="h-3.5 w-3.5" /> Filters
        </div>
        {["2026", "All regions", "All categories"].map((f) => (
          <FilterPill key={f} label={f} />
        ))}
        <FilterPill label="Last 30 days" icon={CalendarDays} />
        <div className="ml-auto flex items-center gap-2">
          <Button
            variant="outline"
            className="h-9 rounded-lg border-border/60 bg-card/60 text-xs backdrop-blur"
          >
            <Download className="h-3.5 w-3.5" /> Export
          </Button>
        </div>
      </div>

      {/* KPIs */}
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
{[
  {
    key: "revenue",
    label: "Revenue",
    value: dashboard.revenue,
    format: "currency",
    delta: 0,
    spark: [40, 44, 52, 49, 58, 62, 68, 71],
  },
  {
    key: "orders",
    label: "Orders",
    value: dashboard.orders,
    format: "number",
    delta: 0,
    spark: [22, 28, 26, 30, 34, 33, 38, 42],
  },
  {
    key: "customers",
    label: "Customers",
    value: dashboard.customers,
    format: "number",
    delta: 0,
    spark: [10, 12, 13, 15, 14, 17, 19, 20],
  },
  {
    key: "profit",
    label: "Profit",
    value: dashboard.profit,
    format: "currency",
    delta: 0,
    spark: [30, 32, 29, 34, 33, 31, 36, 35],
  },
].map((k, i) => (
  <KpiCard
    key={k.key}
    index={i}
    label={k.label}
    value={
      k.format === "currency"
        ? formatCurrency(k.value)
        : formatNumber(k.value)
    }
    delta={k.delta}
    icon={kpiIcons[k.key as keyof typeof kpiIcons]}
    spark={k.spark}
    accent={kpiAccents[k.key]}
  />
))}
      </section>

      {/* Charts row 1 */}
      <section className="mt-6 grid gap-4 xl:grid-cols-3">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.4 }}
          className="xl:col-span-2"
        >
          <ChartCard
            title="Monthly Sales Trend"
            subtitle="Revenue and profit over the last 12 months"
            action={
              <div className="flex items-center gap-3 text-xs">
                <LegendDot color="var(--color-chart-1)" label="Revenue" />
                <LegendDot color="var(--color-chart-2)" label="Profit" />
              </div>
            }
          >
            <MonthlySalesChart />
          </ChartCard>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
        >
          <ChartCard title="Category Distribution" subtitle="Revenue share by category">
            <CategoryDonut />
            <CategoryLegend />
          </ChartCard>
        </motion.div>
      </section>

      {/* Charts row 2 */}
      <section className="mt-4 grid gap-4 lg:grid-cols-2">
        <ChartCard title="Region Sales" subtitle="Revenue by region">
          <RegionBarChart />
        </ChartCard>
        <ChartCard title="Top Products" subtitle="By revenue">
          <TopProductsChart />
        </ChartCard>
      </section>

      {/* Highlights */}
      <section className="mt-4 grid gap-4 md:grid-cols-3">
        <HighlightCard
          icon={Trophy}
          label="Top product"
          value="Nimbus Pro Headphones"
          meta="$168.4K • 1,284 units"
          accent="chart-1"
        />
        <HighlightCard
          icon={TrendingUp}
          label="Best region"
          value="North America"
          meta="$462K revenue • +14.2% MoM"
          accent="chart-2"
        />
        <HighlightCard
          icon={Boxes}
          label="Best category"
          value="Electronics"
          meta="$384K revenue • 30% of total"
          accent="chart-3"
        />
      </section>

      {/* Tables */}
      <section className="mt-6 grid gap-4 lg:grid-cols-2">
        <ChartCard title="Top 5 Customers" subtitle="By lifetime spend">
          <div className="-mx-2">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wider text-muted-foreground">
                  <th className="px-3 py-2 font-medium">Customer</th>
                  <th className="px-3 py-2 font-medium">Orders</th>
                  <th className="px-3 py-2 text-right font-medium">Spend</th>
                </tr>
              </thead>
              <tbody>
                {topCustomers.map((c, i) => (
                  <tr
                    key={c.email}
                    className={cn(
                      "border-t border-border/40",
                      i % 2 === 1 && "bg-background/30",
                    )}
                  >
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[image:var(--gradient-accent)] text-[10px] font-bold text-white">
                          {c.name.split(" ").map((s) => s[0]).slice(0, 2).join("")}
                        </div>
                        <div className="min-w-0">
                          <div className="truncate font-medium">{c.name}</div>
                          <div className="truncate text-xs text-muted-foreground">{c.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-3 tabular-nums text-muted-foreground">{c.orders}</td>
                    <td className="px-3 py-3 text-right font-semibold tabular-nums">
                      {formatCurrency(c.spend)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ChartCard>

        <ChartCard title="Top 5 Products" subtitle="By units sold">
          <div className="-mx-2">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wider text-muted-foreground">
                  <th className="px-3 py-2 font-medium">Product</th>
                  <th className="px-3 py-2 font-medium">Units</th>
                  <th className="px-3 py-2 text-right font-medium">Revenue</th>
                </tr>
              </thead>
              <tbody>
                {topProducts.map((p, i) => (
                  <tr
                    key={p.name}
                    className={cn(
                      "border-t border-border/40",
                      i % 2 === 1 && "bg-background/30",
                    )}
                  >
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-border/60 bg-background/40 text-primary">
                          <Package className="h-4 w-4" />
                        </div>
                        <div className="truncate font-medium">{p.name}</div>
                      </div>
                    </td>
                    <td className="px-3 py-3 tabular-nums text-muted-foreground">
                      {formatNumber(p.units)}
                    </td>
                    <td className="px-3 py-3 text-right font-semibold tabular-nums">
                      {formatCurrency(p.revenue)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ChartCard>
      </section>

      {/* Recent orders */}
      <section className="mt-4">
        <ChartCard title="Recent Orders" subtitle="Latest transactions across your storefront">
          <div className="-mx-2 overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wider text-muted-foreground">
                  <th className="px-3 py-2 font-medium">Order</th>
                  <th className="px-3 py-2 font-medium">Customer</th>
                  <th className="px-3 py-2 font-medium">Product</th>
                  <th className="px-3 py-2 font-medium">Status</th>
                  <th className="px-3 py-2 font-medium">Date</th>
                  <th className="px-3 py-2 text-right font-medium">Amount</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((o, i) => (
                  <tr
                    key={o.id}
                    className={cn(
                      "border-t border-border/40",
                      i % 2 === 1 && "bg-background/30",
                    )}
                  >
                    <td className="px-3 py-3 font-mono text-xs text-muted-foreground">
                      {o.id}
                    </td>
                    <td className="px-3 py-3 font-medium">{o.customer}</td>
                    <td className="px-3 py-3 text-muted-foreground">{o.product}</td>
                    <td className="px-3 py-3">
                      <StatusBadge status={o.status} />
                    </td>
                    <td className="px-3 py-3 text-muted-foreground">{o.date}</td>
                    <td className="px-3 py-3 text-right font-semibold tabular-nums">
                      {formatCurrency(o.amount)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ChartCard>
      </section>
    </AppShell>
  );
}

function FilterPill({ label, icon: Icon = ChevronDown }: { label: string; icon?: typeof ChevronDown }) {
  return (
    <button className="inline-flex items-center gap-1.5 rounded-lg border border-border/60 bg-card/60 px-3 py-1.5 text-xs text-foreground/90 backdrop-blur transition hover:border-border hover:bg-card">
      {label}
      <Icon className="h-3 w-3 text-muted-foreground" />
    </button>
  );
}

function LegendDot({ color, label }: { color: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-muted-foreground">
      <span className="h-2 w-2 rounded-full" style={{ background: color }} />
      {label}
    </span>
  );
}

function HighlightCard({
  icon: Icon,
  label,
  value,
  meta,
  accent,
}: {
  icon: typeof Trophy;
  label: string;
  value: string;
  meta: string;
  accent: string;
}) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-border/60 bg-card/70 p-4 shadow-[var(--shadow-card)] backdrop-blur-xl">
      <div
        className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-border/60 bg-background/40"
        style={{ color: `var(--color-${accent})` }}
      >
        <Icon className="h-5 w-5" />
      </div>
      <div className="min-w-0">
        <p className="text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
          {label}
        </p>
        <p className="mt-0.5 truncate font-display text-base font-semibold">{value}</p>
        <p className="mt-0.5 truncate text-xs text-muted-foreground">{meta}</p>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    Completed: "bg-success/10 text-success",
    Processing: "bg-primary/15 text-primary",
    Refunded: "bg-destructive/10 text-destructive",
  };
  return (
    <Badge variant="outline" className={cn("border-transparent", map[status] || "")}>
      {status}
    </Badge>
  );
}