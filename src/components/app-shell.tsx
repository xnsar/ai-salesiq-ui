import { Bell, Search } from "lucide-react";
import { format } from "date-fns";
import type { ReactNode } from "react";

import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function AppShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
}) {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-background">
        <AppSidebar />
        <div className="relative flex min-w-0 flex-1 flex-col">
          {/* Ambient glow */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 -z-0 h-[420px]"
            style={{
              background:
                "radial-gradient(60% 60% at 20% 0%, oklch(0.63 0.19 258 / 0.18), transparent 60%), radial-gradient(50% 50% at 90% 10%, oklch(0.55 0.24 295 / 0.14), transparent 60%)",
            }}
          />

          <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-border/60 bg-background/70 px-4 backdrop-blur-xl md:px-6">
            <SidebarTrigger className="h-8 w-8 rounded-md text-muted-foreground hover:text-foreground" />
            <div className="hidden min-w-0 flex-1 items-center gap-4 md:flex">
              <div className="min-w-0">
                <h1 className="truncate font-display text-lg font-bold tracking-tight">
                  {title}
                </h1>
                {subtitle && (
                  <p className="truncate text-xs text-muted-foreground">{subtitle}</p>
                )}
              </div>
            </div>
            <div className="relative ml-auto hidden w-72 md:block">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search customers, orders, products…"
                className="h-9 rounded-lg border-border/60 bg-card/60 pl-9 text-sm placeholder:text-muted-foreground/70"
              />
            </div>
            <div className="ml-auto flex items-center gap-1 md:ml-2">
              <span className="hidden rounded-md border border-border/60 bg-card/60 px-2.5 py-1 text-xs text-muted-foreground lg:inline-block">
                {format(new Date(), "EEE, MMM d yyyy")}
              </span>
              <Button
                variant="ghost"
                size="icon"
                className="relative h-9 w-9 text-muted-foreground hover:text-foreground"
              >
                <Bell className="h-4 w-4" />
                <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-accent" />
              </Button>
              <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[image:var(--gradient-primary)] text-xs font-bold text-white">
                SM
              </div>
            </div>
          </header>

          <main className="relative z-10 min-w-0 flex-1 px-4 py-6 md:px-8 md:py-8">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}