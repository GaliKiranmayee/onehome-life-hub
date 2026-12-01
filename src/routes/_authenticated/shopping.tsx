import { createFileRoute } from "@tanstack/react-router";
import { ListChecks, Plus, ShoppingBasket, Trash2 } from "lucide-react";
import { useState, type FormEvent } from "react";

import { CheckRow, Panel, PageHeader } from "@/components/onehome/bits";
import { pageHead } from "@/components/onehome/head";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { shoppingCategories, shoppingItems } from "@/data/sample";

export const Route = createFileRoute("/_authenticated/shopping")({
  head: () => pageHead("Shopping", "A simple grocery and shopping checklist in OneHome."),
  component: Shopping,
});

type Item = { id: string; name: string; category: string; done: boolean };

function Shopping() {
  const [items, setItems] = useState<Item[]>(shoppingItems);
  const [name, setName] = useState("");
  const [category, setCategory] = useState<string>("Vegetables & Fruit");
  const [count, setCount] = useState(0);
  const bought = items.filter((i) => i.done).length;

  function add(e: FormEvent) {
    e.preventDefault();
    const text = name.trim();
    if (!text) return;
    setItems((prev) => [...prev, { id: `s-new-${count + 1}`, name: text, category, done: false }]);
    setCount((c) => c + 1);
    setName("");
  }

  return (
    <div>
      <PageHeader icon={ShoppingBasket} title="Shopping" description="Grocery and shopping checklist." />

      <Panel
        title="Shopping progress"
        description={`${bought} of ${items.length} items bought`}
        icon={ListChecks}
        className="mb-6"
        action={
          <Button variant="outline" size="sm" onClick={() => setItems((prev) => prev.filter((i) => !i.done))} disabled={bought === 0}>
            <Trash2 className="size-4" aria-hidden="true" /> Clear bought
          </Button>
        }
      >
        <Progress value={items.length ? (bought / items.length) * 100 : 0} aria-label="Shopping progress" />
        <form onSubmit={add} className="mt-4 grid gap-2 sm:grid-cols-[minmax(0,1fr)_12rem_auto]">
          <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Add an item, e.g. Apples" aria-label="New item" />
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger aria-label="Category"><SelectValue /></SelectTrigger>
            <SelectContent>
              {shoppingCategories.map((c) => (
                <SelectItem key={c} value={c}>{c}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button type="submit"><Plus className="size-4" aria-hidden="true" /> Add item</Button>
        </form>
      </Panel>

      <div className="grid gap-6 md:grid-cols-2">
        {shoppingCategories.map((c) => {
          const list = items.filter((i) => i.category === c);
          if (list.length === 0) return null;
          return (
            <Panel key={c} title={c} description={`${list.filter((i) => !i.done).length} left`}>
              <div className="space-y-2">
                {list.map((i) => (
                  <CheckRow
                    key={i.id}
                    id={`shop-${i.id}`}
                    checked={i.done}
                    onChange={(v) => setItems((prev) => prev.map((x) => (x.id === i.id ? { ...x, done: v } : x)))}
                    label={i.name}
                  />
                ))}
              </div>
            </Panel>
          );
        })}
      </div>
      {items.length === 0 ? (
        <p className="rounded-2xl border border-dashed p-8 text-center text-sm text-muted-foreground">Your list is empty. Add an item above.</p>
      ) : null}
    </div>
  );
}
