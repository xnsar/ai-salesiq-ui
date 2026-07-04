import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Area, AreaChart, ResponsiveContainer } from "recharts";

import { cn } from "@/lib/utils";

export function KpiCard({
  label,
  value,
  delta,
  icon: Icon,
  spark,
  accent = "primary",
  index = 0,
}: {
  label: string;
  value: string;
  delta: number;
  icon: LucideIcon;
  spark: number[];
  accent?: "primary" | "accent" | "chart-3" | "chart-4";
  index?: number;
}) {
  const positive = delta >= 0;
  const sparkData = spark.map((v, i) => ({ i, v }));
  const stroke = `var(--color-${accent})`;
  const gradientId = `kpi-grad-${label.replace(/\s/g, "")}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4, ease: "easeOut" }}
      className="group relative overflow-hidden rounded-2xl border border-border/60 bg-card/80 p-5 shadow-[var(--shadow-card)] backdrop-blur-xl transition-all hover:border-border hover:shadow-[0_20px_60px_-20px_oklch(0_0_0_/_0.6)]"
    >
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px"
        style={{ background: `linear-gradient(90deg, transparent, ${stroke}, transparent)` }}
      />
      <div className="flex items-start justify-between">
        <div className="min-w-0">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            {label}
          </p>
          <p className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground">
            {value}
          </p>
          <div
            className={cn(
              "mt-2 inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-xs font-medium",
              positive
                ? "bg-success/10 text-success"
                : "bg-destructive/10 text-destructive",
            )}
          >
            {positive ? (
              <ArrowUpRight className="h-3 w-3" />
            ) : (
              <ArrowDownRight className="h-3 w-3" />
            )}
            {positive ? "+" : ""}
            {delta.toFixed(1)}%
            <span className="text-muted-foreground">vs last month</span>
          </div>
        </div>
        <div
          className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-border/60 bg-background/40"
          style={{ color: stroke }}
        >
          <Icon className="h-5 w-5" />
        </div>
      </div>
      <div className="mt-4 h-14 -mx-1">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={sparkData} margin={{ top: 4, right: 0, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={stroke} stopOpacity={0.4} />
                <stop offset="100%" stopColor={stroke} stopOpacity={0} />
              </linearGradient>
            </defs>
            <Area
              type="monotone"
              dataKey="v"
              stroke={stroke}
              strokeWidth={2}
              fill={`url(#${gradientId})`}
              isAnimationActive={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}