import { describe, expect, it } from "vitest";
import { getSubscriptionResult } from "./subscription";

describe("getSubscriptionResult", () => {
  it("rejects incorrect PIN values", () => {
    expect(getSubscriptionResult("+971501234567", "9999")).toBe("incorrect_pin");
  });

  it("returns deterministic operator outcomes from the phone number", () => {
    expect(getSubscriptionResult("+971501234560", "1234")).toBe("success");
    expect(getSubscriptionResult("+971501234563", "1234")).toBe("user_blocked");
  });
});
