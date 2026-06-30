import { connectDB } from "@/lib/db/connect";
import { CalendarEvent, User } from "@/lib/db/models";

export async function upsertCalendarEvent(data: {
  householdId: string;
  userId: string;
  googleEventId: string;
  title: string;
  description?: string;
  location?: string;
  startTime: Date;
  endTime: Date;
  allDay?: boolean;
  recurrence?: string;
  status?: "confirmed" | "tentative" | "cancelled";
}) {
  await connectDB();

  const event = await CalendarEvent.findOneAndUpdate(
    { userId: data.userId, googleEventId: data.googleEventId },
    { ...data, syncedAt: new Date() },
    { upsert: true, new: true }
  ).lean();

  return event;
}

export async function getEventsByHousehold(
  householdId: string,
  startDate: Date,
  endDate: Date
) {
  await connectDB();

  return CalendarEvent.find({
    householdId,
    startTime: { $lte: endDate },
    endTime: { $gte: startDate },
  }).lean();
}

export async function getEventsByUser(
  userId: string,
  startDate: Date,
  endDate: Date
) {
  await connectDB();

  return CalendarEvent.find({
    userId,
    startTime: { $lte: endDate },
    endTime: { $gte: startDate },
  }).lean();
}

export async function deleteEventsBefore(date: Date) {
  await connectDB();

  const result = await CalendarEvent.deleteMany({
    endTime: { $lt: date },
  });

  return result.deletedCount;
}

export async function deleteEventsByUser(userId: string) {
  await connectDB();

  const result = await CalendarEvent.deleteMany({ userId });
  return result.deletedCount;
}
