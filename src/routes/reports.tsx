import { createFileRoute } from "@tanstack/react-router";
import { FileText } from "lucide-react";
import { AppShell } from "@/components/app-shell";

export const Route = createFileRoute("/reports")({
  head: () => ({
    meta: [
      { title: "Reports — AI SalesIQ" },
      { name: "description", content: "Export polished CSV, Excel, and PDF reports from your sales data." },
    ],
  }),
  component: ReportsPage,
});

function ReportsPage() {
  return (
    <AppShell title="Reports" subtitle="Export center for CSV, Excel, and PDF">
      <div className="mx-auto flex max-w-xl flex-col items-center rounded-3xl border border-border/60 bg-card/60 p-12 text-center backdrop-blur-xl">
        <div className="grid h-14 w-14 place-items-center rounded-2xl bg-[image:var(--gradient-primary)] text-white shadow-[var(--shadow-glow)]">
          <FileText className="h-6 w-6" />
        </div>
        <h2 className="mt-5 font-display text-2xl font-bold">Reports — coming soon</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Export cards for CSV, Excel, and PDF ship in phase 2.
        </p>
      </div>
    </AppShell>
  );
}