import { z } from "zod";

// Rules for the saved Shopping List: allowed categories, what a valid item looks like, and how items are counted.
export const shoppingCategories = ["Vegetables & Fruit", "Dairy", "Bakery", "Pantry", "Household", "Personal care", "Other"] as const;
export type ShoppingCategory = (typeof shoppingCategories)[number];

export const shoppingItemSchema = z.object({
  name: z.string().trim().min(1, "Enter an item name.").max(80, "Keep the name under 80 characters."),
  category: z.enum(shoppingCategories, { message: "Choose a category." }),
  quantity: z.string().trim().min(1, "Enter a quantity, like 2 or 500 g.").max(30, "Keep the quantity under 30 characters."),
  notes: z.string().trim().max(300, "Keep notes under 300 characters."),
});
export type ShoppingItemValues = z.infer<typeof shoppingItemSchema>;

export const emptyShoppingItem: ShoppingItemValues = { name: "", category: "Vegetables & Fruit", quantity: "1", notes: "" };

export type ShoppingItem = { id: string; name: string; category: string; quantity: string; notes: string | null; purchased: boolean };

export function toShoppingCategory(value: string): ShoppingCategory {
  return shoppingCategories.find((c) => c === value) ?? "Other";
}

export function summariseShopping<T extends Pick<ShoppingItem, "purchased">>(items: readonly T[]) {
  const pending = items.filter((i) => !i.purchased);
  const purchased = items.filter((i) => i.purchased);
  return { pending, purchased, total: items.length, purchasedCount: purchased.length, pendingCount: pending.length };
}
