"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useUser } from "@/hooks/use-user";

export function UserCard() {
  const { data, isLoading, error } = useUser();

  if (isLoading) {
    return (
      <Card>
        <CardContent className="text-sm text-foreground/70">Loading user...</CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card>
        <CardContent className="text-sm text-red-600">Failed to load user data.</CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Current user</CardTitle>
        <CardDescription>Fetched with React Query from /api/users/me</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-2 text-sm">
        <p className="text-foreground/80">
          <strong>Name:</strong> {data?.name ?? "N/A"}
        </p>
        <p className="text-foreground/80">
          <strong>Email:</strong> {data?.email}
        </p>
        <p className="text-foreground/80">
          <strong>Role:</strong> {data?.role}
        </p>
      </CardContent>
    </Card>
  );
}
