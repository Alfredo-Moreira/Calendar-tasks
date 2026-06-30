import { NextResponse } from "next/server";
import { getAppStats } from "@/lib/functions/stats";

export async function GET() {
  const stats = await getAppStats();
  return NextResponse.json(stats);
}
