import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { auth } from "@/lib/auth/options";
import { getUserById } from "@/lib/functions/user";
import { getKioskSessionByToken } from "@/lib/functions/kiosk-session";

// ---------------------------------------------------------------------------
// Middleware (edge)
// ---------------------------------------------------------------------------

const publicPaths = ["/login", "/invite", "/api/auth", "/api/invite", "/api/cron", "/api/stats"];

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isPublic =
    pathname === "/" ||
    publicPaths.some((path) => pathname.startsWith(path));
  if (isPublic) {
    return NextResponse.next();
  }

  const sessionToken =
    request.cookies.get("authjs.session-token") ??
    request.cookies.get("__Secure-authjs.session-token");

  if (!sessionToken) {
    const loginUrl = new URL("/login", request.url);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|icons|sitemap.xml|robots.txt).*)",
  ],
};

// ---------------------------------------------------------------------------
// Route-handler auth helpers (Node runtime only)
// ---------------------------------------------------------------------------

type DbUser = NonNullable<Awaited<ReturnType<typeof getUserById>>>;

export async function getAuthenticatedUser(): Promise<DbUser | null> {
  const session = await auth();
  if (!session?.user?.id) return null;
  const user = await getUserById(session.user.id);
  return user as DbUser | null;
}

export async function requireAuth(): Promise<DbUser | NextResponse> {
  const user = await getAuthenticatedUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return user;
}

export async function requireMember(): Promise<DbUser | NextResponse> {
  const user = await getAuthenticatedUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!user.householdId) {
    return NextResponse.json({ error: "Not a household member" }, { status: 403 });
  }
  return user;
}

export async function requireHead(): Promise<DbUser | NextResponse> {
  const user = await getAuthenticatedUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (user.role !== "head") {
    return NextResponse.json({ error: "Head of household required" }, { status: 403 });
  }
  return user;
}

export async function requireAdult(): Promise<DbUser | NextResponse> {
  const user = await getAuthenticatedUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (user.role !== "head" && user.role !== "adult") {
    return NextResponse.json({ error: "Adult or head role required" }, { status: 403 });
  }
  return user;
}

export async function requireSyncedUser(): Promise<DbUser | NextResponse> {
  const user = await getAuthenticatedUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!user.calendarSync || user.inviteStatus !== "accepted") {
    return NextResponse.json({ error: "Calendar sync not enabled" }, { status: 403 });
  }
  return user;
}

export async function requireCronSecret(req: NextRequest): Promise<true | NextResponse> {
  const header = req.headers.get("authorization");
  const expected = `Bearer ${process.env.CRON_SECRET}`;
  if (!header || header !== expected) {
    return NextResponse.json({ error: "Invalid cron secret" }, { status: 401 });
  }
  return true;
}

type KioskSession = NonNullable<Awaited<ReturnType<typeof getKioskSessionByToken>>>;

export async function requireKioskSession(
  req: NextRequest
): Promise<KioskSession | NextResponse> {
  const token = req.cookies.get("kiosk-device-token")?.value;
  if (!token) {
    return NextResponse.json({ error: "No kiosk session" }, { status: 401 });
  }
  const session = await getKioskSessionByToken(token);
  if (!session) {
    return NextResponse.json({ error: "Invalid kiosk session" }, { status: 401 });
  }
  return session as KioskSession;
}

// Type guard to check if a helper returned an error response
export function isErrorResponse(value: unknown): value is NextResponse {
  return value instanceof NextResponse;
}
