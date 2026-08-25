/**
 * Role-Based Access Control (RBAC) for easyCV.
 *
 * Roles (ordered by privilege):
 *   "user"      — default, can upload/preview/download their own CVs
 *   "admin"     — can manage all uploads, bypass payments, view metrics
 *   "superadmin" — can manage integrations, other admins, everything
 */

export type Role = "user" | "admin" | "superadmin";

const ROLE_HIERARCHY: Record<Role, number> = {
  user: 0,
  admin: 1,
  superadmin: 2,
};

/**
 * Check if `actual` role has at least the privilege of `required` role.
 */
export function hasRole(actual: Role | undefined | null, required: Role): boolean {
  if (!actual) return false;
  const a = ROLE_HIERARCHY[actual] ?? -1;
  const r = ROLE_HIERARCHY[required] ?? 999;
  return a >= r;
}

/**
 * Extract role from an admin session token.
 * The role is stored alongside the session in the admin session store.
 */
export function roleFromSession(role: string | undefined | null): Role {
  if (role === "admin" || role === "superadmin") return role;
  return "user";
}
