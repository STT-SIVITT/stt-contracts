/** การกระทำที่บันทึกลง audit log */
export const AuditAction = {
  LOGIN: 'LOGIN',
  LOGOUT: 'LOGOUT',
  FORGOT_PASSWORD: 'FORGOT_PASSWORD',
  CHANGE_PASSWORD: 'CHANGE_PASSWORD',
  ACCOUNT_LOCKED: 'ACCOUNT_LOCKED',
  CREATE: 'CREATE',
  UPDATE: 'UPDATE',
  DELETE: 'DELETE',
  /** ออก access key ให้ client */
  ISSUE_KEY: 'ISSUE_KEY',
  /** เพิกถอน access key ของ client */
  REVOKE_KEY: 'REVOKE_KEY',
  /** เปิดดู secret_key ของ client */
  VIEW_SECRET: 'VIEW_SECRET',
} as const;
export type AuditAction = (typeof AuditAction)[keyof typeof AuditAction];
export const AUDIT_ACTIONS = Object.values(AuditAction) as readonly AuditAction[];

/** มาจากหน้าไหน */
export const AuditSource = {
  CMS: 'CMS',
  /** หน้าบันทึกเสียงที่ vendor เปิดให้ผู้ใช้ของตัวเอง */
  RECORDER: 'RECORDER',
} as const;
export type AuditSource = (typeof AuditSource)[keyof typeof AuditSource];
export const AUDIT_SOURCES = Object.values(AuditSource) as readonly AuditSource[];

/** ผลของเหตุการณ์ที่ล้มเหลวได้ (เข้าสู่ระบบ, ลืมรหัสผ่าน) */
export const AuditOutcome = {
  SUCCESS: 'SUCCESS',
  FAILED: 'FAILED',
} as const;
export type AuditOutcome = (typeof AuditOutcome)[keyof typeof AuditOutcome];

/** subject ของเหตุการณ์ login/logout/ลืมรหัสผ่าน — ไม่ใช่เมนู จึงไม่อยู่ใน PermissionSubject */
export const AUDIT_SUBJECT_AUTH = 'auth';

/** เหตุการณ์ในประวัติของเคสที่หน้าบันทึกเสียงแสดง */
export const CASE_HISTORY_TYPES = [AuditAction.CREATE, AuditAction.DELETE] as const;
export type CaseHistoryType = (typeof CASE_HISTORY_TYPES)[number];
