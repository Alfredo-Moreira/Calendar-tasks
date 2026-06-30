import { nanoid } from "nanoid";
import { connectDB } from "@/lib/db/connect";
import { Household, User } from "@/lib/db/models";

export function generateInviteCode(): string {
  return nanoid(10);
}

export async function createHousehold(name: string, creatorUserId: string) {
  await connectDB();

  const household = await Household.create({
    name,
    inviteCode: generateInviteCode(),
  });

  await User.findByIdAndUpdate(creatorUserId, {
    householdId: household._id,
    role: "head",
  });

  return household.toObject();
}

export async function getHouseholdById(id: string) {
  await connectDB();
  return Household.findById(id).lean();
}

export async function updateHousehold(
  id: string,
  data: { name?: string }
) {
  await connectDB();
  return Household.findByIdAndUpdate(id, data, { new: true }).lean();
}
