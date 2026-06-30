import { connectDB } from "@/lib/db/connect";
import { PushSubscription } from "@/lib/db/models";

export async function createPushSubscription(data: {
  userId: string;
  householdId: string;
  endpoint: string;
  p256dh: string;
  auth: string;
}) {
  await connectDB();
  const sub = await PushSubscription.create(data);
  return sub.toObject();
}

export async function getSubscriptionsByUser(userId: string) {
  await connectDB();
  return PushSubscription.find({ userId }).lean();
}

export async function getSubscriptionsByHousehold(householdId: string) {
  await connectDB();
  return PushSubscription.find({ householdId }).lean();
}

export async function deletePushSubscription(id: string) {
  await connectDB();
  return PushSubscription.findByIdAndDelete(id).lean();
}

export async function deleteSubscriptionsByUser(userId: string) {
  await connectDB();

  const result = await PushSubscription.deleteMany({ userId });
  return result.deletedCount;
}
