"use client";

import { useQuery } from "@tanstack/react-query";

export type CurrentUserResponse = {
  id: string;
  email: string;
  name: string | null;
  role: "user" | "admin";
};

async function getCurrentUser(): Promise<CurrentUserResponse> {
  const response = await fetch("/api/users/me", {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch current user");
  }

  return response.json();
}

export function useUser() {
  return useQuery({
    queryKey: ["current-user"],
    queryFn: getCurrentUser,
  });
}
