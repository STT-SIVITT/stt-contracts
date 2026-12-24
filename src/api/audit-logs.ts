import type { AuditAction, AuditOutcome, AuditSource } from '../enums/audit';
import type { VendorUserView } from './vendor-user';

/** หนึ่งแถวในเมนู "ประวัติการใช้งานระบบ" */
export interface AuditLogListItemView {
  id: string;
  createdAt: string;
  action: AuditAction;
  /** permission key ของเมนู หรือ `auth` */
  subject: string;
  subjectId: string | null;
  /** ชื่อของสิ่งที่ถูกกระทำ เช่น ชื่อไฟล์ ชื่อ client ชื่อผู้ใช้ */
  target: string | null;
  outcome: AuditOutcome | null;
  source: AuditSource;
  actorId: string | null;
  actorName: string | null;
  /** มีเฉพาะรายการจากหน้าบันทึกเสียงที่ vendor แนบผู้ใช้มา */
  vendorUser: VendorUserView | null;
  client: { id: string; name: string; prefix: string } | null;
  caseCode: string | null;
  ip: string | null;
}

export interface AuditLogDetailView extends AuditLogListItemView {
  before: unknown;
  after: unknown;
  userAgent: string | null;
  traceId: string | null;
}
