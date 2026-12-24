import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Section } from "./Section";
import { useLang, useT } from "@/lib/i18n";
import { useRfq } from "@/lib/rfq";
import {
  priceList,
  priceText,
  priceImages,
  familyLabel,
  versionLabel,
  formatPrice,
  filterPrices,
  incompleteReference,
  priceRfqItem,
  type PriceSearch,
} from "@/data/pricelist";
import pdf from "@/assets/stainless-304-ddp-germany.pdf.asset.json";
export function PriceList({
  category,
  search,
  onSearch,
}: {
  category?: string;
  search: PriceSearch;
  onSearch: (value: PriceSearch) => void;
}) {
  const { lang } = useLang();
  const c = priceText[lang];
  const { items, add } = useRfq();
  const scoped = priceList.filter((r) => !category || r.category === category);
  if (!scoped.length) return null;
  const rows = filterPrices(category, search, lang);
  const pages = Math.max(1, Math.ceil(rows.length / 20));
  const page = Math.max(1, Math.min(pages, Math.floor(search.pp ?? 1)));
  const shown = rows.slice((page - 1) * 20, page * 20);
  return (
    <Section id="prices" tone="muted" eyebrow={c.pricing} title={c.title} intro={c.intro}>
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        {[...new Set(scoped.map((r) => r.category))].map((cat) => (
          <figure key={cat} className="overflow-hidden border border-border bg-card">
            <img
              src={priceImages[cat]}
              alt={familyLabel(
                scoped.find((r) => r.category === cat)!,
                lang,
              )}
              width={1536}
              height={1024}
              loading="lazy"
              className="aspect-[3/2] w-full object-cover"
            />
            <figcaption className="p-3 text-xs text-muted-foreground">{c.image}</figcaption>
          </figure>
        ))}
      </div>
      <p className="mb-4 border border-primary/30 bg-primary/5 p-3 text-sm font-semibold">{c.reference}</p>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <span className="border border-primary/30 bg-primary/5 px-3 py-2 text-sm font-semibold text-primary">
          {c.delivery} · {c.unit}
        </span>
        <Button variant="outline" asChild>
          <a href={pdf.url} download="Edelstahl-304-A2-DDP-Deutschland.pdf">
            {c.download}
          </a>
        </Button>
      </div>
      <div className="mb-4 grid gap-3 md:grid-cols-3">
        <Input
          aria-label={c.search}
          placeholder={c.search}
          value={search.pq ?? ""}
          onChange={(e) => onSearch({ ...search, pq: e.target.value, pp: 1 })}
        />
        <select
          aria-label={c.size}
          className="h-10 min-w-0 border border-border bg-background px-3 text-sm"
          value={search.ps ?? ""}
          onChange={(e) => onSearch({ ...search, ps: e.target.value, pp: 1 })}
        >
          <option value="">
            {c.size} — {c.all}
          </option>
          {[...new Set(scoped.map((r) => r.size))].map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <select
          aria-label={c.standard}
          className="h-10 min-w-0 border border-border bg-background px-3 text-sm"
          value={search.pk ?? ""}
          onChange={(e) => onSearch({ ...search, pk: e.target.value, pp: 1 })}
        >
          <option value="">{c.all}</option>
          {[...new Set(scoped.map((r) => r.standard))].map((s) => (
            <option key={s} value={s}>
              {versionLabel(
                scoped.find((r) => r.standard === s)!,
                lang,
              )}
            </option>
          ))}
        </select>
      </div>
      <p className="mb-3 text-sm text-muted-foreground">
        {rows.length} {c.results}
      </p>
      <div className="overflow-x-auto border border-border bg-card">
        <table className="w-full min-w-[760px] text-sm">
          <thead className="bg-secondary text-left">
            <tr>
              {[c.position, c.standard, c.size, c.length, c.weight, c.unit, c.unitPrice, c.kgPrice, ""].map((h, i) => (
                <th key={i} className="px-4 py-3">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {shown.map((r) => (
              <tr
                key={r.position}
                className="border-t border-border"
                data-testid={`price-${r.position}`}
              >
                <td className="px-4 py-3 text-muted-foreground">{r.position}</td>
                <td className="px-4 py-3">
                  <p className="font-medium">{familyLabel(r, lang)}</p>
                  <p>{versionLabel(r, lang)}</p>
                  {incompleteReference(r) && (
                    <p className="mt-1 text-xs text-muted-foreground">{c.incomplete}</p>
                  )}
                </td>
                <td className="spec-value px-4 py-3">{r.size}</td>
                <td className="spec-value px-4 py-3">{r.length || "—"}</td>
                <td className="whitespace-nowrap px-4 py-3">{new Intl.NumberFormat(lang === "de" ? "de-DE" : "en-GB", { minimumFractionDigits: 2 }).format(r.weightKg)}</td>
                <td className="whitespace-nowrap px-4 py-3 font-semibold text-primary">
                  {formatPrice(r.priceCents, lang)}
                </td>
                <td className="whitespace-nowrap px-4 py-3">{new Intl.NumberFormat(lang === "de" ? "de-DE" : "en-GB", { minimumFractionDigits: 4, maximumFractionDigits: 4 }).format(r.unitPrice)}</td>
                <td className="whitespace-nowrap px-4 py-3">{formatPrice(Math.round(r.pricePerKg * 100), lang)}</td>
                <td className="px-4 py-3">
                  <Button
                    size="sm"
                    variant={
                      items.some((i) => i.id === priceRfqItem(r).id)
                        ? "secondary"
                        : "default"
                    }
                    onClick={() => add(priceRfqItem(r))}
                  >
                    {items.some((i) => i.id === priceRfqItem(r).id) ? c.added : c.add}
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!shown.length && <p className="p-6">{c.empty}</p>}
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <Button
          variant="outline"
          disabled={page === 1}
          onClick={() => onSearch({ ...search, pp: page - 1 })}
        >
          {c.prev}
        </Button>
        <span className="text-sm">
          {c.page} {page} / {pages}
        </span>
        <Button
          variant="outline"
          disabled={page === pages}
          onClick={() => onSearch({ ...search, pp: page + 1 })}
        >
          {c.next}
        </Button>
      </div>
      <p className="mt-5 text-xs leading-relaxed text-muted-foreground">{c.notes}</p>
      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{c.source}</p>
    </Section>
  );
}
export function PriceOverview() {
  const { lang } = useLang();
  const t = useT();
  const c = priceText[lang];
  return (
    <Section eyebrow={c.pricing} title={c.pdf} intro={`${c.scope} ${c.reference}`}>
      <div className="grid gap-4 md:grid-cols-3">
        {["bolts", "nuts", "anchor-bolts"].map((cat) => (
          <article key={cat} className="overflow-hidden border border-border bg-card">
            <img
              src={priceImages[cat]}
              alt={
                cat === "bolts"
                  ? t("Bolts")
                  : cat === "nuts"
                    ? t("Nuts")
                    : t("Washers, Spring Washers & Special Washers")
              }
              width={1536}
              height={1024}
              loading="lazy"
              className="aspect-[3/2] w-full object-cover"
            />
            <div className="p-5">
              <h3 className="text-lg font-semibold">
                {cat === "bolts"
                  ? t("Bolts")
                  : cat === "nuts"
                    ? t("Nuts")
                    : t("Washers, Spring Washers & Special Washers")}
              </h3>
              <p className="my-3 text-sm text-muted-foreground">
                {priceList.filter((r) => r.category === cat).length} {c.results} · {c.delivery}
              </p>
              <Button asChild variant="outline">
                <Link to="/products/$category" params={{ category: cat }} hash="prices">
                  {c.browse}
                </Link>
              </Button>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
