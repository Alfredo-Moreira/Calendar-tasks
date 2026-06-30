import { NextResponse } from "next/server";
import { requireHead, isErrorResponse } from "@/proxy";
import { createKioskSession } from "@/lib/functions/kiosk-session";

export async function POST() {
  const user = await requireHead();
  if (isErrorResponse(user)) return user;

  const session = await createKioskSession(
    user.householdId!.toString(),
    user._id.toString()
  );

  const response = NextResponse.json(session, { status: 201 });
  response.cookies.set("kiosk-device-token", session.deviceToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 60 * 60 * 24 * 365, // 1 year
  });

  return response;
}
