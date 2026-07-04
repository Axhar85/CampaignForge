import { NextResponse } from "next/server";
import { deviceBreakdown, operatorBreakdown } from "@/lib/mock-data";

export function GET() {
  return NextResponse.json({
    totals: {
      visits: 286460,
      conversionRate: 7.6,
      successfulSubscriptions: 20862,
      failedAttempts: 5364,
      lcpSeconds: 1.8,
      cls: 0.03
    },
    deviceBreakdown,
    operatorBreakdown
  });
}
