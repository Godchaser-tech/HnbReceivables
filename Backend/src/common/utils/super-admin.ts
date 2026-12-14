import { ForbiddenException } from '@nestjs/common';
import { SUPER_ADMIN_ROLE } from '../../access/access-rules';
import { AuthUser } from '../types/auth-user';

/**
 * Hospital configuration is centralised: only the platform owner may change it, regardless of
 * how broad the caller's hospital scope happens to be.
 */
export function assertSuperAdmin(user: AuthUser): void {
  if (!user.roleCodes.includes(SUPER_ADMIN_ROLE)) {
    throw new ForbiddenException({
      code: 'SUPER_ADMIN_REQUIRED',
      message: 'Only a super admin can change hospital configuration',
    });
  }
}

export function isSuperAdmin(user: AuthUser): boolean {
  return user.roleCodes.includes(SUPER_ADMIN_ROLE);
}

/**
 * Maker-checker: the person who prepared something may not also approve, commit or post it.
 * A super admin is exempt by decision of the platform owner; every such self-approval is marked
 * `selfApproved: true` in the audit trail.
 */
export function blockedByMakerChecker(user: AuthUser, makerId: string | null | undefined): boolean {
  return makerId === user.id && !isSuperAdmin(user);
}
