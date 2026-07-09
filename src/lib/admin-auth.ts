"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { createSession, destroySession, getSession } from "@/lib/session";
import crypto from "node:crypto";

function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.pbkdf2Sync(password, salt, 100000, 64, "sha512").toString("hex");
  return `${salt}:${hash}`;
}

function verifyPassword(password: string, stored: string): boolean {
  const [salt, hash] = stored.split(":");
  const verify = crypto.pbkdf2Sync(password, salt, 100000, 64, "sha512").toString("hex");
  return hash === verify;
}

export async function checkAdminExists(): Promise<boolean> {
  const count = await prisma.admin.count();
  return count > 0;
}

export async function getCurrentAdmin() {
  const session = await getSession();
  if (!session) return null;
  return prisma.admin.findUnique({
    where: { email: session.email },
    select: { id: true, email: true, name: true, role: true },
  });
}

export async function createFirstAdmin(email: string, password: string): Promise<{ success: boolean; error?: string }> {
  if (!email || !password) {
    return { success: false, error: "Email and password are required" };
  }
  if (password.length < 8) {
    return { success: false, error: "Password must be at least 8 characters" };
  }

  const existing = await prisma.admin.count();
  if (existing > 0) {
    return { success: false, error: "Admin already exists. Setup can only be run once." };
  }

  await prisma.admin.create({
    data: {
      email: email.toLowerCase().trim(),
      password: hashPassword(password),
      name: "관리자",
      role: "ADMIN",
    },
  });

  revalidatePath("/admin/login");
  return { success: true };
}

export async function loginAdmin(email: string, password: string): Promise<{ success: boolean; error?: string }> {
  if (!email || !password) {
    return { success: false, error: "Email and password are required" };
  }

  const admin = await prisma.admin.findUnique({
    where: { email: email.toLowerCase().trim() },
  });

  if (!admin || !verifyPassword(password, admin.password)) {
    return { success: false, error: "Invalid email or password" };
  }

  await createSession(admin.email, admin.role);
  revalidatePath("/admin/login");
  return { success: true };
}

export async function logoutAdmin(): Promise<void> {
  await destroySession();
}
