import { NextResponse } from "next/server";
import { campaigns } from "@/lib/mock-data";

export function GET() {
  return NextResponse.json({ campaigns });
}

export async function POST(request: Request) {
  const body = await request.json();

  return NextResponse.json(
    {
      campaign: {
        id: `cf-${Date.now()}`,
        status: "draft",
        ...body
      }
    },
    { status: 201 }
  );
}
