import { createFileRoute } from "@tanstack/react-router";
import { Construction } from "lucide-react";
import { AppShell } from "@/components/app-shell";

export const Route = createFileRoute("/analytics")({
  head: () => ({
    meta: [
      { title: "Analytics — AI SalesIQ" },
      { name: "description", content: "Deep-dive analytics: salesperson leaderboards, payment methods, category profit, region breakdowns, and forecasts." },
    ],
  }),
  component: AnalyticsPage,
});

function AnalyticsPage() {
  return (
    <AppShell title="Analytics" subtitle="Advanced breakdowns and forecasts">
      <div className="mx-auto flex max-w-xl flex-col items-center rounded-3xl border border-border/60 bg-card/60 p-12 text-center backdrop-blur-xl">
        <div className="grid h-14 w-14 place-items-center rounded-2xl bg-[image:var(--gradient-primary)] text-white shadow-[var(--shadow-glow)]">
          <Construction className="h-6 w-6" />
        </div>
        <h2 className="mt-5 font-display text-2xl font-bold">Analytics — coming soon</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          This surface is next in the design system. Home and Dashboard are the phase 1 focus.
        </p>
      </div>
    </AppShell>
  );
}