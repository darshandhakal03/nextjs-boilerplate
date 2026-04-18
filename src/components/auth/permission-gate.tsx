"use client";

import type { ReactNode } from "react";

import { can, hasRole, type Permission } from "@/lib/auth/authorization";

type PermissionGateProps = {
  role?: string | null;
  permission?: Permission;
  anyOfRoles?: readonly string[];
  fallback?: ReactNode;
  children: ReactNode;
};

export function PermissionGate({
  role,
  permission,
  anyOfRoles,
  fallback = null,
  children,
}: PermissionGateProps) {
  const allowedByPermission = permission ? can(role, permission) : true;
  const allowedByRole = anyOfRoles ? hasRole(role, anyOfRoles) : true;

  if (!allowedByPermission || !allowedByRole) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
}
