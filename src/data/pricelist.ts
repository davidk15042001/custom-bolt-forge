import rows from "./pricelist.json";
import bolts from "@/assets/fastener-bolts.png.asset.json";
import nuts from "@/assets/fastener-nuts.png.asset.json";
import washers from "@/assets/fastener-washers.png.asset.json";
import type { Lang } from "@/lib/i18n";
export const CATALOG_VERSION = "304-20261206";
export const priceList = rows;
export type PriceRow = (typeof rows)[number];
export const priceImages: Record<string, string> = {
  bolts: bolts.url,
  nuts: nuts.url,
  "anchor-bolts": washers.url,
};
export const priceText = {
  en: {
    weight: "Weight kg / 1,000 pcs",
    unitPrice: "EUR / piece",
    kgPrice: "EUR / kg",
    reference: "Reference price · 06 Dec 2026 · current quote required",

    title: "Stainless steel 304 / A2 — prices & specifications",
    intro:
      "866 stainless steel 304 / A2 positions. Reference prices dated 6 December 2026, in EUR per 1,000 pieces. Select a position for a current quotation.",
    delivery: "DDP Germany included",
    unit: "EUR / 1,000 pcs",
    search: "Search position, product, standard or size",
    all: "All specifications",
    size: "Size",
    length: "Length (mm)",
    standard: "Standard / version",
    position: "Pos.",
    add: "Add to RFQ",
    added: "In RFQ List",
    prev: "Previous",
    next: "Next",
    results: "positions",
    notes:
      "Material: 304 / A2 / 1.4301. DDP Germany includes sea freight, customs clearance, antidumping duty and 19% import VAT. Other EU destinations on request. Minimum order: 100 pieces per standard position; drawing parts: 500 pieces. Theoretical weights ±5%; actual weighed weight is binding. Offer validity was 7 days from 6 December 2026: request a current quotation.",
    source:
      "Some versions share the same dimensions but have different prices. Their original position numbers are preserved. Incomplete standard references are marked and must be confirmed.",
    incomplete: "Incomplete reference in source",
    image: "Illustrative product image",
    download: "Download price list (PDF)",
    pdf: "Complete price list",
    browse: "View prices & variants",
    empty: "No matching positions.",
    scope: "Hex bolts, socket head cap screws, nuts, washers and spring washers.",
    pricing: "Stainless steel 304 / A2 · DDP Germany",
    page: "Page",
  },
  de: {
    weight: "Gewicht kg / 1.000 Stück",
    unitPrice: "EUR / Stück",
    kgPrice: "EUR / kg",
    reference: "Richtpreis · 06.12.2026 · aktuelles Angebot erforderlich",

    title: "Edelstahl 304 / A2 — Preise & Spezifikationen",
    intro:
      "866 Positionen aus Edelstahl 304 / A2. Richtpreise vom 06.12.2026 in EUR je 1.000 Stück. Wählen Sie eine Position für ein aktuelles Angebot.",
    delivery: "DDP Deutschland inklusive",
    unit: "EUR / 1.000 Stück",
    search: "Position, Produkt, Norm oder Größe suchen",
    all: "Alle Ausführungen",
    size: "Größe",
    length: "Länge (mm)",
    standard: "Norm / Ausführung",
    position: "Pos.",
    add: "Zur Anfrage hinzufügen",
    added: "In der Anfrageliste",
    prev: "Zurück",
    next: "Weiter",
    results: "Positionen",
    notes:
      "Werkstoff: 304 / A2 / 1.4301. DDP Deutschland inklusive Seefracht, Zollabfertigung, Antidumpingzoll und 19 % Einfuhrumsatzsteuer. Andere EU-Ziele auf Anfrage. Mindestbestellmenge: 100 Stück je Standardposition; Zeichnungsteile: 500 Stück. Gewichte theoretisch ±5 %; verbindlich ist das gewogene Gewicht. Das Angebot galt 7 Tage ab 06.12.2026: bitte ein aktuelles Angebot anfragen.",
    source:
      "Einige Ausführungen haben gleiche Maße, aber unterschiedliche Preise. Die ursprünglichen Positionsnummern bleiben erhalten. Unvollständige Normangaben sind gekennzeichnet und müssen bestätigt werden.",
    incomplete: "Unvollständige Normangabe in der Quelle",
    image: "Symbolisches Produktbild",
    download: "Preisliste herunterladen (PDF)",
    pdf: "Vollständige Preisliste",
    browse: "Preise & Varianten ansehen",
    empty: "Keine passenden Positionen.",
    scope: "Sechskantschrauben, Innensechskantschrauben, Muttern, Unterlegscheiben und Federringe.",
    pricing: "Edelstahl 304 / A2 · DDP Deutschland",
    page: "Seite",
  },
  zh: {
    weight: "重量 kg / 1,000件",
    unitPrice: "欧元 / 件",
    kgPrice: "欧元 / kg",
    reference: "参考价 · 2026年12月6日 · 请申请最新报价",

    title: "不锈钢 304 / A2 — 价格与规格",
    intro: "866项不锈钢304 / A2产品。参考价格日期为2026年12月6日，以欧元计，每1,000件。请选择项目申请最新报价。",
    delivery: "包含德国DDP配送",
    unit: "欧元 / 1,000件",
    search: "搜索编号、产品、标准或尺寸",
    all: "所有规格",
    size: "尺寸",
    length: "长度（毫米）",
    standard: "标准 / 类型",
    position: "编号",
    add: "加入询价单",
    added: "已加入询价单",
    prev: "上一页",
    next: "下一页",
    results: "项",
    notes:
      "材质：304 / A2 / 1.4301。德国DDP包括海运、清关、反倾销税及19%进口增值税。其他欧盟目的地需询价。标准项目最低100件，图纸件最低500件。理论重量±5%，以实际称重为准。原报价自2026年12月6日起有效7天，请申请最新报价。",
    source: "部分型号尺寸相同但价格不同，保留原始编号。不完整的标准标注已标记，须进一步确认。",
    incomplete: "原文件标准标注不完整",
    image: "产品示意图",
    download: "下载价格表（PDF）",
    pdf: "完整价格表",
    browse: "查看价格与规格",
    empty: "没有匹配的项目。",
    scope: "六角螺栓、内六角螺钉、螺母、平垫圈和弹簧垫圈。",
    pricing: "价格包含德国DDP配送",
    page: "页",
  },
};
const versions: Record<string, [string, string]> = {
  "Sechskantmutter DIN 934": ["Hex nut DIN 934", "六角螺母 DIN 934"],
  "Schweißmutter, Sechskant (DIN 929)": ["Hex weld nut (DIN 929)", "六角焊接螺母 (DIN 929)"],
  "Schweißmutter, Vierkant (GB 928)": ["Square weld nut (GB 928)", "方形焊接螺母 (GB 928)"],
  "Hutmutter DIN 1587": ["Cap nut DIN 1587", "盖形螺母 DIN 1587"],
  "Sechskantmutter, hohe Form (GB 6170)": ["High hex nut (GB 6170)", "高型六角螺母 (GB 6170)"],
  "Sechskantmutter mit Kunststoffeinsatz DIN 985": [
    "Nylon insert lock nut DIN 985",
    "尼龙锁紧螺母 DIN 985",
  ],
  "Sechskantmutter, extra hoch (GB 6175)": [
    "Extra-high hex nut (GB 6175)",
    "加高六角螺母 (GB 6175)",
  ],
  "Sechskantmutter Linksgewinde": ["Left-hand thread hex nut", "左旋六角螺母"],
  "Vierkantmutter DIN 557": ["Square nut DIN 557", "方螺母 DIN 557"],
  Käfigmutter: ["Cage nut", "笼式螺母"],
  "Hutmutter mit Kunststoffeinsatz DIN 986": [
    "Nylon insert cap nut DIN 986",
    "尼龙嵌件盖形螺母 DIN 986",
  ],
  "Rändelmutter, halbsechskant (DIN 178806)": [
    "Half-hex knurled nut (DIN 178806)",
    "半六角滚花螺母 (DIN 178806)",
  ],
  "Rändelmutter, konisch": ["Conical knurled nut", "锥形滚花螺母"],
  "Rändelmutter, flach gerändert (DIN 178801)": [
    "Flat knurled nut (DIN 178801)",
    "扁平滚花螺母 (DIN 178801)",
  ],
  "Kronenmutter (GB 6181)": ["Castellated nut (GB 6181)", "开槽螺母 (GB 6181)"],
  "Sechskantmutter mit Flansch DIN 6923": ["Hex flange nut DIN 6923", "六角法兰螺母 DIN 6923"],
  "Sechskantmutter mit Flansch, ohne Verzahnung (DI": [
    "Non-serrated hex flange nut (DI…",
    "无齿六角法兰螺母 (DI…",
  ],
  "Sechskantmutter mit Flansch, selbstsichernd DIN": [
    "Self-locking hex flange nut DIN…",
    "自锁六角法兰螺母 DIN…",
  ],
  "Hutmutter Feingewinde (DIN 1587)": ["Fine-thread cap nut (DIN 1587)", "细牙盖形螺母 (DIN 1587)"],
  "Sechskantmutter Feingewinde (DIN 934)": [
    "Fine-thread hex nut (DIN 934)",
    "细牙六角螺母 (DIN 934)",
  ],
  "Flache Sechskantmutter Feingewinde (DIN 439)": [
    "Fine-thread thin hex nut (DIN 439)",
    "细牙薄六角螺母 (DIN 439)",
  ],
  "Flache Sechskantmutter DIN 439": ["Thin hex nut DIN 439", "薄六角螺母 DIN 439"],
  "Flügelmutter DIN 315": ["Wing nut DIN 315", "蝶形螺母 DIN 315"],
  "Sechskantmutter, metallisch sichernd (GB 6184)": [
    "All-metal lock nut (GB 6184)",
    "全金属锁紧螺母 (GB 6184)",
  ],
  "Unterlegscheibe DIN 125": ["Flat washer DIN 125", "平垫圈 DIN 125"],
  "Unterlegscheibe DIN 9021": ["Large-series washer DIN 9021", "大垫圈 DIN 9021"],
  "Federring (GB 93 / DIN 127)": ["Spring washer (GB 93 / DIN 127)", "弹簧垫圈 (GB 93 / DIN 127)"],
};
export function versionLabel(row: PriceRow, lang: Lang) {
  return lang === "de"
    ? row.standard
    : (versions[row.standard]?.[lang === "zh" ? 1 : 0] ?? row.standard);
}
export function familyLabel(row: PriceRow, lang: Lang) {
  const names: Record<string, [string, string]> = {
    "Hex bolts": ["Sechskantschrauben", "六角螺栓"],
    "Socket head cap screws": ["Innensechskantschrauben", "内六角螺钉"],
    Nuts: ["Muttern", "螺母"],
    "Washers & spring washers": ["Unterlegscheiben & Federringe", "平垫圈与弹簧垫圈"],
  };
  return lang === "en" ? row.family : (names[row.family]?.[lang === "de" ? 0 : 1] ?? row.family);
}
export function formatPrice(cents: number, lang: Lang) {
  return new Intl.NumberFormat(lang === "de" ? "de-DE" : lang === "zh" ? "zh-CN" : "en-GB", {
    style: "currency",
    currency: "EUR",
  }).format(cents / 100);
}
export function incompleteReference(row: PriceRow) {
  return row.standard.endsWith("(DI") || row.standard.endsWith(" DIN");
}
export type PriceSearch = { pq?: string; ps?: string; pk?: string; pp?: number };
export function validatePriceSearch(search: Record<string, unknown>): PriceSearch {
  return {
    ...(typeof search["pq"] === "string" ? { pq: search["pq"] } : {}),
    ...(typeof search["ps"] === "string" ? { ps: search["ps"] } : {}),
    ...(typeof search["pk"] === "string" ? { pk: search["pk"] } : {}),
    ...(typeof search["pp"] === "number" && Number.isFinite(search["pp"])
      ? { pp: search["pp"] }
      : {}),
  };
}
export function filterPrices(category: string | undefined, search: PriceSearch, lang: Lang) {
  const q = (search.pq ?? "").trim().toLowerCase();
  return priceList.filter(
    (r) =>
      (!category || r.category === category) &&
      (!search.ps || r.size === search.ps) &&
      (!search.pk || r.standard === search.pk) &&
      (!q ||
        [
          r.position,
          r.material,
          r.family,
          familyLabel(r, lang),
          r.size,
          r.length,
          r.standard,
          versionLabel(r, lang),
        ]
          .join(" ")
          .toLowerCase()
          .includes(q)),
  );
}
export function priceRfqItem(row: PriceRow) {
  return {
    id: `pricelist-${CATALOG_VERSION}-${row.position}`,
    name: row.family,
    category:
      row.category === "bolts"
        ? "Bolts"
        : row.category === "nuts"
          ? "Nuts"
          : "Washers, Spring Washers & Special Washers",
    spec: `Pos. ${row.position} · ${row.standard} · ${row.size}${row.length ? ` × ${row.length} mm` : ""}`,
    pricePosition: row.position,
  };
}

export function priceItemSummary(row: PriceRow, lang: Lang) {
  const c = priceText[lang];
  return `${row.material} · ${c.position} ${row.position} · ${versionLabel(row, lang)} · ${row.size}${row.length ? ` × ${row.length} mm` : ""} · ${formatPrice(row.priceCents, lang)} / ${c.unit.replace("EUR / ", "").replace("欧元 / ", "")} · ${c.delivery} · ${c.reference}`;
}
