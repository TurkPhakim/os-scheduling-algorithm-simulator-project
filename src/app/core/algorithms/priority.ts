/**
 * Priority Scheduling — Non-preemptive (เลขน้อย = ความสำคัญสูงกว่า)
 * ณ เวลา t เลือกโปรเซสที่ priority ต่ำสุดใน Ready Queue แล้วรันจนจบ
 */

import type { Process } from '../models/process.model';
import type { GanttBlock } from '../models/gantt.model';
import type { ScheduleResult } from '../models/schedule.model';
import { calcMakespan } from '../models/gantt.model';

export function runPriority(processes: Process[]): ScheduleResult {
  const procs = [...processes].sort((a, b) => a.arrival - b.arrival);
  const ready: Process[] = [];
  const gantt: GanttBlock[] = [];

  const waitingTimes: Record<number, number> = {};
  const turnaroundTimes: Record<number, number> = {};

  let i = 0;
  let time = 0;
  let completed = 0;

  while (completed < procs.length) {
    while (i < procs.length && procs[i].arrival <= time) {
      ready.push(procs[i++]);
    }
    if (ready.length === 0) {
      const nextArrival = procs[i]?.arrival ?? time + 1;
      gantt.push({ pid: 'idle', start: time, end: nextArrival, label: 'IDLE' });
      time = nextArrival;
      continue;
    }
    ready.sort((a, b) => {
      const pa = a.priority ?? Number.POSITIVE_INFINITY;
      const pb = b.priority ?? Number.POSITIVE_INFINITY;
      return pa - pb || a.arrival - b.arrival || a.pid - b.pid;
    });
    const p = ready.shift()!;
    const start = time;
    const end = start + p.burst;
    gantt.push({ pid: p.pid, start, end, label: `P${p.pid} ${start}-${end}` });
    waitingTimes[p.pid] = start - p.arrival;
    turnaroundTimes[p.pid] = end - p.arrival;
    time = end;
    completed++;
  }

  const n = procs.length || 1;
  const avgWaiting = Object.values(waitingTimes).reduce((a, b) => a + b, 0) / n;
  const avgTurnaround = Object.values(turnaroundTimes).reduce((a, b) => a + b, 0) / n;
  const makespan = calcMakespan(gantt);
  const busyTime = gantt.filter((g) => g.pid !== 'idle').reduce((s, g) => s + (g.end - g.start), 0);
  const throughput = makespan ? procs.length / makespan : 0;
  const cpuUtilization = makespan ? (busyTime / makespan) * 100 : 0;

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
