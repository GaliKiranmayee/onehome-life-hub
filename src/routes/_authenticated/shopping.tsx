import { useMutation, useQueryClient, useQueryErrorResetBoundary, useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, getRouteApi, useRouter } from "@tanstack/react-router";
import { CheckCircle2, CloudCheck, ListChecks, ListTodo, Loader2, Pencil, Plus, ShoppingBasket, ShoppingCart, Trash2, TriangleAlert } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { CheckRow, PageHeader, Panel, Pill, StatCard } from "@/components/onehome/bits";
import { pageHead } from "@/components/onehome/head";
import { ShoppingItemForm } from "@/components/onehome/shopping-item-form";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { emptyShoppingItem, summariseShopping, toShoppingCategory, type ShoppingItem, type ShoppingItemValues } from "@/lib/shopping";
import { addShoppingItem, deleteShoppingItem, setShoppingItemPurchased, shoppingItemsQuery, shoppingKey, updateShoppingItem } from "@/lib/shopping-data";

export const Route = createFileRoute("/_authenticated/shopping")({
  head: () => pageHead("Shopping", "Your saved grocery and shopping list in OneHome."),
  loader: async ({ context }) => {
    await context.queryClient.ensureQueryData(shoppingItemsQuery(context.account.id));
  },
  pendingMs: 200,
  pendingComponent: ShoppingLoading,
  errorComponent: ShoppingError,
  notFoundComponent: ShoppingError,
  component: Shopping,
});

const gate = getRouteApi("/_authenticated");

function Header() {
  return (
    <PageHeader icon={ShoppingBasket} title="Shopping" description="Your grocery and shopping list." sample={false}>
      <Pill tone="sky">
        <CloudCheck className="mr-1 size-3" aria-hidden="true" /> Saved to your account
      </Pill>
    </PageHeader>
  );
}

function ShoppingLoading() {
  return (
    <div role="status" aria-live="polite">
      <Header />
      <p className="mb-4 flex items-center gap-2 text-sm text-muted-foreground">
        <Loader2 className="size-4 animate-spin" aria-hidden="true" /> Loading your shopping list…
      </p>
      <div className="grid gap-4 sm:grid-cols-3">
        <Skeleton className="h-20 rounded-2xl" />
        <Skeleton className="h-20 rounded-2xl" />
        <Skeleton className="h-20 rounded-2xl" />
      </div>
      <Skeleton className="mt-6 h-48 rounded-2xl" />
    </div>
  );
}

function ShoppingError() {
  const router = useRouter();
  const { reset } = useQueryErrorResetBoundary();
  return (
    <div>
      <Header />
      <div role="alert" className="rounded-2xl border border-destructive/30 bg-destructive/10 p-8 text-center">
        <TriangleAlert className="mx-auto size-8 text-destructive" aria-hidden="true" />
        <p className="mt-3 text-base font-semibold text-foreground">We couldn't load your shopping list</p>
        <p className="mt-1 text-sm text-muted-foreground">Check your connection and try again. Your saved items are safe.</p>
        <Button
          className="mt-4 rounded-xl"
          onClick={() => {
            reset();
            void router.invalidate();
          }}
        >
          Try again
        </Button>
      </div>
    </div>
  );
}

