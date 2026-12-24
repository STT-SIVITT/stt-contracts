/**
 * Base path ของระบบ
 *
 * ค่าตั้งต้น `/stt` · ตั้ง `BASE_PATH=/` เพื่อรันบน root path
 * ทั้ง API (global prefix) และ Web (Next basePath) ใช้ฟังก์ชันเดียวกันนี้ normalize ค่า
 * เพื่อไม่ให้สองฝั่งตีความค่า env ต่างกัน
 */
export const DEFAULT_BASE_PATH = '/stt';

/** prefix ของ API ต่อท้าย base path — `/stt/api/v1` */
export const API_PATH_SUFFIX = '/api/v1';

/**
 * แปลงค่าที่ผู้ดูแลระบบตั้ง (`/stt`, `stt/`, `/`, ``) ให้เป็นรูปเดียว:
 * - root → `''` (สตริงว่าง)
 * - อื่น ๆ → ขึ้นต้นด้วย `/` และไม่มี `/` ปิดท้าย เช่น `/stt`
 * `undefined`/`null` → ค่าตั้งต้น `/stt`
 */
export function normalizeBasePath(raw: string | undefined | null): string {
  if (raw === undefined || raw === null) return DEFAULT_BASE_PATH;
  const trimmed = raw.trim();
  if (trimmed === '' || trimmed === '/') return '';
  const segments = trimmed.split('/').filter(Boolean);
  if (segments.length === 0) return '';
  for (const segment of segments) {
    if (!/^[A-Za-z0-9._~-]+$/.test(segment)) {
      throw new Error(`BASE_PATH ไม่ถูกต้อง: "${raw}" (ใช้ได้เฉพาะ A-Z a-z 0-9 . _ ~ -)`);
    }
  }
  return `/${segments.join('/')}`;
}

/** path ของ API แบบเต็ม เช่น `/stt/api/v1` หรือ `/api/v1` เมื่อรันบน root */
export function apiBasePath(basePath: string): string {
  return `${basePath}${API_PATH_SUFFIX}`;
}
