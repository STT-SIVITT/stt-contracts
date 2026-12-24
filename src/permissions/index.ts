/**
 * RBAC — สิทธิ์ต่อเมนู · เพิ่มเมนูใหม่ต้องเพิ่ม key ที่นี่ + คีย์ `permission.subject.*` ใน locales
 * กลุ่ม root_admin ได้สิทธิ์เต็มผ่าน flag `isSuperAdmin` ไม่ใช่ permission rows
 */
export const PermissionSubject = {
  DASHBOARD: 'dashboard',
  RECORDINGS: 'recordings',
  CLIENTS: 'clients',
  SYSTEM_USERS: 'system_users',
  USER_GROUPS: 'user_groups',
  AUDIT_LOGS: 'audit_logs',
  SETTINGS: 'settings',
} as const;
export type PermissionSubject = (typeof PermissionSubject)[keyof typeof PermissionSubject];

export const PERMISSION_SUBJECTS = Object.values(PermissionSubject) as readonly PermissionSubject[];

/** NONE ไม่เห็นเมนู · READ_ONLY ดู · MAINTAIN เพิ่ม/แก้ · FULL ลบได้ด้วย */
export const PermissionLevel = {
  NONE: 'NONE',
  READ_ONLY: 'READ_ONLY',
  MAINTAIN: 'MAINTAIN',
  FULL: 'FULL',
} as const;
export type PermissionLevel = (typeof PermissionLevel)[keyof typeof PermissionLevel];

const LEVEL_RANK: Record<PermissionLevel, number> = { NONE: 0, READ_ONLY: 1, MAINTAIN: 2, FULL: 3 };

/** เทียบว่าสิทธิ์ที่มีถึงระดับที่ต้องการหรือยัง — ใช้ทั้ง API guard และการซ่อนปุ่มฝั่ง UI */
export function satisfiesLevel(held: PermissionLevel, required: PermissionLevel): boolean {
  return LEVEL_RANK[held] >= LEVEL_RANK[required];
}

export type PermissionMap = Partial<Record<PermissionSubject, PermissionLevel>>;
