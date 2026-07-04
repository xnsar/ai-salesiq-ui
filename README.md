# AI SalesIQ — Frontend UI

Modern dark-mode SaaS Business Intelligence dashboard built with TanStack Start, Tailwind v4, shadcn/ui, Recharts, and Framer Motion.

## Quick start

```bash
bun install
bun dev
```

Open http://localhost:8080

## Stack

- TanStack Start (React 19 + Vite)
- Tailwind CSS v4
- shadcn/ui components
- Recharts (charts)
- Framer Motion (animations)
- Lucide icons

## Structure

- `src/routes/` — file-based routes (`/`, `/dashboard`, `/analytics`, `/ai-insights`, `/reports`)
- `src/components/app-sidebar.tsx` — sidebar navigation
- `src/components/app-shell.tsx` — header + sidebar layout
- `src/components/dashboard/` — KPI cards, chart cards, chart components
- `src/lib/mock-data.ts` — sample sales data
- `src/styles.css` — design tokens (dark theme, gradients, shadows)

All data is currently mocked. Wire your Python/SQLite backend by replacing values in `src/lib/mock-data.ts` with real API calls.
