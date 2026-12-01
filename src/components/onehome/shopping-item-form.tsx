import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { useId, type ReactNode } from "react";
import { Controller, useForm } from "react-hook-form";

import { TextField } from "@/components/onehome/auth-shell";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { shoppingCategories, shoppingItemSchema, type ShoppingItemValues } from "@/lib/shopping";
import { cn } from "@/lib/utils";

export function ShoppingItemForm({ defaultValues, submitLabel, savingLabel, icon, resetAfterSave = false, onSave, onCancel }: {
  defaultValues: ShoppingItemValues;
  submitLabel: string;
  savingLabel: string;
  icon?: ReactNode;
  resetAfterSave?: boolean;
  /** Resolves to true when the item was saved. */
  onSave: (values: ShoppingItemValues) => Promise<boolean>;
  onCancel?: (() => void) | undefined;
}) {
  const id = useId();
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ShoppingItemValues>({ resolver: zodResolver(shoppingItemSchema), defaultValues });

  const submit = handleSubmit(async (values) => {
    const saved = await onSave(values);
    if (saved && resetAfterSave) reset(defaultValues);
  });

  return (
    <form onSubmit={submit} noValidate className="grid gap-4 sm:grid-cols-2">
      <TextField label="Item name" placeholder="e.g. Apples" autoComplete="off" maxLength={80} error={errors.name?.message} {...register("name")} />
      <div className="space-y-1.5">
        <Label htmlFor={`${id}-category`}>Category</Label>
        <Controller
          control={control}
          name="category"
          render={({ field }) => (
            <Select value={field.value} onValueChange={field.onChange}>
              <SelectTrigger id={`${id}-category`} className={cn("h-11 w-full rounded-xl", errors.category && "border-destructive")}>
                <SelectValue placeholder="Choose a category" />
              </SelectTrigger>
              <SelectContent>
                {shoppingCategories.map((c) => (
                  <SelectItem key={c} value={c}>{c}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
        {errors.category?.message ? <p role="alert" className="text-xs font-medium text-destructive">{errors.category.message}</p> : null}
      </div>
      <TextField label="Quantity" placeholder="e.g. 2, 500 g, 1 dozen" autoComplete="off" maxLength={30} error={errors.quantity?.message} {...register("quantity")} />
      <div className="space-y-1.5">
        <Label htmlFor={`${id}-notes`}>Notes (optional)</Label>
        <Textarea
          id={`${id}-notes`}
          rows={1}
          maxLength={300}
          placeholder="e.g. the ripe ones"
          aria-invalid={errors.notes ? true : undefined}
          className={cn("min-h-11 rounded-xl", errors.notes && "border-destructive")}
          {...register("notes")}
        />
        {errors.notes?.message ? <p role="alert" className="text-xs font-medium text-destructive">{errors.notes.message}</p> : null}
      </div>
      <div className="flex flex-wrap justify-end gap-2 sm:col-span-2">
        {onCancel ? (
          <Button type="button" variant="outline" className="h-11 rounded-xl" onClick={onCancel} disabled={isSubmitting}>
            Cancel
          </Button>
        ) : null}
        <Button type="submit" className="h-11 rounded-xl" disabled={isSubmitting}>
          {isSubmitting ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : icon}
          {isSubmitting ? savingLabel : submitLabel}
        </Button>
      </div>
    </form>
  );
}
