import type { GanttBlock } from './gantt.model';

/**
 * ผลลัพธ์รวมจากการรันอัลกอริทึม Scheduling
 * - gantt: ลิสต์บล็อคตามลำดับเวลา (รวม idle ได้)
 * - waitingTimes/turnaroundTimes: เก็บตาม pid
 * - avgWaiting/avgTurnaround: ค่าเฉลี่ย
 * - throughput: n_finished / makespan
 * - cpuUtilization: (busy_time / makespan) * 100
 */
export interface ScheduleResult {
  gantt: GanttBlock[];
  waitingTimes: Record<number, number>;
  turnaroundTimes: Record<number, number>;
  avgWaiting: number;
  avgTurnaround: number;
  throughput: number;
  cpuUtilization: number;
}
