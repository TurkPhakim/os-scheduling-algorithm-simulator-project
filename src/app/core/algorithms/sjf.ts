/**
 * SJF (Shortest Job First)
 * Non-preemptive — เลือกโปรเซสที่มี Burst time สั้นที่สุดใน Ready Queue
 */

import type { Process } from '../models/process.model';
import type { GanttBlock } from '../models/gantt.model';
import type { ScheduleResult } from '../models/schedule.model';
import { calcMakespan } from '../models/gantt.model';

export function runSJF(processes: Process[]): ScheduleResult {
  const gantt: GanttBlock[] = [];
  const ready: Process[] = [];
  const procs = [...processes].sort((a, b) => a.arrival - b.arrival);

  const waitingTimes: Record<number, number> = {};
  const turnaroundTimes: Record<number, number> = {};

  let time = 0;
  let completed = 0;
  let i = 0;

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

    ready.sort((a, b) => a.burst - b.burst || a.arrival - b.arrival);
    const current = ready.shift()!;
    const start = time;
    const end = start + current.burst;
    gantt.push({
      pid: current.pid,
      start,
      end,
      label: `P${current.pid} ${start}-${end}`,
    });

    waitingTimes[current.pid] = start - current.arrival;
    turnaroundTimes[current.pid] = end - current.arrival;

    time = end;
    completed++;
  }

  const n = procs.length || 1;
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
