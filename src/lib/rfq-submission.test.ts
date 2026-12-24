import { test } from "node:test";
import { strict as assert } from "node:assert";
import { parseRfqForm, rfqVariants, storeAndNotify } from "./rfq-submission";
function form(variant = "product") {
  const data = new FormData();
  for (const [key, value] of Object.entries({
    variant,
    language: "de",
    name: "Test",
    company: "Test GmbH",
    email: "test@example.com",
    country: "Deutschland",
    message: "100 Stück M4",
    quantity: "100",
  }))
    data.set(key, value);
  return data;
}
test("all six inquiry types preserve contact and technical details", () => {
  for (const variant of rfqVariants) {
    const { input } = parseRfqForm(form(variant));
    assert.equal(input.variant, variant);
    assert.equal(input.details["quantity"], "100");
    assert.equal(input.email, "test@example.com");
  }
});
test("invalid email and unsafe attachment types cannot be submitted", () => {
  const data = form();
  data.set("email", "invalid");
  assert.throws(() => parseRfqForm(data));
  data.set("email", "test@example.com");
  data.append("files", new File(["code"], "bad.html"));
  assert.throws(() => parseRfqForm(data));
});
test("notification runs only after successful storage", async () => {
  const events: string[] = [];
  await storeAndNotify(
    async () => {
      events.push("stored");
    },
    async () => {
      events.push("emailed");
    },
    false,
  );
  assert.deepEqual(events, ["stored", "emailed"]);
  await assert.rejects(
    storeAndNotify(
      async () => {
        throw new Error("storage failed");
      },
      async () => {
        events.push("wrong");
      },
      false,
    ),
  );
  assert.equal(events.includes("wrong"), false);
});
test("unsent notification preserves successful submission and honeypot skips notification", async () => {
  assert.deepEqual(
    await storeAndNotify(
      async () => {},
      async () => ({ sent: false }),
      false,
    ),
    { ok: true },
  );
  let emailed = false;
  await storeAndNotify(
    async () => {},
    async () => {
      emailed = true;
    },
    true,
  );
  assert.equal(emailed, false);
});
