import { NextRequest, NextResponse } from "next/server";
import { requireCronSecret, isErrorResponse } from "@/proxy";
import { deleteCompletedTasksOlderThan } from "@/lib/functions/task";
import { deleteEventsBefore } from "@/lib/functions/calendar-event";

export async function POST(req: NextRequest) {
  const result = await requireCronSecret(req);
  if (isErrorResponse(result)) return result;

  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - 90);

  const [deletedTasks, deletedEvents] = await Promise.all([
    deleteCompletedTasksOlderThan(30),
    deleteEventsBefore(cutoff),
  ]);

  return NextResponse.json({ deletedTasks, deletedEvents });
}
