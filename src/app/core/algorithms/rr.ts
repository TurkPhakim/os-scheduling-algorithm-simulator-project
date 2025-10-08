/**
 * RR (Round Robin) — Preemptive โดย Time Quantum
 * หมุนคิวทีละ quantum; ถ้ายังเหลือให้ไปเข้าท้ายคิวใหม่
 */

import type { Process } from '../models/process.model';
import type { GanttBlock } from '../models/gantt.model';
import type { ScheduleResult } from '../models/schedule.model';
import { calcMakespan } from '../models/gantt.model';

export function runRR(processes: Process[], quantum: number = 1): ScheduleResult {
  if (!Number.isFinite(quantum) || quantum <= 0) quantum = 1;

  const procs = [...processes].sort((a, b) => a.arrival - b.arrival);
  const rem = new Map<number, number>(procs.map((p) => [p.pid, p.burst]));
  const ready: Process[] = [];
  const gantt: GanttBlock[] = [];

  let i = 0;
  let time = 0;

  const pushBlock = (pid: number | 'idle', start: number, end: number) => {
    if (start === end) return;
    const last = gantt[gantt.length - 1];
    if (last && last.pid === pid && last.end === start) {
      last.end = end;
      last.label = last.pid === 'idle' ? 'IDLE' : `P${last.pid} ${last.start}-${last.end}`;
    } else {
      gantt.push({ pid, start, end, label: pid === 'idle' ? 'IDLE' : `P${pid} ${start}-${end}` });
    }
  };

  const enqueueArrivals = () => {
    while (i < procs.length && procs[i].arrival <= time) ready.push(procs[i++]);
  };

  while (i < procs.length || ready.length > 0) {
    enqueueArrivals();

    if (ready.length === 0) {
      const nextArrival = procs[i]?.arrival;
      if (nextArrival === undefined) break;
      pushBlock('idle', time, nextArrival);
      time = nextArrival;
      continue;
    }

    const current = ready.shift()!;
    const remain = rem.get(current.pid)!;
    const slice = Math.min(quantum, remain);

    pushBlock(current.pid, time, time + slice);
    time += slice;
    const left = remain - slice;
    rem.set(current.pid, left);

    enqueueArrivals();

    if (left > 0) {
      ready.push(current);
    }
  }

  const completion: Record<number, number> = {};
  for (const g of gantt) if (g.pid !== 'idle') completion[g.pid] = g.end;

  const waitingTimes: Record<number, number> = {};
  const turnaroundTimes: Record<number, number> = {};
  for (const p of procs) {
    const finish = completion[p.pid] ?? 0;
    const tat = finish - p.arrival;
    const wt = tat - p.burst;
    turnaroundTimes[p.pid] = tat;
    waitingTimes[p.pid] = wt < 0 ? 0 : wt;
  }

  const makespan = calcMakespan(gantt);
  const busyTime = gantt.filter((g) => g.pid !== 'idle').reduce((s, g) => s + (g.end - g.start), 0);
  const avgWaiting = Object.values(waitingTimes).reduce((a, b) => a + b, 0) / (procs.length || 1);
  const avgTurnaround =
    Object.values(turnaroundTimes).reduce((a, b) => a + b, 0) / (procs.length || 1);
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
