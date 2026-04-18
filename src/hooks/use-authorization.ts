"use client";

import { can, hasRole, type Permission } from "@/lib/auth/authorization";

export function useAuthorization(role?: string | null) {
  return {
    can: (permission: Permission) => can(role, permission),
    hasRole: (roles: readonly string[]) => hasRole(role, roles),
  };
}
