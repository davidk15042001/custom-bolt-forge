import { test } from "node:test";
import { strict as assert } from "node:assert";
import { retainCurrentRfqItems } from "./rfq";
import { priceList, priceRfqItem } from "@/data/pricelist";
import { categories } from "@/data/catalog";
test("retired products and old price positions cannot survive the catalogue replacement", () => {
  const current = { ...priceRfqItem(priceList[0]!), quantity: "100", note: "" };
  assert.deepEqual(retainCurrentRfqItems([
    current, { ...current, id: "pricelist-1" }, { ...current, id: "bolts/high-strength-bolts" },
    { ...current, id: "pricelist-304-20261206-1", pricePosition: 2 },
  ]), [current]);
  assert.equal(categories.length, 3);
  assert.equal(categories.some((c) => c.slug === "solar-fasteners"), false);
});