function Shopping() {
  const account = gate.useRouteContext({ select: (c) => c.account });
  const queryClient = useQueryClient();
  const key = shoppingKey(account.id);
  const { data: items } = useSuspenseQuery(shoppingItemsQuery(account.id));
  const { pending, purchased, total, purchasedCount, pendingCount } = summariseShopping(items);
  const [editing, setEditing] = useState<ShoppingItem | null>(null);
  const [deleting, setDeleting] = useState<ShoppingItem | null>(null);

  const refresh = () => queryClient.invalidateQueries({ queryKey: key });
  const failed = (error: Error) => toast.error(error.message);

  const add = useMutation({
    mutationFn: (values: ShoppingItemValues) => addShoppingItem(account.id, values),
    onSuccess: (_d, values) => toast.success(`${values.name} added to your list`),
    onError: failed,
    onSettled: refresh,
  });
  const update = useMutation({
    mutationFn: ({ id, values }: { id: string; values: ShoppingItemValues }) => updateShoppingItem(id, values),
    onSuccess: (_d, { values }) => toast.success(`${values.name} updated`),
    onError: failed,
    onSettled: refresh,
  });
  const remove = useMutation({
    mutationFn: (item: ShoppingItem) => deleteShoppingItem(item.id),
    onSuccess: (_d, item) => toast.success(`${item.name} deleted`),
    onError: failed,
    onSettled: refresh,
  });
  const toggle = useMutation({
    mutationFn: ({ item, purchased: next }: { item: ShoppingItem; purchased: boolean }) => setShoppingItemPurchased(item.id, next),
    // Move the item straight away, and put it back if saving fails.
    onMutate: async ({ item, purchased: next }) => {
      await queryClient.cancelQueries({ queryKey: key });
      const before = queryClient.getQueryData<ShoppingItem[]>(key);
      queryClient.setQueryData<ShoppingItem[]>(key, (prev) => prev?.map((i) => (i.id === item.id ? { ...i, purchased: next } : i)));
      return { before };
    },
    onSuccess: (_d, { item, purchased: next }) => toast.success(next ? `${item.name} marked as purchased` : `${item.name} moved back to pending`),
    onError: (error, _v, ctx) => {
      if (ctx?.before) queryClient.setQueryData(key, ctx.before);
      failed(error);
    },
    onSettled: refresh,
  });

  const save = async (run: Promise<unknown>) => {
    try {
      await run;
      return true;
    } catch {
      return false; // the message is shown by the failed() handler above
    }
  };

  const row = (item: ShoppingItem) => (
    <CheckRow
      key={item.id}
      id={`shop-${item.id}`}
      checked={item.purchased}
      onChange={(next) => toggle.mutate({ item, purchased: next })}
      label={item.name}
      meta={[item.category, `Qty ${item.quantity}`, item.notes].filter(Boolean).join(" · ")}
      trailing={
        <span className="flex shrink-0 items-center gap-1">
          <Button variant="ghost" size="icon" className="size-8 rounded-lg" aria-label={`Edit ${item.name}`} onClick={() => setEditing(item)}>
            <Pencil className="size-4" aria-hidden="true" />
          </Button>
          <Button variant="ghost" size="icon" className="size-8 rounded-lg text-destructive hover:text-destructive" aria-label={`Delete ${item.name}`} onClick={() => setDeleting(item)}>
            <Trash2 className="size-4" aria-hidden="true" />
          </Button>
        </span>
      }
    />
  );

  return (
    <div>
      <Header />

      <section aria-label="Shopping summary" className="mb-6 grid gap-4 sm:grid-cols-3">
        <StatCard icon={ShoppingCart} label="Total items" value={String(total)} hint="on your list" />
        <StatCard icon={ListTodo} label="Pending" value={String(pendingCount)} hint="still to buy" tone="lavender" />
        <StatCard icon={CheckCircle2} label="Purchased" value={String(purchasedCount)} hint={total ? `${purchasedCount} of ${total} bought` : "nothing bought yet"} tone="sky" />
      </section>

      <Panel title="Add an item" description="Saved to your account as soon as you add it" icon={Plus} className="mb-6">
        <ShoppingItemForm
          defaultValues={emptyShoppingItem}
          submitLabel="Add item"
          savingLabel="Adding…"
          icon={<Plus className="size-4" aria-hidden="true" />}
          resetAfterSave
          onSave={(values) => save(add.mutateAsync(values))}
        />
      </Panel>

      {total === 0 ? (
        <div className="rounded-2xl border border-dashed bg-card p-10 text-center">
          <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-sky text-sky-foreground">
            <ShoppingBasket className="size-7" aria-hidden="true" />
          </span>
          <p className="mt-4 text-base font-semibold text-foreground">Your shopping list is empty</p>
          <p className="mt-1 text-sm text-muted-foreground">Add your first item above and it will be waiting here next time you log in.</p>
        </div>
      ) : (
        <>
          <Progress value={(purchasedCount / total) * 100} aria-label="Shopping progress" className="mb-6" />
          <div className="grid items-start gap-6 lg:grid-cols-2">
            <Panel title="Pending Items" description={`${pendingCount} still to buy`} icon={ListTodo} tone="lavender">
              {pendingCount ? (
                <div className="space-y-2">{pending.map(row)}</div>
              ) : (
                <p className="rounded-xl border border-dashed p-6 text-center text-sm text-muted-foreground">All done — everything on your list is purchased.</p>
              )}
            </Panel>
            <Panel title="Purchased Items" description={`${purchasedCount} bought`} icon={ListChecks} tone="sky">
              {purchasedCount ? (
                <div className="space-y-2">{purchased.map(row)}</div>
              ) : (
                <p className="rounded-xl border border-dashed p-6 text-center text-sm text-muted-foreground">Tick an item when you buy it and it will move here.</p>
              )}
            </Panel>
          </div>
        </>
      )}

      <Dialog open={editing !== null} onOpenChange={(open) => !open && setEditing(null)}>
        <DialogContent className="rounded-2xl">
          <DialogHeader>
            <DialogTitle>Edit item</DialogTitle>
            <DialogDescription>Change the details and save.</DialogDescription>
          </DialogHeader>
          {editing ? (
            <ShoppingItemForm
              key={editing.id}
              defaultValues={{ name: editing.name, category: toShoppingCategory(editing.category), quantity: editing.quantity, notes: editing.notes ?? "" }}
              submitLabel="Save changes"
              savingLabel="Saving…"
              onCancel={() => setEditing(null)}
              onSave={async (values) => {
                const saved = await save(update.mutateAsync({ id: editing.id, values }));
                if (saved) setEditing(null);
                return saved;
              }}
            />
          ) : null}
        </DialogContent>
      </Dialog>

      <AlertDialog open={deleting !== null} onOpenChange={(open) => !open && setDeleting(null)}>
        <AlertDialogContent className="rounded-2xl">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete {deleting?.name}?</AlertDialogTitle>
            <AlertDialogDescription>This removes the item from your shopping list for good.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep it</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={() => {
                if (deleting) remove.mutate(deleting);
                setDeleting(null);
              }}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
