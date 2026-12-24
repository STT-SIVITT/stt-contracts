/** กลุ่มค่าตั้งค่าที่มีหน้าจอ: S3, การบันทึกเสียง และ Mail Server · SECURITY/GENERAL มีแถวใน DB แต่ยังไม่มีเมนู (แก้ผ่าน SQL) */
export const SettingGroup = {
  S3: 's3',
  RECORDING: 'recording',
  MAIL: 'mail',
  SECURITY: 'security',
  GENERAL: 'general',
} as const;
export type SettingGroup = (typeof SettingGroup)[keyof typeof SettingGroup];

/** กลุ่มที่แสดงในเมนู "ตั้งค่า" และแก้ผ่าน API ได้ */
export const EDITABLE_SETTING_GROUPS: readonly SettingGroup[] = [
  SettingGroup.S3,
  SettingGroup.RECORDING,
  SettingGroup.MAIL,
];

/** ชนิดค่าที่เก็บใน `settings.value` (เก็บเป็น string เสมอ) */
export const SettingValueType = {
  STRING: 'STRING',
  NUMBER: 'NUMBER',
  BOOLEAN: 'BOOLEAN',
  JSON: 'JSON',
  /** เข้ารหัส AES-GCM ก่อนเก็บ + ส่งออกแบบ masked เท่านั้น */
  SECRET: 'SECRET',
} as const;
export type SettingValueType = (typeof SettingValueType)[keyof typeof SettingValueType];

/** คำนำหน้าของค่า secret ที่ถูก mask — server ข้ามค่านี้ตอนเขียน · web รู้ว่าไม่ใช่ค่าจริง */
export const SECRET_MASK_PREFIX = '••••';

export const SettingKey = {
  SECURITY_MAX_LOGIN_ATTEMPTS: 'security.maxLoginAttempts',
  SECURITY_LOCKOUT_MINUTES: 'security.lockoutMinutes',
  SECURITY_PASSWORD_POLICY: 'security.passwordPolicy',
  SECURITY_SESSION_IDLE_MINUTES: 'security.sessionIdleMinutes',
  SECURITY_SESSION_CHECK_INTERVAL_SECONDS: 'security.sessionCheckIntervalSeconds',
  GENERAL_DEFAULT_PER_PAGE: 'general.defaultPerPage',
  GENERAL_NAVIGATION_LOADING_ENABLED: 'general.navigationLoadingEnabled',
  GENERAL_TOAST_DURATION_MS: 'general.toastDurationMs',
  S3_ENDPOINT: 's3.endpoint',
  S3_REGION: 's3.region',
  S3_BUCKET: 's3.bucket',
  S3_UPLOAD_FOLDER: 's3.uploadFolder',
  S3_ACCESS_KEY_ID: 's3.accessKeyId',
  S3_SECRET_ACCESS_KEY: 's3.secretAccessKey',
  S3_FORCE_PATH_STYLE: 's3.forcePathStyle',
  S3_MAX_UPLOAD_SIZE_MB: 's3.maxUploadSizeMb',
  RECORDING_MAX_DURATION_MINUTES: 'recording.maxDurationMinutes',
  MAIL_HOST: 'mail.host',
  MAIL_PORT: 'mail.port',
  MAIL_SECURE: 'mail.secure',
  MAIL_USER: 'mail.user',
  MAIL_PASSWORD: 'mail.password',
  MAIL_FROM: 'mail.from',
} as const;
export type SettingKey = (typeof SettingKey)[keyof typeof SettingKey];

export const SESSION_IDLE_DEFAULT_MINUTES = 30;
export const SESSION_CHECK_INTERVAL_DEFAULT_SECONDS = 60;
export const SECURITY_LOCKOUT_MAX_MINUTES_DEFAULT = 15;
export const TOAST_DURATION_DEFAULT_MS = 4000;
/** ขนาดไฟล์เสียงสูงสุดต่อไฟล์ (MB) — opus 64 kbps ≈ 0.5 MB/นาที → 200 MB ≈ 6 ชั่วโมงกว่า */
export const MAX_UPLOAD_DEFAULT_MB = 200;
/** บันทึกได้นานสุดต่อไฟล์ (นาที) — ครบแล้วหน้าบันทึกเสียงหยุดและเก็บไฟล์ให้เอง กันคนกดอัดค้างไว้ */
export const MAX_RECORDING_DEFAULT_MINUTES = 60;

/** ขอบเขตของค่าตัวเลข — API และ web ใช้ชุดเดียวกัน */
export const SETTING_NUMBER_BOUNDS: Readonly<Record<string, { min: number; max: number }>> = {
  [SettingKey.SECURITY_MAX_LOGIN_ATTEMPTS]: { min: 1, max: 10 },
  [SettingKey.SECURITY_LOCKOUT_MINUTES]: { min: 1, max: SECURITY_LOCKOUT_MAX_MINUTES_DEFAULT },
  [SettingKey.SECURITY_SESSION_IDLE_MINUTES]: { min: 1, max: 1440 },
  [SettingKey.SECURITY_SESSION_CHECK_INTERVAL_SECONDS]: { min: 10, max: 600 },
  [SettingKey.GENERAL_TOAST_DURATION_MS]: { min: 300, max: 60_000 },
  [SettingKey.MAIL_PORT]: { min: 1, max: 65535 },
  [SettingKey.S3_MAX_UPLOAD_SIZE_MB]: { min: 1, max: 1024 },
  // เพดาน 8 ชั่วโมง = อายุเซสชันของหน้าบันทึกเสียง (`RECORD_SESSION_TTL`)
  [SettingKey.RECORDING_MAX_DURATION_MINUTES]: { min: 1, max: 480 },
};

/** บีบค่าให้อยู่ในช่วงที่รับได้ — ใช้ตอน "อ่าน" ค่าที่อาจถูกแก้ตรงฐานข้อมูล */
export function clampSettingNumber(key: string, value: number, fallback: number): number {
  const bounds = SETTING_NUMBER_BOUNDS[key];
  if (!Number.isFinite(value)) return fallback;
  if (!bounds) return value;
  return Math.min(Math.max(value, bounds.min), bounds.max);
}
