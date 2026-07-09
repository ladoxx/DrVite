import { cookies } from "next/headers";

const SESSION_NAME = "drvite_admin_session";
const SESSION_MAX_AGE = 60 * 60 * 24 * 7; // 7 days

// Simple signed session using Web Crypto (zero dependencies)
async function sign(payload: string, secret: string): Promise<string> {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, encoder.encode(payload));
  const hex = Array.from(new Uint8Array(sig)).map((b) => b.toString(16).padStart(2, "0")).join("");
  return `${payload}.${hex}`;
}

async function verify(token: string, secret: string): Promise<string | null> {
  try {
    const idx = token.lastIndexOf(".");
    if (idx === -1) return null;
    const payload = token.slice(0, idx);
    const expected = await sign(payload, secret);
    return expected === token ? payload : null;
  } catch {
    return null;
  }
}

function getSecret(): string {
  return process.env.SESSION_SECRET || "drvite-default-secret-change-in-production-" + (process.env.DATABASE_URL || "fallback");
}

export async function createSession(email: string, role: string): Promise<void> {
  const payload = JSON.stringify({ email, role, exp: Date.now() + SESSION_MAX_AGE * 1000 });
  const token = await sign(payload, getSecret());
  const cookieStore = await cookies();
  cookieStore.set(SESSION_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: SESSION_MAX_AGE,
    path: "/",
  });
}

export async function getSession(): Promise<{ email: string; role: string } | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_NAME)?.value;
    if (!token) return null;
    const payload = await verify(token, getSecret());
    if (!payload) return null;
    const session = JSON.parse(payload);
    if (session.exp < Date.now()) return null;
    return { email: session.email, role: session.role };
  } catch {
    return null;
  }
}

export async function destroySession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_NAME);
}
