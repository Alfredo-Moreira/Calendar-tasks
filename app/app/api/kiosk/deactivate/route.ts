import { NextRequest, NextResponse } from "next/server";
import { requireKioskSession, isErrorResponse } from "@/proxy";
import { deactivateKioskSession } from "@/lib/functions/kiosk-session";

export async function POST(req: NextRequest) {
  const session = await requireKioskSession(req);
  if (isErrorResponse(session)) return session;

  await deactivateKioskSession(session.deviceToken);

  const response = NextResponse.json({ success: true });
  response.cookies.delete("kiosk-device-token");
  return response;
}
