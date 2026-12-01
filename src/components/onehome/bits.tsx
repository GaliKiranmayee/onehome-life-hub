import type { LucideIcon } from "lucide-react";
import { Check, FlaskConical } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export type Tone = "primary" | "sky" | "lavender";

const toneClass: Record<Tone, string> = {
  primary: "bg-primary/10 text-primary",
  sky: "bg-sky text-sky-foreground",
  lavender: "bg-lavender text-lavender-foreground",
};

export function IconTile({ icon: Icon, tone = "primary", className }: { icon: LucideIcon; tone?: Tone; className?: string | undefined }) {
  return (
    <span className={cn("grid size-10 shrink-0 place-items-center rounded-xl", toneClass[tone], className)}>
      <Icon className="size-5" aria-hidden="true" />
    </span>
  );
}

export function SampleBadge({ children = "Sample data", className }: { children?: ReactNode; className?: string | undefined }) {
  return (
    <span className={cn("inline-flex shrink-0 items-center gap-1 rounded-full bg-lavender px-2.5 py-1 text-xs font-medium text-lavender-foreground", className)}>
      <FlaskConical className="size-3" aria-hidden="true" />
      {children}
    </span>
  );
}

// sample={false} is for sections whose content is really saved, so they carry no sample badge.
export function PageHeader({ icon, title, description, children, sample = true }: { icon: LucideIcon; title: string; description: string; children?: ReactNode; sample?: boolean }) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex min-w-0 items-center gap-3">
        <IconTile icon={icon} className="size-12 rounded-2xl" />
        <div className="min-w-0">
          <h1 className="text-2xl font-semibold text-foreground sm:text-3xl">{title}</h1>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {children}
        {sample ? <SampleBadge /> : null}
      </div>
    </div>
  );
}

export function Panel({ title, description, icon, tone, action, children, className }: {
  title: string;
  description?: string | undefined;
  icon?: LucideIcon | undefined;
  tone?: Tone | undefined;
  action?: ReactNode;
  children: ReactNode;
  className?: string | undefined;
}) {
  return (
    <section className={cn("rounded-2xl border bg-card p-5 shadow-soft", className)}>
      <div className="mb-4 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
        <div className="flex min-w-0 items-center gap-3">
          {icon ? <IconTile icon={icon} tone={tone ?? "primary"} /> : null}
          <div className="min-w-0">
            <h2 className="truncate text-base font-semibold text-foreground">{title}</h2>
            {description ? <p className="text-xs text-muted-foreground">{description}</p> : null}
          </div>
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

export function StatCard({ icon, label, value, hint, tone = "primary" }: { icon: LucideIcon; label: string; value: string; hint: string; tone?: Tone }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border bg-card p-4 shadow-soft">
      <IconTile icon={icon} tone={tone} className="size-12 rounded-2xl" />
      <div className="min-w-0">
        <p className="text-xs font-medium text-muted-foreground">{label}</p>
        <p className="font-display text-2xl font-semibold text-foreground">{value}</p>
        <p className="truncate text-xs text-muted-foreground">{hint}</p>
      </div>
    </div>
  );
}

export function CheckRow({ id, checked, onChange, label, meta, trailing }: {
  id: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  meta?: string | undefined;
  trailing?: ReactNode;
}) {
  return (
    <div className={cn("flex items-center gap-3 rounded-xl border p-3 transition-colors", checked ? "bg-muted/60" : "bg-card hover:bg-muted/40")}>
      <span className="relative grid size-5 shrink-0 place-items-center">
        <input
          type="checkbox"
          id={id}
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="peer size-5 cursor-pointer appearance-none rounded-full border border-primary/50 bg-card transition-colors checked:border-primary checked:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        />
        <Check className="pointer-events-none absolute size-3 text-primary-foreground opacity-0 peer-checked:opacity-100" aria-hidden="true" />
      </span>
      <label htmlFor={id} className="min-w-0 flex-1 cursor-pointer">
        <span className={cn("block text-sm font-medium", checked ? "text-muted-foreground line-through" : "text-foreground")}>{label}</span>
        {meta ? <span className="block text-xs text-muted-foreground">{meta}</span> : null}
      </label>
      {trailing}
    </div>
  );
}

export function Pill({ children, tone = "sky" }: { children: ReactNode; tone?: Tone }) {
  return <span className={cn("inline-flex shrink-0 items-center rounded-full px-2.5 py-0.5 text-xs font-medium", toneClass[tone])}>{children}</span>;
}

export function ProgressRing({ value, max, label, sublabel, size = 148 }: { value: number; max: number; label: string; sublabel: string; size?: number }) {
  const stroke = 12;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const pct = max > 0 ? Math.min(1, Math.max(0, value / max)) : 0;
  return (
    <div className="relative grid place-items-center" style={{ width: size, height: size }} role="img" aria-label={`${label}: ${sublabel}`}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={stroke} className="stroke-secondary" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - pct)}
          className="stroke-primary transition-[stroke-dashoffset] duration-500"
        />
      </svg>
      <div className="absolute text-center">
        <p className="font-display text-2xl font-semibold text-foreground">{label}</p>
        <p className="text-xs text-muted-foreground">{sublabel}</p>
      </div>
    </div>
  );
}

export function BarChart({ data, caption, highlight, format = (n) => String(n) }: {
  data: { label: string; value: number }[];
  caption: string;
  highlight?: string | undefined;
  format?: (n: number) => string;
}) {
  const max = Math.max(1, ...data.map((d) => d.value));
  return (
    <figure>
      <div className="flex h-44 items-end gap-2 sm:gap-3">
        {data.map((d) => (
          <div key={d.label} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1">
            <span className="text-[10px] font-medium text-muted-foreground sm:text-xs">{format(d.value)}</span>
            <div
              className={cn("w-full max-w-10 rounded-t-lg", d.label === highlight ? "bg-brand" : "bg-secondary")}
              style={{ height: `${Math.max(4, (d.value / max) * 78)}%` }}
            />
            <span className={cn("text-xs", d.label === highlight ? "font-semibold text-primary" : "text-muted-foreground")}>{d.label}</span>
          </div>
        ))}
      </div>
      <figcaption className="mt-3 text-xs text-muted-foreground">{caption}</figcaption>
    </figure>
  );
}
