import { z } from "zod";

export const rfqVariants = [
  "product",
  "bom",
  "custom",
  "project",
  "distributor",
  "general",
] as const;
export const rfqAccepts = {
  product: ".pdf,.xls,.xlsx,.csv,.jpg,.jpeg,.png",
  bom: ".xls,.xlsx,.csv,.pdf",
  custom: ".pdf,.dwg,.dxf,.step,.stp,.jpg,.jpeg,.png,.xlsx",
  project: ".pdf,.xls,.xlsx,.csv,.doc,.docx",
  distributor: ".pdf,.xlsx,.csv",
  general: ".pdf,.jpg,.jpeg,.png,.xlsx",
};
const detailNames = [
  "website",
  "buyerType",
  "market",
  "category",
  "diameter",
  "length",
  "thread",
  "grade",
  "material",
  "surface",
  "standard",
  "quantity",
  "annual",
  "delivery",
  "application",
  "markets",
  "years",
  "existing",
  "customers",
  "productsSold",
  "warehouses",
  "channels",
  "annualPurchase",
  "interests",
  "coopDate",
  "message",
] as const;
const text = (max: number) => z.string().trim().max(max);
export const submissionSchema = z.object({
  variant: z.enum(rfqVariants),
  language: z.enum(["de", "en", "zh"]),
  name: text(100).min(1),
  company: text(120).min(1),
  email: text(160).email(),
  phone: text(60),
  country: text(80).min(1),
  trap: text(200),
  details: z.record(text(2000)),
});
export type Submission = z.infer<typeof submissionSchema>;
export function parseRfqForm(value: unknown) {
  if (!(value instanceof FormData)) throw new Error("Invalid form");
  const get = (key: string) => String(value.get(key) ?? "");
  const input = submissionSchema.parse({
    variant: get("variant"),
    language: get("language"),
    name: get("name"),
    company: get("company"),
    email: get("email"),
    phone: get("phone"),
    country: get("country"),
    trap: get("trap"),
    details: Object.fromEntries(detailNames.map((key) => [key, get(key)])),
  });
  const files = value
    .getAll("files")
    .filter((file): file is File => typeof file !== "string" && file.size > 0);
  if (files.length > 10 || files.reduce((total, file) => total + file.size, 0) > 20 * 1024 * 1024)
    throw new Error("Attachment limit exceeded");
  for (const file of files) {
    const extension = `.${file.name.split(".").pop()?.toLowerCase()}`;
    if (file.size > 10 * 1024 * 1024 || !rfqAccepts[input.variant].split(",").includes(extension))
      throw new Error("Invalid attachment");
  }
  return { input, files };
}

// A notification failure never turns a safely stored request into a failed submission.
export async function storeAndNotify(
  store: () => Promise<void>,
  notify: () => Promise<unknown>,
  suspectedSpam: boolean,
) {
  await store();
  if (!suspectedSpam) {
    try {
      await notify();
    } catch {
      console.error("RFQ owner notification failed after storage");
    }
  }
  return { ok: true as const };
}
