import { NextRequest, NextResponse } from "next/server";
import { requireCronSecret, isErrorResponse } from "@/proxy";

export async function POST(req: NextRequest) {
  const result = await requireCronSecret(req);
  if (isErrorResponse(result)) return result;

  // TODO: Iterate synced users and pull Google Calendar events
  return NextResponse.json({ message: "Calendar sync not yet implemented" }, { status: 501 });
}
