import type { Category, Product } from "@/data/catalog";

/** Search both the source catalog and the language currently displayed. */
export function catalogSearchText(product: Product, category: Category, t: (text: string) => string) {
  const values = [product.name, product.summary, category.name,
    ...product.specs.map((spec) => spec.value), ...product.applications];
  return [...values, ...values.map(t)].join(" ").toLocaleLowerCase();
}