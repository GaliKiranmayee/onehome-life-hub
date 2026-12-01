import { describe, expect, it } from "vitest";

import { shoppingItemSchema, summariseShopping } from "@/lib/shopping";

const valid = { name: "Apples", category: "Vegetables & Fruit", quantity: "6", notes: "" };

describe("shopping item rules", () => {
  it("accepts a name, category and quantity, with notes left empty", () => {
    expect(shoppingItemSchema.safeParse(valid).success).toBe(true);
  });

  it("requires an item name", () => {
    expect(shoppingItemSchema.safeParse({ ...valid, name: "   " }).success).toBe(false);
  });

  it("requires a quantity", () => {
    expect(shoppingItemSchema.safeParse({ ...valid, quantity: "" }).success).toBe(false);
  });

  it("rejects a category that is not on the list", () => {
    expect(shoppingItemSchema.safeParse({ ...valid, category: "Spaceships" }).success).toBe(false);
  });
});

describe("shopping totals", () => {
  it("splits items into pending and purchased and counts them", () => {
    const summary = summariseShopping([
      { id: "1", purchased: false },
      { id: "2", purchased: true },
      { id: "3", purchased: false },
    ]);
    expect(summary.total).toBe(3);
    expect(summary.purchasedCount).toBe(1);
    expect(summary.pending.map((i) => i.id)).toEqual(["1", "3"]);
    expect(summary.purchased.map((i) => i.id)).toEqual(["2"]);
  });
});
