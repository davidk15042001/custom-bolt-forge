import { createServerFn } from "@tanstack/react-start";
import { parseRfqForm } from "./rfq-submission";

export const submitRfq = createServerFn({ method: "POST" })
  .inputValidator(parseRfqForm)
  .handler(async ({ data }) => {
    const { saveRfq } = await import("./rfq-submission.server");
    return saveRfq(data);
  });
