import { NextResponse } from "next/server";
import { requireHead, isErrorResponse } from "@/proxy";
import { promoteToHead } from "@/lib/functions/user";

type Params = { params: Promise<{ id: string }> };

export async function POST(_req: Request, { params }: Params) {
  const user = await requireHead();
  if (isErrorResponse(user)) return user;

  const { id } = await params;

  const promoted = await promoteToHead(id);
  if (!promoted) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  return NextResponse.json(promoted);
}
