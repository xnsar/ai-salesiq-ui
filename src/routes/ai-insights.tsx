import { createFileRoute } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";
import { AppShell } from "@/components/app-shell";

export const Route = createFileRoute("/ai-insights")({
  head: () => ({
    meta: [
      { title: "AI Insights — AI SalesIQ" },
      { name: "description", content: "Gemini-powered summaries, key insights, and recommendations from your live sales data." },
    ],
  }),
  component: AIInsightsPage,
});

function AIInsightsPage() {
  return (
    <AppShell title="AI Insights" subtitle="Gemini-powered summaries and recommendations">
      <div className="mx-auto flex max-w-xl flex-col items-center rounded-3xl border border-border/60 bg-card/60 p-12 text-center backdrop-blur-xl">
        <div className="grid h-14 w-14 place-items-center rounded-2xl bg-[image:var(--gradient-accent)] text-white shadow-[var(--shadow-glow)]">
          <Sparkles className="h-6 w-6" />
        </div>
        <h2 className="mt-5 font-display text-2xl font-bold">AI Insights — coming soon</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The chat-style Gemini response surface ships in phase 2.
        </p>
      </div>
    </AppShell>
  );
}