import { NextResponse } from "next/server";
import { requireHead, isErrorResponse } from "@/proxy";
import { updateUser, deleteUser } from "@/lib/functions/user";

type Params = { params: Promise<{ id: string }> };

export async function PATCH(req: Request, { params }: Params) {
  const user = await requireHead();
  if (isErrorResponse(user)) return user;

  const { id } = await params;
  const body = await req.json();

  // Whitelist allowed fields
  const data: Record<string, unknown> = {};
  if (body.role !== undefined) data.role = body.role;
  if (body.calendarSync !== undefined) data.calendarSync = body.calendarSync;

  if (Object.keys(data).length === 0) {
    return NextResponse.json({ error: "No valid fields to update" }, { status: 400 });
  }

  const updated = await updateUser(id, data);
  if (!updated) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }
  return NextResponse.json(updated);
}

export async function DELETE(_req: Request, { params }: Params) {
  const user = await requireHead();
  if (isErrorResponse(user)) return user;

  const { id } = await params;

  if (id === user._id.toString()) {
    return NextResponse.json({ error: "Cannot delete yourself" }, { status: 400 });
  }

  const deleted = await deleteUser(id);
  if (!deleted) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }
  return NextResponse.json({ success: true });
}
