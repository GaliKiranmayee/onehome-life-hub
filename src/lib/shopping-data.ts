import { queryOptions } from "@tanstack/react-query";

import { supabase } from "@/integrations/supabase/client";
import type { ShoppingItem, ShoppingItemValues } from "@/lib/shopping";

// Database calls for the Shopping List. They run as the signed-in person, and the database
// only ever returns or changes rows that belong to that person.
const columns = "id, name, category, quantity, notes, purchased";

export const shoppingKey = (userId: string) => ["shopping-items", userId] as const;

export const shoppingItemsQuery = (userId: string) =>
  queryOptions({
    queryKey: shoppingKey(userId),
    queryFn: async (): Promise<ShoppingItem[]> => {
      const { data, error } = await supabase
        .from("shopping_items")
        .select(columns)
        .eq("user_id", userId)
        .order("created_at", { ascending: true });
      if (error) throw new Error("We couldn't load your shopping list.");
      return data;
    },
  });

function toRow(values: ShoppingItemValues) {
  return { name: values.name, category: values.category, quantity: values.quantity, notes: values.notes || null };
}

export async function addShoppingItem(userId: string, values: ShoppingItemValues): Promise<void> {
  const { error } = await supabase.from("shopping_items").insert({ ...toRow(values), user_id: userId });
  if (error) throw new Error("We couldn't save that item. Please try again.");
}

async function changeItem(id: string, change: Partial<ReturnType<typeof toRow>> & { purchased?: boolean }): Promise<void> {
  const { data, error } = await supabase.from("shopping_items").update(change).eq("id", id).select("id");
  if (error || data.length === 0) throw new Error("We couldn't update that item. Please try again.");
}

export const updateShoppingItem = (id: string, values: ShoppingItemValues) => changeItem(id, toRow(values));
export const setShoppingItemPurchased = (id: string, purchased: boolean) => changeItem(id, { purchased });

export async function deleteShoppingItem(id: string): Promise<void> {
  const { data, error } = await supabase.from("shopping_items").delete().eq("id", id).select("id");
  if (error || data.length === 0) throw new Error("We couldn't delete that item. Please try again.");
}
