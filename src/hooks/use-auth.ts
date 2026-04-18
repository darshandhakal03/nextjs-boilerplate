"use client";

import { useSession } from "next-auth/react";

export function useAuth() {
  const session = useSession();

  return {
    ...session,
    isAuthenticated: session.status === "authenticated",
    role: session.data?.user?.role,
  };
}
