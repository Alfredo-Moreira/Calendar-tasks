import { nanoid } from "nanoid";
import { connectDB } from "@/lib/db/connect";
import { KioskSession } from "@/lib/db/models";

export async function createKioskSession(
  householdId: string,
  activatedBy: string
) {
  await connectDB();

  const session = await KioskSession.create({
    householdId,
    activatedBy,
    deviceToken: nanoid(32),
  });

  return session.toObject();
}

export async function getKioskSessionByToken(deviceToken: string) {
  await connectDB();
  return KioskSession.findOne({ deviceToken, active: true }).lean();
}

export async function deactivateKioskSession(deviceToken: string) {
  await connectDB();

  return KioskSession.findOneAndUpdate(
    { deviceToken },
    { active: false },
    { new: true }
  ).lean();
}

export async function deactivateAllHouseholdSessions(householdId: string) {
  await connectDB();

  const result = await KioskSession.updateMany(
    { householdId, active: true },
    { active: false }
  );

  return result.modifiedCount;
}
