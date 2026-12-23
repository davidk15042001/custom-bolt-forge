import { describe, test } from "node:test";
import { strict as assert } from "node:assert";
import { chatLanguageSchema, chatReplyLanguage } from "./chat-language";

describe("chat follows the website language", () => {
  test("German selection requests German replies", () => {
    assert.equal(chatReplyLanguage(chatLanguageSchema.parse("de")), "German (Deutsch)");
  });
  test("English selection keeps English replies", () => {
    assert.equal(chatReplyLanguage(chatLanguageSchema.parse("en")), "English");
  });
  test("Chinese selection keeps Chinese replies", () => {
    assert.equal(chatReplyLanguage(chatLanguageSchema.parse("zh")), "Chinese (简体中文)");
  });
});