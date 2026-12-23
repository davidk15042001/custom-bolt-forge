import { describe, test } from "node:test";
import { strict as assert } from "node:assert";
import { COMPANY_PHONE, COMPANY_PHONE_URI, COMPANY_WHATSAPP_URL } from "./contact";

describe("company contact number", () => {
  test("telephone uses the supplied company number", () => {
    assert.equal(COMPANY_PHONE, "+4917641474606");
    assert.equal(COMPANY_PHONE_URI, "tel:+4917641474606");
  });

  test("WhatsApp uses the supplied company number", () => {
    assert.equal(COMPANY_WHATSAPP_URL, "https://wa.me/4917641474606");
  });
});