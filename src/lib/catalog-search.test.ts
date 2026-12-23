import { describe, test } from "node:test";
import { strict as assert } from "node:assert";
import { categories } from "@/data/catalog";
import { catalogSearchText } from "./catalog-search";

describe("search follows the selected language without losing technical terms", () => {
  const category = categories.find((c) => c.slug === "bolts")!;
  const product = category.products.find((p) => p.slug === "hex-bolts")!;
  const german = (value: string) => value === product.name ? "Sechskantschrauben — Klasse 4.8" : value;
  test("German product names are searchable", () => {
    assert.ok(catalogSearchText(product, category, german).includes("sechskantschrauben"));
  });
  test("original product names remain searchable", () => {
    assert.ok(catalogSearchText(product, category, german).includes("hex bolts"));
  });
  test("technical dimensions and grades remain searchable", () => {
    const text = catalogSearchText(product, category, german);
    assert.ok(text.includes("m24"));
    assert.ok(text.includes("4.8"));
  });
});