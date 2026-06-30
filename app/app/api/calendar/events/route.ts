import { NextResponse } from "next/server";
import { requireMember, isErrorResponse } from "@/proxy";
import { getEventsByHousehold, getEventsByUser } from "@/lib/functions/calendar-event";

export async function GET(req: Request) {
  const user = await requireMember();
  if (isErrorResponse(user)) return user;

  const { searchParams } = new URL(req.url);
  const start = searchParams.get("start");
  const end = searchParams.get("end");
  const userId = searchParams.get("userId");

  if (!start || !end) {
    return NextResponse.json(
      { error: "start and end query params required" },
      { status: 400 }
    );
  }

  const startDate = new Date(start);
  const endDate = new Date(end);

  if (userId) {
    const events = await getEventsByUser(userId, startDate, endDate);
    return NextResponse.json(events);
  }

  const events = await getEventsByHousehold(
    user.householdId!.toString(),
    startDate,
    endDate
  );
  return NextResponse.json(events);
}
