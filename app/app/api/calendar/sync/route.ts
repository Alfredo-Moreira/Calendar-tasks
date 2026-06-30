import { NextResponse } from "next/server";
import { requireSyncedUser, isErrorResponse } from "@/proxy";

export async function POST() {
  const user = await requireSyncedUser();
  if (isErrorResponse(user)) return user;

  // TODO: Implement Google Calendar API sync for the authenticated user
  return NextResponse.json({ message: "Calendar sync not yet implemented" }, { status: 501 });
}
