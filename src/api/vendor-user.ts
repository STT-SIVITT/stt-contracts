/**
 * ผู้ใช้ของระบบ vendor ที่แนบมาตอนขอเปิดหน้าบันทึกเสียง (ไม่บังคับ)
 * STT เชื่อค่าที่ vendor ส่งมา ไม่ได้ยืนยันตัวตนเอง — ใช้บอกว่าใครสร้างหรือลบไฟล์
 */
export interface VendorUserView {
  id: string | null;
  name: string | null;
  role: string | null;
  department: string | null;
  email: string | null;
}

export const VENDOR_USER_FIELDS = ['id', 'name', 'role', 'department', 'email'] as const;
export type VendorUserField = (typeof VENDOR_USER_FIELDS)[number];

/** ความยาวสูงสุดของแต่ละช่อง (ตัวอักษร) */
export const VENDOR_USER_MAX: Record<VendorUserField, number> = {
  id: 100,
  name: 150,
  role: 100,
  department: 150,
  email: 190,
};

/** ตัดช่องว่าง · ช่องว่างเปล่าเป็น `null` · ไม่มีข้อมูลเลยสักช่อง → `null` ทั้งก้อน */
export function toVendorUser(input: Partial<Record<VendorUserField, string | null>> | null | undefined): VendorUserView | null {
  if (!input) return null;
  // eslint-disable-next-line no-control-regex
  const pick = (field: VendorUserField) => input[field]?.replace(/[\u0000-\u001F\u007F-\u009F\u2028\u2029]+/g, ' ').trim() || null;
  const user: VendorUserView = {
    id: pick('id'),
    name: pick('name'),
    role: pick('role'),
    department: pick('department'),
    email: pick('email'),
  };
  return VENDOR_USER_FIELDS.some((field) => user[field]) ? user : null;
}

/** ชื่อสั้นที่สุดที่ยังบอกได้ว่าเป็นใคร */
export function vendorUserLabel(user: VendorUserView): string {
  return user.name ?? user.id ?? user.email ?? user.role ?? user.department ?? '';
}
