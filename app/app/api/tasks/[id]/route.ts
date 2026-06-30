import { NextResponse } from "next/server";
import { requireAuth, isErrorResponse } from "@/proxy";
import { updateTask, deleteTask, getTaskById } from "@/lib/functions/task";

type Params = { params: Promise<{ id: string }> };

export async function PATCH(req: Request, { params }: Params) {
  const user = await requireAuth();
  if (isErrorResponse(user)) return user;

  const { id } = await params;
  const body = await req.json();

  // Allow adults/heads, or the assignee
  const isAdult = user.role === "head" || user.role === "adult";
  if (!isAdult) {
    const task = await getTaskById(id);
    if (!task || task.assignedTo?.toString() !== user._id.toString()) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }
  }

  const updated = await updateTask(id, body);
  if (!updated) {
    return NextResponse.json({ error: "Task not found" }, { status: 404 });
  }
  return NextResponse.json(updated);
}

export async function DELETE(_req: Request, { params }: Params) {
  const user = await requireAuth();
  if (isErrorResponse(user)) return user;

  if (user.role !== "head" && user.role !== "adult") {
    return NextResponse.json({ error: "Adult or head role required" }, { status: 403 });
  }

  const { id } = await params;
  const deleted = await deleteTask(id);
  if (!deleted) {
    return NextResponse.json({ error: "Task not found" }, { status: 404 });
  }
  return NextResponse.json({ success: true });
}
