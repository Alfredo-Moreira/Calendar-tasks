import { SignJWT, jwtVerify } from "jose";

const SECRET = new TextEncoder().encode(
  process.env.INVITE_JWT_SECRET || process.env.AUTH_SECRET || ""
);

export async function generateInviteToken(payload: {
  email: string;
  householdId: string;
  role: "adult" | "child";
}) {
  const token = await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("7d")
    .setIssuedAt()
    .sign(SECRET);

  return token;
}

export async function verifyInviteToken(token: string) {
  const { payload } = await jwtVerify(token, SECRET);

  return payload as {
    email: string;
    householdId: string;
    role: "adult" | "child";
    exp: number;
    iat: number;
  };
}
