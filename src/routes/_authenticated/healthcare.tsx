import { createFileRoute } from "@tanstack/react-router";
import { CalendarClock, Clock, HeartPulse, Info, MapPin, Pill as PillIcon } from "lucide-react";
import { useState } from "react";

import { CheckRow, Panel, PageHeader, Pill, StatCard } from "@/components/onehome/bits";
import { pageHead } from "@/components/onehome/head";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { appointments, medications } from "@/data/sample";

export const Route = createFileRoute("/_authenticated/healthcare")({
  head: () => pageHead("Healthcare", "Keep medical appointments and medication times organised in OneHome."),
  component: Healthcare,
});

function AppointmentList({ status }: { status: "upcoming" | "past" }) {
  const list = appointments.filter((a) => a.status === status);
  return (
    <ul className="space-y-3">
      {list.map((a) => (
        <li key={a.id} className="rounded-xl border p-4">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-foreground">{a.title}</p>
              <p className="text-xs text-muted-foreground">{a.who}</p>
            </div>
            <Pill tone={status === "upcoming" ? "primary" : "lavender"}>{status === "upcoming" ? "Scheduled" : "Completed"}</Pill>
          </div>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1"><Clock className="size-3.5" aria-hidden="true" />{a.when}</span>
            <span className="inline-flex items-center gap-1"><MapPin className="size-3.5" aria-hidden="true" />{a.place}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}

function Healthcare() {
  const [meds, setMeds] = useState(medications);
  const taken = meds.filter((m) => m.taken).length;
  const upcoming = appointments.filter((a) => a.status === "upcoming").length;

  return (
    <div>
      <PageHeader icon={HeartPulse} title="Healthcare" description="Appointments and medication reminders in one place." />

      <div className="mb-6 flex items-start gap-3 rounded-2xl border bg-lavender/50 p-4 text-sm text-lavender-foreground">
        <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
        <p>
          Every doctor, clinic and medicine shown here is made up for demonstration. OneHome helps you stay organised
          and does not provide medical advice.
        </p>
      </div>

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <StatCard icon={CalendarClock} label="Upcoming appointments" value={String(upcoming)} hint="Next: today, 10:30 AM" />
        <StatCard icon={PillIcon} label="Medication today" value={`${taken}/${meds.length}`} hint="marked as taken" tone="lavender" />
        <StatCard icon={Clock} label="Next dose" value="2:00 PM" hint="Sample Medicine A" tone="sky" />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Medical appointments" description="Sample entries" icon={CalendarClock}>
          <Tabs defaultValue="upcoming">
            <TabsList className="mb-3">
              <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
              <TabsTrigger value="past">Past</TabsTrigger>
            </TabsList>
            <TabsContent value="upcoming"><AppointmentList status="upcoming" /></TabsContent>
            <TabsContent value="past"><AppointmentList status="past" /></TabsContent>
          </Tabs>
        </Panel>

        <Panel title="Medication reminders" description="Tick a dose once it's taken — alerts are not sent yet" icon={PillIcon} tone="lavender">
          <div className="mb-4">
            <div className="mb-1 flex justify-between text-xs text-muted-foreground">
              <span>Today's progress</span>
              <span>{taken} of {meds.length}</span>
            </div>
            <Progress value={(taken / meds.length) * 100} aria-label="Medication taken today" />
          </div>
          <div className="space-y-2">
            {meds.map((m) => (
              <CheckRow
                key={m.id}
                id={`med-${m.id}`}
                checked={m.taken}
                onChange={(v) => setMeds((prev) => prev.map((x) => (x.id === m.id ? { ...x, taken: v } : x)))}
                label={`${m.name} · ${m.dose}`}
                meta={m.note}
                trailing={<Pill tone="sky">{m.time}</Pill>}
              />
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}
