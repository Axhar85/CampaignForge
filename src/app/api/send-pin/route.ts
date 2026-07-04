import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { phoneNumber } = await request.json();

  return NextResponse.json({
    phoneNumber,
    message: "PIN sent through mock operator gateway",
    expiresInSeconds: 120
  });
}
