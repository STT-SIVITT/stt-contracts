import type { RecordingListItemView } from './recordings';

export interface DashboardSummaryView {
  generatedAt: string;
  totals: {
    recordings: number;
    durationMs: number;
    size: number;
    cases: number;
    activeClients: number;
  };
  today: { recordings: number; durationMs: number };
  /** ค้างอัปโหลดเกิน 1 ชั่วโมง หรือระบบยกเลิกแล้ว */
  needsAttention: number;
  storageConfigured: boolean;
  mailConfigured: boolean;
  /** 14 วันล่าสุดรวมวันนี้ (วันไทย `YYYY-MM-DD`) — มีครบทุกวันแม้เป็น 0 */
  daily: { date: string; recordings: number; durationMs: number }[];
  topClients: { id: string; name: string; prefix: string; recordings: number; durationMs: number }[];
  latest: RecordingListItemView[];
}
