import { createFileRoute } from "@tanstack/react-router";
import { Activity, Dumbbell, Flame, Footprints, Plus, Timer } from "lucide-react";
import { useState, type FormEvent } from "react";

import { BarChart, CheckRow, Panel, PageHeader, ProgressRing, StatCard } from "@/components/onehome/bits";
import { pageHead } from "@/components/onehome/head";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { exercises, fitness, weeklySteps } from "@/data/sample";

export const Route = createFileRoute("/_authenticated/fitness")({
  head: () => pageHead("Fitness", "Track today's activity and exercises in OneHome."),
  component: Fitness,
});

function Fitness() {
  const [list, setList] = useState<{ id: string; name: string; detail: string; done: boolean }[]>(exercises);
  const [name, setName] = useState("");
  const done = list.filter((e) => e.done).length;

  function add(e: FormEvent) {
    e.preventDefault();
    const text = name.trim();
    if (!text) return;
    setList((prev) => [...prev, { id: `e-new-${prev.length + 1}`, name: text, detail: "Added by you", done: false }]);
    setName("");
  }

  return (
    <div>
      <PageHeader icon={Dumbbell} title="Fitness" description="Daily activity and exercise tracker." />

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <StatCard icon={Footprints} label="Steps today" value={fitness.steps.toLocaleString("en-US")} hint={`Goal ${fitness.stepGoal.toLocaleString("en-US")}`} />
        <StatCard icon={Timer} label="Active minutes" value={String(fitness.activeMinutes)} hint={`Goal ${fitness.minuteGoal} min`} tone="sky" />
        <StatCard icon={Flame} label="Calories burned" value={String(fitness.calories)} hint="sample estimate" tone="lavender" />
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <Panel title="Today's goals" description="Sample progress" icon={Activity} className="lg:col-span-2">
          <div className="flex flex-wrap items-center justify-around gap-4">
            <ProgressRing value={fitness.steps} max={fitness.stepGoal} label={`${Math.round((fitness.steps / fitness.stepGoal) * 100)}%`} sublabel="of step goal" />
            <ProgressRing value={done} max={list.length} label={`${done}/${list.length}`} sublabel="exercises done" />
          </div>
        </Panel>

        <Panel title="Steps this week" description="Sample chart" icon={Footprints} tone="sky" className="lg:col-span-3">
          <BarChart
            data={weeklySteps}
            highlight="Sun"
            format={(n) => `${(n / 1000).toFixed(1)}k`}
            caption="Sample week. Today is highlighted."
          />
        </Panel>

        <Panel title="Today's exercises" description="Tick each one as you finish" icon={Dumbbell} tone="lavender" className="lg:col-span-5">
          <div className="grid gap-2 md:grid-cols-2">
            {list.map((e) => (
              <CheckRow
                key={e.id}
                id={`ex-${e.id}`}
                checked={e.done}
                onChange={(v) => setList((prev) => prev.map((x) => (x.id === e.id ? { ...x, done: v } : x)))}
                label={e.name}
                meta={e.detail}
              />
            ))}
          </div>
          <form onSubmit={add} className="mt-4 flex gap-2">
            <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Add an exercise, e.g. Cycling 20 min" aria-label="New exercise" />
            <Button type="submit" className="shrink-0"><Plus className="size-4" aria-hidden="true" /> Add</Button>
          </form>
        </Panel>
      </div>
    </div>
  );
}
