import { z } from "zod";

export const chatLanguageSchema = z.enum(["en", "zh", "de"]);

export function chatReplyLanguage(lang: z.infer<typeof chatLanguageSchema>) {
  return { en: "English", zh: "Chinese (简体中文)", de: "German (Deutsch)" }[lang];
}