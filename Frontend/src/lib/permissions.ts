import type { SessionUser } from './api';

/**
 * UI-only convenience: hides actions the user could not perform. It is NOT authorization — the
 * API enforces every permission and hospital scope on each request.
 */
export function can(user: SessionUser | null | undefined, ...permissions: string[]): boolean {
  if (!user) return false;
  return permissions.every((permission) => user.permissions.includes(permission));
}

/**
 * Maker-checker in the UI: true when the user prepared the record and so may not commit, approve
 * or post it themselves. A super admin is exempt (the API applies the same rule).
 */
export function blockedAsMaker(user: SessionUser | null | undefined, makerId: string | null | undefined): boolean {
  if (!user) return true;
  return makerId === user.id && !user.roleCodes.includes('SUPER_ADMIN');
}
