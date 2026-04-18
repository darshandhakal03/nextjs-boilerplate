export const APP_ROLES = ["user", "admin", "super_admin"] as const;
export type AppRole = (typeof APP_ROLES)[number];

export const PERMISSIONS = {
  viewDashboard: ["user", "admin", "super_admin"],
  accessAdmin: ["admin", "super_admin"],
  editContent: ["admin", "super_admin"],
  deleteContent: ["super_admin"],
} as const;

export type Permission = keyof typeof PERMISSIONS;

export function hasRole(role: string | undefined | null, allowedRoles: readonly string[]): boolean {
  if (!role) {
    return false;
  }

  return allowedRoles.includes(role);
}

export function can(role: string | undefined | null, permission: Permission): boolean {
  return hasRole(role, PERMISSIONS[permission]);
}
