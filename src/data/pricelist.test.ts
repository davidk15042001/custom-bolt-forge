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
  test("delivery scope is Germany and the EU in all languages", () => {
    assert.equal(priceText.de.delivery, "Lieferung nach Deutschland & EU inklusive");
    assert.equal(priceText.en.delivery, "Delivery to Germany & EU included");
    assert.equal(priceText.zh.delivery, "包含德国及欧盟配送");
  });
  test("all 726 source positions are retained independently", () => {
    assert.equal(priceList.length, 726);
    assert.equal(new Set(priceList.map((r) => r.position)).size, 726);
  });
  test("hex bolt M4 × 8 costs EUR 8.04 per 1000, with delivery", () => {
    const r = priceList.find((r) => r.position === 1)!;
    assert.equal(r.size, "M4");
    assert.equal(r.length, "8");
    assert.equal(r.priceCents, 804);
    assert.equal(formatPrice(r.priceCents, "de"), "8,04 €");
    assert.match(priceItemSummary(r, "de"), /Lieferung nach Deutschland & EU inklusive/);
    assert.ok(!("quantity" in priceRfqItem(r)));
  });
  test("each product is assigned to its existing category", () => {
    assert.equal(filterPrices("bolts", {}, "de").length, 445);
    assert.equal(filterPrices("nuts", {}, "de").length, 218);
    assert.equal(filterPrices("anchor-bolts", {}, "de").length, 63);
  });
  test("German search and exact dimensions work", () => {
    assert.equal(
      filterPrices("bolts", { pq: "Sechskantschrauben", ps: "M4", pk: "DIN 933 / ISO 4017" }, "de")
        .length,
      14,
    );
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
