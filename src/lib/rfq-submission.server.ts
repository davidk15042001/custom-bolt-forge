import { notifyOwner } from "@lovable.dev/email-js";
import { storeAndNotify, type Submission } from "./rfq-submission";

const variantNames = {
  product: "Produktanfrage",
  bom: "BOM-Anfrage",
  custom: "Zeichnungsanfrage",
  project: "Projektanfrage",
  distributor: "Händleranfrage",
  general: "Allgemeine Anfrage",
};
export async function saveRfq({ input, files }: { input: Submission; files: File[] }) {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const id = crypto.randomUUID();
  const attachments: { name: string; path: string; size: number }[] = [];
  const suspectedSpam = Boolean(input.trap);
  try {
    if (!suspectedSpam)
      for (const [index, file] of files.entries()) {
        const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_").slice(-160);
        const path = `${id}/${index}-${safeName}`;
        const { error } = await supabaseAdmin.storage
          .from("rfq-attachments")
          .upload(path, file, { contentType: "application/octet-stream" });
        if (error) throw new Error("Attachment storage failed");
        attachments.push({ name: file.name, path, size: file.size });
      }
    return await storeAndNotify(
      async () => {
        const { error } = await supabaseAdmin.from("rfq_submissions").insert({
          id,
          variant: input.variant,
          language: input.language,
          name: input.name,
          company: input.company,
          email: input.email,
          phone: input.phone,
          country: input.country,
          details: input.details,
          attachments,
          suspected_spam: suspectedSpam,
        });
        if (error) throw new Error("Request storage failed");
      },
      async () => {
        const links = await Promise.all(
          attachments.map(async (file) => {
            const { data } = await supabaseAdmin.storage
              .from("rfq-attachments")
              .createSignedUrl(file.path, 7 * 24 * 60 * 60, { download: true });
            return `${file.name}: ${data?.signedUrl ?? "Im privaten Anhangspeicher verfügbar"}`;
          }),
        );
        await notifyOwner(
          {
            subject: `Neue Angebotsanfrage — ${variantNames[input.variant]}`,
            text: `Neue Angebotsanfrage\nReferenz: ${id}\nArt: ${variantNames[input.variant]}\nSprache: ${input.language}\nName: ${input.name}\nFirma: ${input.company}\nE-Mail: ${input.email}\nTelefon: ${input.phone}\nLand: ${input.country}\n\n${Object.entries(
              input.details,
            )
              .filter(([, value]) => value)
              .map(([key, value]) => `${key}: ${value}`)
              .join("\n")}\n\nAnhänge (Links 7 Tage gültig):\n${links.join("\n") || "Keine"}`,
            replyTo: input.email,
          },
          { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `rfq-${id}` },
        );
      },
      suspectedSpam,
    );
  } catch {
    if (attachments.length)
      await supabaseAdmin.storage
        .from("rfq-attachments")
        .remove(attachments.map((file) => file.path));
    return { ok: false as const };
  }
}
