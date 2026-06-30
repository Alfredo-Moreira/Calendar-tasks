import { connectDB } from "@/lib/db/connect";
import {
  User,
  Task,
  CalendarEvent,
  PushSubscription,
} from "@/lib/db/models";

export async function createUser(data: {
  name: string;
  email?: string;
  role: "head" | "adult" | "child";
  householdId?: string;
  googleId?: string;
  avatarUrl?: string;
  inviteStatus?: "pending" | "accepted" | "none";
}) {
  await connectDB();
  const user = await User.create(data);
  return user.toObject();
}

export async function getUserById(id: string) {
  await connectDB();
  return User.findById(id).lean();
}

export async function getUserByGoogleId(googleId: string) {
  await connectDB();
  return User.findOne({ googleId }).lean();
}

export async function getUsersByHousehold(householdId: string) {
  await connectDB();
  return User.find({ householdId }).lean();
}

export async function updateUser(
  id: string,
  data: Record<string, unknown>
) {
  await connectDB();
  return User.findByIdAndUpdate(id, data, { new: true }).lean();
}

export async function deleteUser(id: string) {
  await connectDB();

  await Task.updateMany({ assignedTo: id }, { $unset: { assignedTo: "" } });
  await CalendarEvent.deleteMany({ userId: id });
  await PushSubscription.deleteMany({ userId: id });

  return User.findByIdAndDelete(id).lean();
}

export async function promoteToHead(id: string) {
  await connectDB();
  return User.findByIdAndUpdate(id, { role: "head" }, { new: true }).lean();
}

export async function getNextColorIndex(householdId: string): Promise<number> {
  await connectDB();
  const count = await User.countDocuments({ householdId });
  return count;
}
