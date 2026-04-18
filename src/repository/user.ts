import { and, eq } from "drizzle-orm";

import { db } from "@/lib/db/drizzle";
import { type NewDbUser, users } from "@/lib/db/schema";

export async function createUser(payload: NewDbUser) {
  const [user] = await db.insert(users).values(payload).returning();
  return user;
}

export async function getUserByEmail(email: string) {
  const [user] = await db.select().from(users).where(eq(users.email, email)).limit(1);
  return user ?? null;
}

export async function getActiveUserById(userId: string) {
  const [user] = await db
    .select()
    .from(users)
    .where(and(eq(users.id, userId), eq(users.isActive, true)))
    .limit(1);
  return user ?? null;
}

export async function listUsers() {
  return db.select().from(users);
}
