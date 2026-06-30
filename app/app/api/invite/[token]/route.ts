import { NextResponse } from "next/server";
import { verifyInviteToken } from "@/lib/functions/invite";

type Params = { params: Promise<{ token: string }> };

export async function GET(_req: Request, { params }: Params) {
  const { token } = await params;

  try {
    const payload = await verifyInviteToken(token);
    return NextResponse.json(payload);
  } catch {
    return NextResponse.json({ error: "Invalid or expired invite token" }, { status: 400 });
  }
}
