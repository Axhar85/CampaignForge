import { NextResponse } from "next/server";
import { getSubscriptionResult } from "@/lib/subscription";

export async function POST(request: Request) {
  const { phoneNumber, pin } = await request.json();
  const result = getSubscriptionResult(phoneNumber, pin);

  return NextResponse.json({
    result,
    success: result === "success"
  });
}
