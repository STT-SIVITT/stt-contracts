import type { RecordingStatus } from '../enums/recording';
import type { VendorUserView } from './vendor-user';

/** รายการในเมนู "ไฟล์เสียง" ของ CMS */
export interface RecordingListItemView {
  id: string;
  fileName: string;
  caseCode: string;
  client: { id: string; name: string; prefix: string };
  status: RecordingStatus;
  mime: string;
  size: number;
  durationMs: number;
  waveform: number[];
  recordedAt: string;
  uploadedAt: string | null;
  recordedBy: VendorUserView | null;
}

/** ลิงก์ฟัง/ดาวน์โหลดชั่วคราว — path ใต้ API เดียวกัน (มีลายเซ็นและวันหมดอายุในตัว) */
export interface MediaUrlView {
  url: string;
  downloadUrl: string;
  expiresAt: string;
}
