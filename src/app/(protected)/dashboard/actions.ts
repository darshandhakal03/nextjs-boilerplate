"use server";

import { auth } from "@/lib/auth/auth";
import { getUserSummaries } from "@/server/users";

export async function getUserSummariesAction() {
  const session = await auth();

  if (!session?.user) {
    throw new Error("Unauthorized");
  }

  return getUserSummaries();
}
