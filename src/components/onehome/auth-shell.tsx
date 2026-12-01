import { CalendarCheck, Eye, EyeOff, HeartPulse, ShoppingBasket, Users, type LucideIcon } from "lucide-react";
import { forwardRef, useId, useState, type ComponentProps, type ReactNode } from "react";

import { BrandMark } from "@/components/onehome/app-sidebar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

const highlights: { icon: LucideIcon; text: string }[] = [
  { icon: CalendarCheck, text: "Your day, appointments and tasks at a glance" },
  { icon: HeartPulse, text: "Health, diet and fitness in one calm view" },
  { icon: ShoppingBasket, text: "Shopping lists that stay organised" },
  { icon: Users, text: "Family plans everyone can follow" },
];

export function AuthShell({ title, subtitle, children, footer }: { title: string; subtitle: string; children: ReactNode; footer: ReactNode }) {
  return (
    <div className="grid min-h-screen bg-background lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <aside className="relative hidden overflow-hidden bg-linear-to-br from-sky via-background to-lavender p-12 lg:flex lg:flex-col lg:justify-between">
        <div aria-hidden="true" className="absolute -right-24 -top-24 size-80 rounded-full bg-primary-glow/25 blur-3xl" />
        <div aria-hidden="true" className="absolute -bottom-28 -left-20 size-96 rounded-full bg-primary/15 blur-3xl" />
        <div className="relative flex items-center gap-3">
          <BrandMark className="size-11" />
          <span className="leading-tight">
            <span className="block font-display text-2xl font-semibold text-foreground">OneHome</span>
            <span className="block text-sm text-muted-foreground">All Your Life, One Platform</span>
          </span>
        </div>
        <div className="relative max-w-md">
          <p className="font-display text-4xl font-semibold leading-tight text-foreground">
            One calm place for everything your day needs.
          </p>
          <ul className="mt-8 space-y-4">
            {highlights.map((h) => (
              <li key={h.text} className="flex items-center gap-3 text-sm font-medium text-foreground">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-background/80 text-primary shadow-sm">
                  <h.icon className="size-4" aria-hidden="true" />
                </span>
                {h.text}
              </li>
            ))}
          </ul>
        </div>
        <p className="relative text-xs text-muted-foreground">
          First preview: the sections inside currently show sample information, and nothing is medical advice.
        </p>
      </aside>

      <main className="flex items-center justify-center px-4 py-10 sm:px-8">
        <div className="w-full max-w-md">
          <div className="mb-8 flex items-center gap-3 lg:hidden">
            <BrandMark className="size-10" />
            <span className="leading-tight">
              <span className="block font-display text-xl font-semibold text-foreground">OneHome</span>
              <span className="block text-xs text-muted-foreground">All Your Life, One Platform</span>
            </span>
          </div>
          <div className="rounded-3xl border bg-card p-6 shadow-lg sm:p-8">
            <h1 className="font-display text-2xl font-semibold text-foreground">{title}</h1>
            <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
            <div className="mt-6">{children}</div>
          </div>
          <p className="mt-6 text-center text-sm text-muted-foreground">{footer}</p>
        </div>
      </main>
    </div>
  );
}

type FieldProps = Omit<ComponentProps<"input">, "id"> & { label: string; error?: string | undefined; hint?: string | undefined };

export const TextField = forwardRef<HTMLInputElement, FieldProps>(function TextField({ label, error, hint, className, ...props }, ref) {
  const id = useId();
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        ref={ref}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
        className={cn("h-11 rounded-xl", error && "border-destructive focus-visible:ring-destructive", className)}
        {...props}
      />
      <FieldMessage id={id} error={error} hint={hint} />
    </div>
  );
});

export const PasswordField = forwardRef<HTMLInputElement, Omit<FieldProps, "type">>(function PasswordField(
  { label, error, hint, className, ...props },
  ref,
) {
  const id = useId();
  const [visible, setVisible] = useState(false);
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      <div className="relative">
        <Input
          id={id}
          ref={ref}
          type={visible ? "text" : "password"}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
          className={cn("h-11 rounded-xl pr-11", error && "border-destructive focus-visible:ring-destructive", className)}
          {...props}
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? `Hide ${label.toLowerCase()}` : `Show ${label.toLowerCase()}`}
          aria-pressed={visible}
          className="absolute inset-y-0 right-0 grid w-11 place-items-center rounded-r-xl text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
        >
          {visible ? <EyeOff className="size-4" aria-hidden="true" /> : <Eye className="size-4" aria-hidden="true" />}
        </button>
      </div>
      <FieldMessage id={id} error={error} hint={hint} />
    </div>
  );
});

function FieldMessage({ id, error, hint }: { id: string; error?: string | undefined; hint?: string | undefined }) {
  if (error) {
    return (
      <p id={`${id}-error`} role="alert" className="text-xs font-medium text-destructive">
        {error}
      </p>
    );
  }
  if (hint) {
    return (
      <p id={`${id}-hint`} className="text-xs text-muted-foreground">
        {hint}
      </p>
    );
  }
  return null;
}

export function FormAlert({ children }: { children: ReactNode }) {
  return (
    <div role="alert" className="rounded-xl border border-destructive/30 bg-destructive/10 px-3 py-2.5 text-sm text-destructive">
      {children}
    </div>
  );
}
