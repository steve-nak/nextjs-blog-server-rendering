import bcrypt from "bcrypt";
import { eq } from "drizzle-orm";
import { cookies } from "next/headers";
import { createHmac, timingSafeEqual } from "node:crypto";
import { db } from "@/db";
import { users } from "@/db/schema";

const COOKIE_NAME = "blog_session";
const MAX_AGE = 60 * 60 * 24 * 7;

type SessionPayload = {
  sub: number;
  email: string;
  exp: number;
};

function getSecret() {
  return process.env.JWT_SECRET || "development-only-secret-change-me";
}

function base64Url(input: string | Buffer) {
  return Buffer.from(input)
    .toString("base64url");
}

function sign(input: string) {
  return base64Url(createHmac("sha256", getSecret()).update(input).digest());
}

function createToken(payload: Omit<SessionPayload, "exp">) {
  const header = base64Url(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const body = base64Url(
    JSON.stringify({ ...payload, exp: Math.floor(Date.now() / 1000) + MAX_AGE }),
  );
  const data = `${header}.${body}`;

  return `${data}.${sign(data)}`;
}

function verifyToken(token: string): SessionPayload | null {
  const parts = token.split(".");
  if (parts.length !== 3) return null;

  const [header, body, signature] = parts;
  const expected = sign(`${header}.${body}`);
  const signatureBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expected);

  if (
    signatureBuffer.length !== expectedBuffer.length ||
    !timingSafeEqual(signatureBuffer, expectedBuffer)
  ) {
    return null;
  }

  try {
    const payload = JSON.parse(
      Buffer.from(body, "base64url").toString("utf8"),
    ) as SessionPayload;

    if (!payload.sub || payload.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }

    return payload;
  } catch {
    return null;
  }
}

export async function hashPassword(password: string) {
  return bcrypt.hash(password, 10);
}

export async function comparePassword(password: string, hash: string) {
  return bcrypt.compare(password, hash);
}

export async function setSession(user: { id: number; email: string }) {
  const cookieStore = await cookies();

  cookieStore.set(COOKIE_NAME, createToken({ sub: user.id, email: user.email }), {
    httpOnly: true,
    maxAge: MAX_AGE,
    path: "/",
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });
}

export async function clearSession() {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}

export async function getSession() {
  const token = (await cookies()).get(COOKIE_NAME)?.value;
  if (!token) return null;

  return verifyToken(token);
}

export async function requireUser() {
  const session = await getSession();
  if (!session) return null;

  const [user] = await db.select().from(users).where(eq(users.id, session.sub));
  return user ?? null;
}
