import type { SubscriptionResult } from "./types";

export function getSubscriptionResult(phoneNumber: string, pin: string): SubscriptionResult {
  const lastDigit = Number(phoneNumber.replace(/\D/g, "").slice(-1));

  if (pin !== "1234") {
    return "incorrect_pin";
  }

  if (Number.isNaN(lastDigit)) {
    return "timeout";
  }

  const outcomes: SubscriptionResult[] = [
    "success",
    "already_subscribed",
    "insufficient_funds",
    "user_blocked",
    "timeout",
    "success",
    "success",
    "success",
    "already_subscribed",
    "success"
  ];

  return outcomes[lastDigit] ?? "timeout";
}
