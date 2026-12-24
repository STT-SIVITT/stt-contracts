/**
 * case_code = [client_prefix] + "_" + [case_id]   เช่น EMS_261223131811714
 * - client_prefix: A-Z และ 0-9 รวม 2–10 ตัว ตั้งในฟอร์ม client · พิมพ์เล็กได้ ระบบแปลงเป็นพิมพ์ใหญ่ให้เสมอ
 * - case_id: vendor กำหนดเอง 1–100 ตัวอักษร (ห้ามอักขระควบคุม และห้ามขึ้นต้น/ลงท้ายด้วยช่องว่าง)
 * ตัดที่ "_" ตัวแรก → case_id มี "_" ได้
 */
export const CLIENT_PREFIX_PATTERN = /^[A-Z0-9]{2,10}$/;
export const CLIENT_PREFIX_MIN = 2;
export const CLIENT_PREFIX_MAX = 10;
export const CASE_ID_MAX = 100;
export const CASE_CODE_MAX = CLIENT_PREFIX_MAX + 1 + CASE_ID_MAX;

export interface ParsedCaseCode {
  prefix: string;
  caseId: string;
  /** ค่าที่ใช้เก็บและค้นหา — prefix เป็นพิมพ์ใหญ่แล้ว ส่วน case_id คงเดิมทุกตัวอักษร */
  caseCode: string;
}

/** prefix ที่ผู้ใช้หรือ vendor พิมพ์มา → รูปที่เก็บจริง · คืน `null` เมื่อใช้ไม่ได้ */
export function normalizePrefix(value: string): string | null {
  const trimmed = value.trim();
  // ตรวจก่อนแปลงตัวพิมพ์ — บางอักขระนอก ASCII กลายเป็น A-Z หลัง toUpperCase()
  if (!/^[A-Za-z0-9]+$/.test(trimmed)) return null;
  const prefix = trimmed.toUpperCase();
  return CLIENT_PREFIX_PATTERN.test(prefix) ? prefix : null;
}

/** คืน `null` เมื่อรูปแบบผิด · ไม่ตัดช่องว่างของ case_id ให้ เพราะ vendor ต้องอ้างกลับด้วยค่าเดิม */
export function parseCaseCode(value: string): ParsedCaseCode | null {
  const at = value.indexOf('_');
  if (at <= 0) return null;
  const rawPrefix = value.slice(0, at);
  const caseId = value.slice(at + 1);
  const prefix = rawPrefix === rawPrefix.trim() ? normalizePrefix(rawPrefix) : null;
  if (!prefix) return null;
  if (caseId.length < 1 || caseId.length > CASE_ID_MAX || caseId !== caseId.trim()) return null;
  // eslint-disable-next-line no-control-regex
  if (/[\u0000-\u001F\u007F-\u009F\u2028\u2029]/.test(caseId)) return null;
  return { prefix, caseId, caseCode: `${prefix}_${caseId}` };
}

/** ชื่อไฟล์เสียง = case_code + ลำดับในเคส — ตัวที่ใช้ในชื่อไฟล์ไม่ได้ถูกแทนด้วย "-" */
export function recordingFileName(caseCode: string, seq: number, extension: string): string {
  const safe = caseCode.replace(/[\\/:*?"<>|]/g, '-');
  return `${safe}_${String(seq).padStart(3, '0')}.${extension}`;
}
