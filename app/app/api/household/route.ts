import { NextResponse } from "next/server";
import { requireAuth, requireMember, requireHead, isErrorResponse } from "@/proxy";
import { createHousehold, getHouseholdById, updateHousehold } from "@/lib/functions";

export async function POST(req: Request) {
  const user = await requireAuth();
  if (isErrorResponse(user)) return user;

  const { name } = await req.json();
  if (!name) {
    return NextResponse.json({ error: "Missing name" }, { status: 400 });
  }

  const household = await createHousehold(name, user._id.toString());
  return NextResponse.json(household, { status: 201 });
}

export async function GET() {
  const user = await requireMember();
  if (isErrorResponse(user)) return user;

  const household = await getHouseholdById(user.householdId!.toString());
  if (!household) {
    return NextResponse.json({ error: "Household not found" }, { status: 404 });
  }
  return NextResponse.json(household);
}

export async function PATCH(req: Request) {
  const user = await requireHead();
  if (isErrorResponse(user)) return user;

  const { name } = await req.json();
  if (!name) {
    return NextResponse.json({ error: "Missing name" }, { status: 400 });
  }

  const household = await updateHousehold(user.householdId!.toString(), { name });
  return NextResponse.json(household);
}
