import { createFileRoute, Link } from "@tanstack/react-router";
import { format } from "date-fns";
import { ArrowRight, BellRing, CalendarClock, CalendarDays, Droplets, Footprints, ListTodo, Utensils } from "lucide-react";
import { useEffect, useState } from "react";

import { BarChart, CheckRow, Panel, Pill, SampleBadge, StatCard, type Tone } from "@/components/onehome/bits";
import { pageHead } from "@/components/onehome/head";
import { navItems } from "@/data/nav";
import {
  dashboardAppointments,
  fitness,
  meals,
  pendingTasks,
  reminders,
  waterGoal,
  waterStart,
  weeklyTasksDone,
} from "@/data/sample";
import { dashboardGreeting } from "@/lib/auth-forms";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/_authenticated/")({
  head: () =>
    pageHead("Dashboard", "Your day at a glance in OneHome: appointments, reminders, tasks, meals, water and activity."),
  component: Dashboard,
});

const areaTone: Record<string, Tone> = { Healthcare: "primary", Family: "lavender", Fitness: "sky", Diet: "sky", Shopping: "lavender" };

function Dashboard() {
  // The date depends on the visitor's clock, so it is filled in after the page loads.
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => setNow(new Date()), []);
  const [tasks, setTasks] = useState(pendingTasks);
  const account = Route.useRouteContext({ select: (c) => c.account });

  const hour = now?.getHours() ?? 9;
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  const open = tasks.filter((t) => !t.done).length;
  const todayAppointments = dashboardAppointments.filter((a) => a.day === "Today").length;
  const mealsDone = meals.filter((m) => m.done).length;

  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-3xl bg-hero p-6 shadow-soft sm:p-8">
        <div className="relative z-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="flex min-h-5 items-center gap-2 text-sm font-medium text-secondary-foreground">
              <CalendarDays className="size-4" aria-hidden="true" />
              <span data-testid="today-date">{now ? format(now, "EEEE, d MMMM yyyy") : "\u00a0"}</span>
            </p>
            <h1 className="mt-2 text-3xl font-semibold text-foreground sm:text-4xl">
              {dashboardGreeting(greeting, account)}
            </h1>
            <p className="mt-2 max-w-xl text-sm text-secondary-foreground sm:text-base">
              {account.name ? "Welcome to OneHome. " : ""}Today you have {todayAppointments} appointments, {reminders.length} reminders and{" "}
              {open} pending tasks.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <SampleBadge className="bg-card/80">Sample overview</SampleBadge>
            <Link
              to="/assistant"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Ask the assistant <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className="pointer-events-none absolute -right-16 -top-20 size-64 rounded-full bg-card/40" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-24 right-32 size-48 rounded-full bg-card/30" aria-hidden="true" />
      </section>

      <section aria-label="Daily overview" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={ListTodo} label="Pending tasks" value={String(open)} hint={`${tasks.length - open} done today`} />
        <StatCard icon={Droplets} label="Water" value={`${waterStart}/${waterGoal}`} hint="glasses so far" tone="sky" />
        <StatCard icon={Footprints} label="Steps" value={fitness.steps.toLocaleString("en-US")} hint={`Goal ${fitness.stepGoal.toLocaleString("en-US")}`} tone="lavender" />
        <StatCard icon={Utensils} label="Meals" value={`${mealsDone}/${meals.length}`} hint="planned meals eaten" tone="sky" />
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Upcoming appointments" description="Next few days" icon={CalendarClock}>
          <ul className="space-y-2">
            {dashboardAppointments.map((a) => (
              <li key={a.id} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-xl border p-3">
                <div className="w-16 rounded-lg bg-secondary px-2 py-1.5 text-center">
                  <p className="text-[11px] font-medium text-secondary-foreground">{a.day}</p>
                  <p className="text-xs font-semibold text-foreground">{a.when}</p>
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-foreground">{a.title}</p>
                  <p className="truncate text-xs text-muted-foreground">{a.detail}</p>
                </div>
                <Pill tone={areaTone[a.area] ?? "sky"}>{a.area}</Pill>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel title="Pending tasks" description={`${open} left to do`} icon={ListTodo} tone="lavender">
          <div className="space-y-2">
            {tasks.map((t) => (
              <CheckRow
                key={t.id}
                id={`dash-${t.id}`}
                checked={t.done}
                onChange={(done) => setTasks((prev) => prev.map((x) => (x.id === t.id ? { ...x, done } : x)))}
                label={t.text}
                trailing={<Pill tone={areaTone[t.area] ?? "sky"}>{t.area}</Pill>}
              />
            ))}
          </div>
        </Panel>

        <Panel title="Reminders" description="Shown as examples — alerts are not sent yet" icon={BellRing} tone="sky">
          <ul className="space-y-2">
            {reminders.map((r) => (
              <li key={r.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-xl border p-3">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-foreground">{r.text}</p>
                  <p className="text-xs text-muted-foreground">{r.time}</p>
                </div>
                <Pill tone={areaTone[r.area] ?? "sky"}>{r.area}</Pill>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel title="Tasks completed this week" description="Sample chart" icon={CalendarDays}>
          <BarChart data={weeklyTasksDone} highlight="Thu" caption="Most productive day in this sample week: Thursday." />
        </Panel>
      </div>

      <section aria-label="Sections">
        <h2 className="mb-3 text-base font-semibold text-foreground">Jump to a section</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {navItems.slice(1).map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="group flex items-center gap-3 rounded-2xl border bg-card p-4 shadow-soft transition-colors hover:border-primary/40 hover:bg-secondary/40"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                <n.icon className="size-5" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold text-foreground">{n.title}</span>
                <span className="block truncate text-xs text-muted-foreground">{n.blurb}</span>
              </span>
              <ArrowRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
