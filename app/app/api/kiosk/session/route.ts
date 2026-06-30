import { NextRequest, NextResponse } from "next/server";
import { requireKioskSession, isErrorResponse } from "@/proxy";

export async function GET(req: NextRequest) {
  const session = await requireKioskSession(req);
  if (isErrorResponse(session)) return session;

  return NextResponse.json(session);
}
