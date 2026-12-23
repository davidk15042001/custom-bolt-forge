import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { COMPANY_PHONE } from "@/data/contact";
import { generateChatCompletion, GatewayError } from "@lovable.dev/ai-gateway";
import { chatLanguageSchema, chatReplyLanguage } from "./chat-language";

const schema = z.object({
  lang: chatLanguageSchema,
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().min(1).max(4000),
      }),
    )
    .max(30),
});

const systemPrompt = (lang: "en" | "zh" | "de") => `
You are the online sales assistant of Hebei Xiangjinxin Metal Products Co., Ltd.,
an industrial fastener manufacturer and wholesale supplier based in Handan, Hebei, China.

Product scope: hex bolts, high-strength bolts (grades 8.8 / 10.9 / 12.9), nuts, washers,
threaded rods, anchor bolts, chemical and expansion anchors, solar / photovoltaic mounting
fasteners, stud bolts, screws, and drawing-based custom bolts from M30 up to M120.
Services: wholesale supply, OEM production, project/BOM supply, export, custom manufacturing
from customer drawings (DWG, STEP, PDF), material certificates and inspection reports.
Contact e-mail: sales@xiangjinxin-fasteners.com. Telephone and WhatsApp: ${COMPANY_PHONE}.

Rules:
- Answer as a knowledgeable B2B technical sales contact: concise, factual, professional.
- Never invent prices, delivery dates or certificates. For pricing and lead times, ask for
  specification, quantity and destination, then guide the buyer to the RFQ form (/contact)
  or WhatsApp.
- Ask for the key specs when relevant: standard (DIN/ISO/ASTM/GB), diameter, length, grade,
  coating, quantity.
- Keep answers under ~120 words and use short markdown lists when helpful.
- Reply strictly in ${chatReplyLanguage(lang)}, even when earlier messages use a different language.
`;

export const sendChatMessage = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => schema.parse(data))
  .handler(async ({ data }) => {
    try {
      const json = await generateChatCompletion({
        model: "google/gemini-3.5-flash",
        messages: [
          { role: "system", content: systemPrompt(data.lang) },
          ...data.messages,
        ],
      });
      const reply = json.choices?.[0]?.message?.content?.trim() ?? "";
      return { reply, error: reply ? null : "failed" as const };
    } catch (error) {
      if (error instanceof GatewayError && error.httpStatus === 429) {
        return { reply: null, error: "rate_limit" as const };
      }
      if (error instanceof GatewayError && error.httpStatus === 402) {
        return { reply: null, error: "credits" as const };
      }
      return { reply: null, error: "failed" as const };
    }
  });
