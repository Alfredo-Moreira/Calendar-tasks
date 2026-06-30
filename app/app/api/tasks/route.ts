import { NextResponse } from "next/server";
import { requireMember, requireAdult, isErrorResponse } from "@/proxy";
import { getTasksByHousehold, createTask } from "@/lib/functions/task";

export async function GET(req: Request) {
  const user = await requireMember();
  if (isErrorResponse(user)) return user;

  const { searchParams } = new URL(req.url);

  const filters: Record<string, string> = {};
  for (const key of ["assignedTo", "status", "priority", "category"]) {
    const val = searchParams.get(key);
    if (val) filters[key] = val;
  }

  const tasks = await getTasksByHousehold(user.householdId!.toString(), filters);
  return NextResponse.json(tasks);
}

export async function POST(req: Request) {
  const user = await requireAdult();
  if (isErrorResponse(user)) return user;

  const body = await req.json();
  const { title, assignedTo, description, priority, category, dueDate } = body;

  if (!title) {
    return NextResponse.json({ error: "Missing title" }, { status: 400 });
  }

  const task = await createTask({
    householdId: user.householdId!.toString(),
    createdBy: user._id.toString(),
    title,
    assignedTo,
    description,
    priority,
    category,
    dueDate: dueDate ? new Date(dueDate) : undefined,
  });

  return NextResponse.json(task, { status: 201 });
}
