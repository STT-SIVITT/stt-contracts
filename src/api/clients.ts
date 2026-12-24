import type { ClientStatus } from '../enums/client';

export interface ClientListItemView {
  id: string;
  name: string;
  prefix: string;
  status: ClientStatus;
  activeKeyCount: number;
  recordingCount: number;
  lastUsedAt: string | null;
  createdAt: string;
}

export interface ClientKeyView {
  id: string;
  accessKey: string;
  /** 4 ตัวท้ายของ secret ไว้เทียบว่าเป็นคู่ไหน — ตัวเต็มเก็บเป็น hash ดูย้อนหลังไม่ได้ */
  secretLast4: string;
  createdAt: string;
  lastUsedAt: string | null;
  revokedAt: string | null;
}

export interface ClientView {
  id: string;
  name: string;
  prefix: string;
  status: ClientStatus;
  /** origin ที่ฝังหน้าบันทึกเสียงใน iframe ได้ · ว่าง = ฝังได้ทุกโดเมน */
  allowedOrigins: string[];
  note: string | null;
  recordingCount: number;
  keys: ClientKeyView[];
  createdAt: string;
  updatedAt: string;
}

/** คำตอบตอนออก key ใหม่ — `secretKey` ถูกส่งออกครั้งนี้ครั้งเดียว */
export interface IssuedClientKeyView {
  id: string;
  accessKey: string;
  secretKey: string;
}

export interface ClientOptionView {
  id: string;
  name: string;
  prefix: string;
}

export const CLIENT_ALLOWED_ORIGINS_MAX = 20;

/** `https://app.example.com/path` → `https://app.example.com` · ใช้ไม่ได้ → `null` */
export function normalizeOrigin(value: string): string | null {
  try {
    const url = new URL(value.trim());
    const isLocal = url.hostname === 'localhost' || url.hostname === '127.0.0.1';
    if (url.protocol !== 'https:' && !(url.protocol === 'http:' && isLocal)) return null;
    if (url.username || url.password || url.hostname.includes('*')) return null;
    return url.origin;
  } catch {
    return null;
  }
}
