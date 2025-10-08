/**
 * บล็อคสำหรับวาด Gantt
 * - pid: เลขโปรเซส หรือ 'idle' เมื่อไม่มีงานรัน
 * - start/end: ขอบเขตเวลา (end > start)
 * - label: ข้อความสั้น ๆ แสดงบนบล็อค (เช่น "P1 0–4") ใช้เพื่อ UI เท่านั้น (optional)
 */
export type GanttPid = number | 'idle';

export interface GanttBlock {
  pid: GanttPid;
  start: number;
  end: number;
  label?: string;
}

export function calcMakespan(blocks: readonly GanttBlock[]): number {
  if (!blocks.length) return 0;
  return Math.max(...blocks.map((b) => b.end));
}
