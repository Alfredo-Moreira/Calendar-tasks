import { connectDB } from "@/lib/db/connect";
import { Household, User, Task, CalendarEvent } from "@/lib/db/models";

export async function getAppStats() {
  await connectDB();
  const [households, members, tasks, events] = await Promise.all([
    Household.countDocuments(),
    User.countDocuments(),
    Task.countDocuments(),
    CalendarEvent.countDocuments(),
  ]);
  return { households, members, tasks, events };
}
