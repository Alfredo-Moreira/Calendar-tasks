import { NextResponse } from "next/server";
import { requireMember, requireHead, isErrorResponse } from "@/proxy";
import {
  getUsersByHousehold,
  createUser,
  getNextColorIndex,
} from "@/lib/functions/user";
import { generateInviteToken } from "@/lib/functions/invite";

export async function GET() {
  const user = await requireMember();
  if (isErrorResponse(user)) return user;

  const members = await getUsersByHousehold(user.householdId!.toString());
  return NextResponse.json(members);
}

export async function POST(req: Request) {
  const user = await requireHead();
  if (isErrorResponse(user)) return user;

  const body = await req.json();
  const { name, email, role = "adult" } = body;

  if (!name) {
    return NextResponse.json({ error: "Missing name" }, { status: 400 });
  }

  const householdId = user.householdId!.toString();
  const colorIndex = await getNextColorIndex(householdId);

  const newUser = await createUser({
    name,
    email,
    role,
    householdId,
    inviteStatus: email ? "pending" : "none",
    colorIndex,
  } as Parameters<typeof createUser>[0] & { colorIndex: number });

  let inviteToken: string | undefined;
  if (email) {
    inviteToken = await generateInviteToken({ email, householdId, role });
  }

  return NextResponse.json({ user: newUser, inviteToken }, { status: 201 });
}
