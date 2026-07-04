"use client";

import { Check, Loader2, Send } from "lucide-react";
import { useState } from "react";
import { subscriptionStatuses } from "@/lib/mock-data";
import { getSubscriptionResult } from "@/lib/subscription";
import type { SubscriptionResult } from "@/lib/types";

type Step = "phone" | "pin" | "result";

export function SubscriptionFlow({ ctaLabel }: { ctaLabel: string }) {
  const [step, setStep] = useState<Step>("phone");
  const [phone, setPhone] = useState("+971501234560");
  const [pin, setPin] = useState("1234");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SubscriptionResult>("success");

  function sendPin() {
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      setStep("pin");
    }, 450);
  }

  function verifyPin() {
    setLoading(true);
    window.setTimeout(() => {
      setResult(getSubscriptionResult(phone, pin));
      setLoading(false);
      setStep("result");
    }, 450);
  }

  if (step === "phone") {
    return (
      <div className="space-y-3 rounded-lg border border-ink/10 bg-white p-4">
        <h3 className="text-base font-bold text-ink">Enter phone number</h3>
        <input
          className="focus-ring w-full rounded-md border border-ink/15 px-3 py-2 text-sm"
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
          aria-label="Phone number"
        />
        <button
          className="focus-ring inline-flex w-full items-center justify-center gap-2 rounded-md bg-coral px-4 py-2 text-sm font-bold text-white"
          onClick={sendPin}
          type="button"
        >
          {loading ? <Loader2 aria-hidden="true" className="animate-spin" size={16} /> : <Send aria-hidden="true" size={16} />}
          {ctaLabel}
        </button>
      </div>
    );
  }

  if (step === "pin") {
    return (
      <div className="space-y-3 rounded-lg border border-ink/10 bg-white p-4">
        <h3 className="text-base font-bold text-ink">Verify PIN</h3>
        <input
          className="focus-ring w-full rounded-md border border-ink/15 px-3 py-2 text-sm"
          value={pin}
          onChange={(event) => setPin(event.target.value)}
          aria-label="PIN"
        />
        <button
          className="focus-ring inline-flex w-full items-center justify-center gap-2 rounded-md bg-ink px-4 py-2 text-sm font-bold text-white"
          onClick={verifyPin}
          type="button"
        >
          {loading ? <Loader2 aria-hidden="true" className="animate-spin" size={16} /> : <Check aria-hidden="true" size={16} />}
          Verify PIN
        </button>
      </div>
    );
  }

  const isSuccess = result === "success";

  return (
    <div className={`rounded-lg border p-4 ${isSuccess ? "border-moss/20 bg-mint" : "border-coral/25 bg-coral/10"}`}>
      <p className="text-sm font-bold text-ink">{subscriptionStatuses[result]}</p>
      <p className="mt-1 text-xs text-ink/60">Mock operator response: {result}</p>
      <button className="focus-ring mt-3 rounded-md bg-white px-3 py-2 text-sm font-semibold text-ink" onClick={() => setStep("phone")} type="button">
        Try another status
      </button>
    </div>
  );
}
