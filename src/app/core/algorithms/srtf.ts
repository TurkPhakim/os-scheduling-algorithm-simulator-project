/**
 * SRTF (Shortest Remaining Time First) — Preemptive SJF
 * เลือกโปรเซสที่เหลือเวลาน้อยที่สุดเสมอ หากมีงานเข้ามาใหม่ที่เหลือน้อยกว่า → preempt
 */

import type { Process } from '../models/process.model';
import type { GanttBlock } from '../models/gantt.model';
import type { ScheduleResult } from '../models/schedule.model';
import { calcMakespan } from '../models/gantt.model';

export function runSRTF(processes: Process[]): ScheduleResult {
  const procs = [...processes].sort((a, b) => a.arrival - b.arrival);
  const n = procs.length;
  const remaining = new Map<number, number>(procs.map((p) => [p.pid, p.burst]));
  const arrivalIdxByPid = new Map<number, number>(procs.map((p, idx) => [p.pid, idx]));

  const gantt: GanttBlock[] = [];
  const waitingTimes: Record<number, number> = {};
  const turnaroundTimes: Record<number, number> = {};

  let time = 0;
  let i = 0;
  let completed = 0;
  let currentPid: number | null = null;
  let blockStart = 0;

  const chooseReadyPid = (t: number): number | null => {
    let best: Process | null = null;
    for (let k = 0; k < i; k++) {
      const p = procs[k];
      const rem = remaining.get(p.pid)!;
      if (rem <= 0) continue;
      if (p.arrival > t) continue;
      if (!best) best = p;
      else {
        const brem = remaining.get(best.pid)!;
        if (
          rem < brem ||
          (rem === brem &&
            (p.arrival < best.arrival || (p.arrival === best.arrival && p.pid < best.pid)))
        ) {
          best = p;
        }
      }
    }
    return best ? best.pid : null;
  };

  while (completed < n) {
    while (i < procs.length && procs[i].arrival <= time) i++;

    const nextPid = chooseReadyPid(time);

    if (nextPid === null) {
      const nextArrival = procs[i]?.arrival;
      if (nextArrival === undefined) break;
      if (currentPid !== null) {
        if (blockStart < time) {
          gantt.push({
            pid: currentPid,
            start: blockStart,
            end: time,
            label: `P${currentPid} ${blockStart}-${time}`,
          });
        }
        currentPid = null;
      }
      gantt.push({ pid: 'idle', start: time, end: nextArrival, label: 'IDLE' });
      time = nextArrival;
      continue;
    }

    if (currentPid !== nextPid) {
      if (currentPid !== null && blockStart < time) {
        gantt.push({
          pid: currentPid,
          start: blockStart,
          end: time,
          label: `P${currentPid} ${blockStart}-${time}`,
        });
      }
      currentPid = nextPid;
      blockStart = time;
    }

    const rem = remaining.get(currentPid)!;
    remaining.set(currentPid, rem - 1);
    time += 1;

    if (remaining.get(currentPid)! === 0) {
      gantt.push({
        pid: currentPid,
        start: blockStart,
        end: time,
        label: `P${currentPid} ${blockStart}-${time}`,
      });
      completed++;
      currentPid = null;
    }
  }

  const completion: Record<number, number> = {};
  for (const g of gantt) {
    if (g.pid !== 'idle') completion[g.pid] = g.end;
  }
  for (const p of procs) {
    const finish = completion[p.pid] ?? 0;
    const tat = finish - p.arrival;
    const wt = tat - p.burst;
    turnaroundTimes[p.pid] = tat;
    waitingTimes[p.pid] = wt < 0 ? 0 : wt;
  }

  const makespan = calcMakespan(gantt);
  const busyTime = gantt.filter((g) => g.pid !== 'idle').reduce((s, g) => s + (g.end - g.start), 0);
  const avgWaiting = Object.values(waitingTimes).reduce((a, b) => a + b, 0) / (n || 1);
  const avgTurnaround = Object.values(turnaroundTimes).reduce((a, b) => a + b, 0) / (n || 1);
  const throughput = makespan ? n / makespan : 0;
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
