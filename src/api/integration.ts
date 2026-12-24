import type { VendorUserView } from './vendor-user';

/**
 * สัญญาของ vendor API — ใช้ snake_case ทั้งขาเข้าและขาออก
 * ⚠️ มีระบบภายนอกเรียกใช้: เพิ่ม field ได้ แต่ห้ามเปลี่ยนชื่อ/ลบ field เดิม (docs/vendor-integration.md)
 */
export interface IntegrationSessionView {
  session_id: string;
  case_code: string;
  launch_url: string;
  launch_expires_at: string;
  session_expires_at: string;
}

export interface IntegrationRecordingView {
  id: string;
  case_code: string;
  file_name: string;
  status: string;
  mime_type: string;
  size_bytes: number;
  duration_ms: number;
  recorded_at: string;
  uploaded_at: string | null;
  /** ผู้ใช้ที่ vendor แนบมาตอนเปิดหน้าบันทึกเสียง · `null` = ไม่ได้แนบ */
  recorded_by: VendorUserView | null;
}

export interface IntegrationRecordingDetailView extends IntegrationRecordingView {
  /** `null` เมื่อไฟล์ยังอัปโหลดไม่เสร็จ */
  download_url: string | null;
  download_expires_at: string | null;
}
