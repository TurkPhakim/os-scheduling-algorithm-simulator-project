/**
 * FCFS (First Come, First Served)
 * เป็นอัลกอริทึมแบบ Non-preemptive
 * รันโปรเซสตามลำดับ arrival (ใครมาก่อนรันก่อน)
 */

import type { Process } from '../models/process.model';
import type { GanttBlock } from '../models/gantt.model';
import type { ScheduleResult } from '../models/schedule.model';
import { calcMakespan } from '../models/gantt.model';

export function runFCFS(processes: Process[]): ScheduleResult {
  const sorted = [...processes].sort((a, b) => a.arrival - b.arrival);
  const gantt: GanttBlock[] = [];

  let time = 0;
  for (const p of sorted) {
    if (time < p.arrival) {
      gantt.push({ pid: 'idle', start: time, end: p.arrival, label: 'IDLE' });
      time = p.arrival;
    }

    const start = time;
    const end = start + p.burst;
    gantt.push({
      pid: p.pid,
      start,
      end,
      label: `P${p.pid} ${start}-${end}`,
    });
    time = end;
  }

  const waitingTimes: Record<number, number> = {};
  const turnaroundTimes: Record<number, number> = {};

  for (const p of sorted) {
    const block = gantt.find((g) => g.pid === p.pid)!;
    const start = block.start;
    const finish = block.end;
    waitingTimes[p.pid] = start - p.arrival;
    turnaroundTimes[p.pid] = finish - p.arrival;
  }

  const n = sorted.length || 1;
  const avgWaiting = Object.values(waitingTimes).reduce((a, b) => a + b, 0) / n;
  const avgTurnaround = Object.values(turnaroundTimes).reduce((a, b) => a + b, 0) / n;

  const makespan = calcMakespan(gantt);
  const busyTime = gantt
    .filter((g) => g.pid !== 'idle')
    .reduce((sum, g) => sum + (g.end - g.start), 0);
  const throughput = n / makespan;
  const cpuUtilization = (busyTime / makespan) * 100;

  return {
    gantt,
    waitingTimes,
    turnaroundTimes,
    avgWaiting,
    avgTurnaround,
    throughput,
    cpuUtilization,
  };
}
