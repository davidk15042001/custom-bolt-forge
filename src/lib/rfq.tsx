import { categories } from "@/data/catalog";
import { CATALOG_VERSION, priceList, priceRfqItem } from "@/data/pricelist";
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type RfqItem = {
  id: string;
  name: string;
  category: string;
  spec: string;
  quantity: string;
  note: string;
  pricePosition?: number;
};

type RfqContextValue = {
  items: RfqItem[];
  add: (
    item: Omit<RfqItem, "quantity" | "note"> & Partial<Pick<RfqItem, "quantity" | "note">>,
  ) => void;
  update: (id: string, patch: Partial<RfqItem>) => void;
  remove: (id: string) => void;
  clear: () => void;
};

const RfqContext = createContext<RfqContextValue | null>(null);
const STORAGE_KEY = "xjx-rfq-list";

const currentIds = new Set([
  ...priceList.map((row) => priceRfqItem(row).id),
  ...categories.flatMap((category) => category.products.map((product) => `${CATALOG_VERSION}/${category.slug}/${product.slug}`)),
]);
export function retainCurrentRfqItems(value: unknown): RfqItem[] {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is RfqItem => item !== null && typeof item === "object" && currentIds.has(item.id) && typeof item.quantity === "string" && typeof item.note === "string" && (item.pricePosition === undefined || item.id === `pricelist-${CATALOG_VERSION}-${item.pricePosition}`));
}

export function RfqProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<RfqItem[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setItems(retainCurrentRfqItems(JSON.parse(raw)));
    } catch {
      /* ignore */
    } finally { setLoaded(true); }
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* ignore */
    }
  }, [items, loaded]);

  const value = useMemo<RfqContextValue>(
    () => ({
      items,
      add: (item) =>
        setItems((prev) =>
          prev.some((p) => p.id === item.id)
            ? prev
            : [...prev, { quantity: "", note: "", ...item }],
        ),
      update: (id, patch) =>
        setItems((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p))),
      remove: (id) => setItems((prev) => prev.filter((p) => p.id !== id)),
      clear: () => setItems([]),
    }),
    [items],
  );

  return <RfqContext.Provider value={value}>{children}</RfqContext.Provider>;
}

export function useRfq() {
  const ctx = useContext(RfqContext);
  if (!ctx) throw new Error("useRfq must be used within RfqProvider");
  return ctx;
}
