import { PriceList, PriceOverview } from "@/components/site/PriceList";
import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/Section";
import { Button } from "@/components/ui/button";
import { validatePriceSearch, priceText } from "@/data/pricelist";
import { useLang, useT } from "@/lib/i18n";

export const Route = createFileRoute("/products/")({
  validateSearch: validatePriceSearch,
  head: () => ({
    meta: [
      { title: "Edelstahl 304 / A2 — 866 Produkte & Preise | Xiangjinxin" },
      { name: "description", content: "866 Edelstahl-304/A2-Positionen: Schrauben, Muttern, Unterlegscheiben und Federringe. Richtpreise vom 06.12.2026, DDP Deutschland." },
      { property: "og:title", content: "Edelstahl 304 / A2 — Produktliste" },
      { property: "og:description", content: "866 Positionen mit Spezifikationen, Gewichten und DDP-Deutschland-Richtpreisen." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/products" }],
  }),
  component: ProductsIndex,
});

function ProductsIndex() {
  const { lang } = useLang();
  const c = priceText[lang];
  const t = useT();
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  return <>
    <PageHero eyebrow={t("Product Portfolio")} title={c.title} intro={c.intro}>
      <Button asChild><Link to="/rfq">{t("Open RFQ List")}</Link></Button>
    </PageHero>
    <PriceOverview />
    <PriceList search={search} onSearch={(value) => { void navigate({ search: value, replace: true, resetScroll: false }); }} />
  </>;
}
