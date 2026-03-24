# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Important
Before you make any change, create and checkout a feature branch named "feature_some_short_name". Make, and then commit your changes in this branch.

## Build & Dev Commands

- `npm run dev` — Start Next.js dev server (localhost:3000)
- `npm run build` — Production build
- `npm run lint` — ESLint
- `npx tsc --noEmit` — Type check without emitting

## Architecture

**Frontend-only Next.js 16 app** (React 19, TypeScript, Tailwind CSS 4). No backend, no database, no auth. All data persists in browser localStorage under key `'expense-tracker-expenses'`.

### Routing (App Router)

- `/` — Dashboard: summary cards, pie/bar charts (Recharts), recent expenses
- `/expenses` — Full CRUD: table (desktop) / cards (mobile), filters, CSV export

### State Management

Single React Context (`lib/expenses-context.tsx`) provides all expense state and operations via `useExpenses()` hook. All components are client components (`'use client'`).

### Key Conventions

- **Amounts stored in cents** (integer) — use `formatCurrency()` from `lib/utils.ts` for display
- **Dates as YYYY-MM-DD strings** throughout the app
- **6 fixed categories** defined in `lib/constants.ts` with associated hex colors
- **Dark theme only** — CSS variables in `globals.css`, teal (#14b8a6) accent color
- **Responsive breakpoint**: mobile-first, `md:` for desktop (sidebar nav vs bottom tab bar)
- **Path alias**: `@/*` maps to project root

### Component Patterns

- Modals use Escape key to close and manage focus
- `ExpenseTable` (desktop, `hidden md:block`) / `ExpenseCards` (mobile, `md:hidden`)
- `FilterBar` uses debounced search input
- Charts in `Charts.tsx` use Recharts with custom dark-themed tooltips
