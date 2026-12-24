/** สถานะของ client — ระงับแล้วใช้ key ไม่ได้ทันที รวมถึงหน้าบันทึกเสียงที่เปิดค้างอยู่ */
export const ClientStatus = {
  ACTIVE: 'ACTIVE',
  SUSPENDED: 'SUSPENDED',
} as const;
export type ClientStatus = (typeof ClientStatus)[keyof typeof ClientStatus];
export const CLIENT_STATUSES = Object.values(ClientStatus) as readonly ClientStatus[];
