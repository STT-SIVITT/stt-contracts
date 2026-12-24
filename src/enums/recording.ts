/**
 * สถานะไฟล์เสียง
 * UPLOADING → READY เมื่อส่งครบทุกส่วน · UPLOADING → FAILED เมื่อค้างเกินกำหนดแล้วระบบยกเลิกให้
 */
export const RecordingStatus = {
  UPLOADING: 'UPLOADING',
  READY: 'READY',
  FAILED: 'FAILED',
} as const;
export type RecordingStatus = (typeof RecordingStatus)[keyof typeof RecordingStatus];
export const RECORDING_STATUSES = Object.values(RecordingStatus) as readonly RecordingStatus[];

/** ที่เก็บไฟล์จริง — LOCAL ใช้ได้เฉพาะตอน dev ที่ยังไม่ได้ตั้งค่า S3 */
export const StorageDriver = { S3: 's3', LOCAL: 'local' } as const;
export type StorageDriver = (typeof StorageDriver)[keyof typeof StorageDriver];

/** ชนิดไฟล์ที่เบราว์เซอร์บันทึกได้ → นามสกุลไฟล์ (เทียบเฉพาะส่วนก่อน `;codecs=`) */
export const AUDIO_MIME_EXTENSION: Readonly<Record<string, string>> = {
  'audio/webm': 'webm',
  'audio/ogg': 'ogg',
  'audio/mp4': 'm4a',
  'audio/mpeg': 'mp3',
  'audio/wav': 'wav',
};

export function baseMime(mime: string): string {
  return mime.split(';')[0].trim().toLowerCase();
}

/** ขนาดต่อส่วนตอนอัปโหลด — S3 บังคับอย่างน้อย 5 MiB ทุกส่วนยกเว้นส่วนสุดท้าย */
export const UPLOAD_PART_SIZE = 5 * 1024 * 1024;

/** จำนวนแท่งของคลื่นเสียงย่อที่เก็บไว้แสดงในรายการ (ค่า 0–100) */
export const WAVEFORM_BARS = 96;
