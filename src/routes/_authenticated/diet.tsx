import { createFileRoute } from "@tanstack/react-router";
import { Droplets, Flame, GlassWater, Minus, PieChart, Plus, Salad, Utensils } from "lucide-react";
import { useState } from "react";

import { BarChart, CheckRow, Panel, PageHeader, Pill, StatCard } from "@/components/onehome/bits";
import { pageHead } from "@/components/onehome/head";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { meals, nutrition, waterGoal, waterStart, weeklyWater } from "@/data/sample";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authenticated/diet")({
  head: () => pageHead("Diet", "Plan today's meals and track your water intake in OneHome."),
  component: Diet,
});

function Diet() {
  const [plan, setPlan] = useState(meals);
  const [water, setWater] = useState(waterStart);
  const eaten = plan.filter((m) => m.done);
  const kcalEaten = eaten.reduce((n, m) => n + m.kcal, 0);
  const kcalPlanned = plan.reduce((n, m) => n + m.kcal, 0);

  return (
    <div>
      <PageHeader icon={Salad} title="Diet" description="Today's meal plan and water intake." />

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <StatCard icon={Utensils} label="Meals eaten" value={`${eaten.length}/${plan.length}`} hint="from today's plan" />
        <StatCard icon={Flame} label="Calories" value={`${kcalEaten}`} hint={`of ${kcalPlanned} kcal planned`} tone="lavender" />
        <StatCard icon={Droplets} label="Water" value={`${water}/${waterGoal}`} hint="glasses today" tone="sky" />
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <Panel title="Daily meal planner" description="Tick a meal when you've had it" icon={Utensils} className="lg:col-span-3">
          <div className="space-y-2">
            {plan.map((m) => (
              <CheckRow
                key={m.id}
                id={`meal-${m.id}`}
                checked={m.done}
                onChange={(v) => setPlan((prev) => prev.map((x) => (x.id === m.id ? { ...x, done: v } : x)))}
                label={`${m.slot} · ${m.dish}`}
                meta={`${m.time} · ${m.kcal} kcal (sample estimate)`}
                trailing={<Pill tone="lavender">{m.slot}</Pill>}
              />
            ))}
          </div>
        </Panel>

        <Panel title="Water intake" description={`Goal: ${waterGoal} glasses`} icon={GlassWater} tone="sky" className="lg:col-span-2">
          <div className="grid grid-cols-4 gap-2" role="img" aria-label={`${water} of ${waterGoal} glasses`}>
            {Array.from({ length: waterGoal }, (_, i) => (
              <div
                key={i}
                className={cn(
                  "grid aspect-square place-items-center rounded-xl border transition-colors",
                  i < water ? "border-transparent bg-brand text-primary-foreground" : "bg-muted text-muted-foreground",
                )}
              >
                <GlassWater className="size-5" aria-hidden="true" />
              </div>
            ))}
          </div>
          <Progress className="mt-4" value={(water / waterGoal) * 100} aria-label="Water goal progress" />
          <p className="mt-2 text-sm text-muted-foreground" data-testid="water-status">
            {water >= waterGoal ? "Goal reached — well done!" : `${waterGoal - water} glasses to go`}
          </p>
          <div className="mt-4 flex gap-2">
            <Button variant="outline" onClick={() => setWater((w) => Math.max(0, w - 1))} disabled={water === 0}>
              <Minus className="size-4" aria-hidden="true" /> Remove glass
            </Button>
            <Button onClick={() => setWater((w) => Math.min(waterGoal, w + 1))} disabled={water >= waterGoal}>
              <Plus className="size-4" aria-hidden="true" /> Add glass
            </Button>
          </div>
        </Panel>

        <Panel title="Water this week" description="Glasses per day" icon={Droplets} tone="sky" className="lg:col-span-3">
          <BarChart data={weeklyWater} highlight="Sun" caption="Sample week. Today is highlighted." />
        </Panel>

        <Panel title="Today's balance" description="Share of planned calories" icon={PieChart} tone="lavender" className="lg:col-span-2">
          <div className="space-y-4">
            {nutrition.map((n) => (
              <div key={n.label}>
                <div className="mb-1 flex justify-between text-sm">
                  <span className="text-foreground">{n.label}</span>
                  <span className="text-muted-foreground">{n.value}%</span>
                </div>
                <Progress value={n.value} aria-label={n.label} />
              </div>
            ))}
            <p className="text-xs text-muted-foreground">Illustrative figures only, not dietary advice.</p>
          </div>
        </Panel>
      </div>
    </div>
  );
}
