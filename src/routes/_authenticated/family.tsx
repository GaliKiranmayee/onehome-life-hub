import { createFileRoute } from "@tanstack/react-router";
import { CalendarDays, ClipboardList, Plus, Users } from "lucide-react";
import { useState, type FormEvent } from "react";

import { CheckRow, Panel, PageHeader, Pill } from "@/components/onehome/bits";
import { pageHead } from "@/components/onehome/head";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { familyMembers, familySchedule, householdTasks } from "@/data/sample";

export const Route = createFileRoute("/_authenticated/family")({
  head: () => pageHead("Family Management", "Share household tasks and family schedules in OneHome."),
  component: Family,
});

function Family() {
  const [tasks, setTasks] = useState(householdTasks);
  const [text, setText] = useState("");
  const [who, setWho] = useState<string>("Aarav");

  function add(e: FormEvent) {
    e.preventDefault();
    const t = text.trim();
    if (!t) return;
    setTasks((prev) => [...prev, { id: `h-new-${prev.length + 1}`, text: t, who, due: "This week", done: false }]);
    setText("");
  }

  return (
    <div>
      <PageHeader icon={Users} title="Family Management" description="Household tasks and everyone's schedule." />

      <section aria-label="Family members" className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {familyMembers.map((m) => {
          const open = tasks.filter((t) => t.who === m.name && !t.done).length;
          return (
            <div key={m.id} className="flex items-center gap-3 rounded-2xl border bg-card p-3 shadow-soft">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand text-sm font-semibold text-primary-foreground">{m.initials}</span>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-foreground">{m.name}</p>
                <p className="truncate text-xs text-muted-foreground">{m.role} · {open} open</p>
              </div>
            </div>
          );
        })}
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Household tasks" description={`${tasks.filter((t) => !t.done).length} still to do`} icon={ClipboardList}>
          <div className="space-y-2">
            {tasks.map((t) => (
              <CheckRow
                key={t.id}
                id={`house-${t.id}`}
                checked={t.done}
                onChange={(v) => setTasks((prev) => prev.map((x) => (x.id === t.id ? { ...x, done: v } : x)))}
                label={t.text}
                meta={`Due ${t.due}`}
                trailing={<Pill tone="lavender">{t.who}</Pill>}
              />
            ))}
          </div>
          <form onSubmit={add} className="mt-4 grid gap-2 sm:grid-cols-[minmax(0,1fr)_8rem_auto]">
            <Input value={text} onChange={(e) => setText(e.target.value)} placeholder="Add a household task" aria-label="New household task" />
            <Select value={who} onValueChange={setWho}>
              <SelectTrigger aria-label="Assign to"><SelectValue /></SelectTrigger>
              <SelectContent>
                {familyMembers.map((m) => (
                  <SelectItem key={m.id} value={m.name}>{m.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button type="submit"><Plus className="size-4" aria-hidden="true" /> Add</Button>
          </form>
        </Panel>

        <Panel title="Family schedule" description="Sample week" icon={CalendarDays} tone="sky">
          <ul className="space-y-3">
            {familySchedule.map((d) => (
              <li key={d.day} className="grid grid-cols-[3rem_minmax(0,1fr)] gap-3">
                <span className="grid h-9 place-items-center rounded-lg bg-secondary text-xs font-semibold text-secondary-foreground">{d.day}</span>
                <div className="space-y-1.5">
                  {d.events.map((ev) => (
                    <div key={ev.title} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-lg border px-3 py-2">
                      <span className="truncate text-sm text-foreground">{ev.title}</span>
                      <span className="text-xs text-muted-foreground">{ev.time}</span>
                    </div>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </div>
  );
}
