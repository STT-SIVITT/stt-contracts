import type { AuditSource, CaseHistoryType } from '../enums/audit';
import type { RecordingStatus } from '../enums/recording';
import type { VendorUserView } from './vendor-user';

/** หน้าบันทึกเสียงส่งมากับ header `Authorization: Bearer <token>` */
export interface RecorderSessionView {
  /** แนบไปกับไฟล์ที่บันทึก เพื่อให้ไฟล์ที่ค้างส่งยังเป็นของคนที่บันทึกจริง */
  sessionId: string;
  caseCode: string;
  clientName: string;
  expiresAt: string;
  /** ผู้ใช้ปัจจุบันของระบบ vendor · `null` = ไม่ได้แนบมา */
  user: VendorUserView | null;
  /** origin ของหน้าที่ฝัง iframe ได้ — ใช้เป็น targetOrigin ของ postMessage · ว่าง = ฝังได้ทุกโดเมน */
  allowedOrigins: string[];
  maxUploadBytes: number;
  /** บันทึกได้นานสุดต่อไฟล์ — ครบแล้วหน้าเว็บหยุดและเก็บไฟล์ให้เอง */
  maxDurationMs: number;
  partSize: number;
}

export interface RecorderExchangeView extends RecorderSessionView {
  token: string;
}

export interface RecorderRecordingView {
  id: string;
  fileName: string;
  seq: number;
  status: RecordingStatus;
  mime: string;
  size: number;
  durationMs: number;
  waveform: number[];
  recordedAt: string;
  recordedBy: VendorUserView | null;
  /** หมายเลขส่วนที่ server ได้รับแล้ว — ใช้ส่งต่อจากที่ค้าง */
  uploadedParts: number[];
}

/** หนึ่งรายการในประวัติของเคส — ใครบันทึกหรือลบไฟล์ไหน เมื่อไหร่ */
export interface CaseHistoryItemView {
  id: string;
  type: CaseHistoryType;
  /** เวลาที่ไฟล์เข้าระบบ หรือถูกลบ */
  at: string;
  /** CMS = ผู้ดูแลระบบ STT เป็นคนทำ (ไม่ส่งชื่อผู้ดูแลออกไปให้ vendor) */
  source: AuditSource;
  user: VendorUserView | null;
  fileName: string;
  durationMs: number | null;
  size: number | null;
  /** เวลาที่บันทึกเสียงจริง — ต่างจาก `at` เมื่อไฟล์ค้างส่งแล้วเพิ่งอัปโหลด */
  recordedAt: string | null;
}

/** โดเมนไหนฝังหน้าบันทึกเสียงใน iframe ได้ */
export const EmbedMode = {
  /** ไม่ได้ระบุโดเมน = ฝังได้ทุกที่ */
  ANY: 'ANY',
  LIST: 'LIST',
  /** ไม่มี client นี้ หรือถูกระงับ */
  NONE: 'NONE',
} as const;
export type EmbedMode = (typeof EmbedMode)[keyof typeof EmbedMode];

export interface EmbedPolicyView {
  mode: EmbedMode;
  allowedOrigins: string[];
}

/** ชื่อ event ที่หน้าบันทึกเสียงส่งให้หน้าแม่ (iframe / window.opener) ผ่าน postMessage */
export const RecorderEvent = {
  READY: 'stt.ready',
  RECORDING_STARTED: 'stt.recording.started',
  RECORDING_STOPPED: 'stt.recording.stopped',
  RECORDING_UPLOADED: 'stt.recording.uploaded',
  RECORDING_DELETED: 'stt.recording.deleted',
  SESSION_EXPIRED: 'stt.session.expired',
} as const;
export type RecorderEvent = (typeof RecorderEvent)[keyof typeof RecorderEvent];
