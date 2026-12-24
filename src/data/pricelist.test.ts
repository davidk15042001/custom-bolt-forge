import { describe, test } from "node:test";
import { strict as assert } from "node:assert";
import {
  priceList,
  filterPrices,
  formatPrice,
  priceRfqItem,
  incompleteReference,
  priceItemSummary,
  priceText,
} from "./pricelist";
describe("uploaded prices and specifications", () => {
  test("delivery scope is DDP Germany in all languages", () => {
    assert.equal(priceText.de.delivery, "DDP Deutschland inklusive");
    assert.equal(priceText.en.delivery, "DDP Germany included");
    assert.equal(priceText.zh.delivery, "包含德国DDP配送");
  });
  test("all 866 source positions are retained independently", () => {
    assert.equal(priceList.length, 866);
    assert.equal(new Set(priceList.map((r) => r.position)).size, 866);
  });
  test("hex bolt M4 × 8 costs EUR 7.38 per 1000, with delivery", () => {
    const r = priceList.find((r) => r.position === 1)!;
    assert.equal(r.size, "M4");
    assert.equal(r.length, "8");
    assert.equal(r.priceCents, 738);
    assert.equal(formatPrice(r.priceCents, "de"), "7,38 €");
    assert.match(priceItemSummary(r, "de"), /DDP Deutschland inklusive/);
    assert.ok(!("quantity" in priceRfqItem(r)));
  });
  test("each product is assigned to its existing category", () => {
    assert.equal(filterPrices("bolts", {}, "de").length, 581);
    assert.equal(filterPrices("nuts", {}, "de").length, 222);
    assert.equal(filterPrices("anchor-bolts", {}, "de").length, 63);
  });
  test("German search and exact dimensions work", () => {
    assert.equal(
      filterPrices("bolts", { pq: "Sechskantschrauben", ps: "M4", pk: "DIN 933 / ISO 4017" }, "de")
        .length,
      14,
    );
  });
  test("source weights and unit prices are retained", () => {
    assert.equal(priceList[0]?.weightKg, 1.74);
    assert.equal(priceList[0]?.unitPrice, 0.0074);
    assert.equal(priceList[0]?.pricePerKg, 4.24);
    assert.equal(priceList.find((r) => r.position === 198)?.priceCents, 100916);
    assert.equal(priceList.find((r) => r.position === 681)?.priceCents, 1443);
    assert.ok(priceList.every((r) => r.standard && (!r.length || /^\d+$/.test(r.length))));
    assert.equal(priceList.every((r) => r.material === "304 / A2 / 1.4301"), true);
    assert.equal(priceList.at(-1)?.priceCents, 71379);
  });
  test("dimensions embedded in source category are preserved", () => {
    assert.equal(priceList.find((r) => r.position === 813)?.size, "Φ10*20*1.5");
  });
  test("duplicate specifications with distinct prices are not merged", () => {
    const a = priceList.find((r) => r.position === 582)!;
    const b = priceList.find((r) => r.position === 583)!;
    assert.equal(a.standard, b.standard);
    assert.equal(a.size, b.size);
    assert.notEqual(a.priceCents, b.priceCents);
    assert.notEqual(priceRfqItem(a).id, priceRfqItem(b).id);
  });
  test("truncated references are marked without inventing standards", () => {
    assert.equal(incompleteReference(priceList.find((r) => r.position === 705)!), true);
    assert.equal(incompleteReference(priceList.find((r) => r.position === 713)!), true);
  });
});
