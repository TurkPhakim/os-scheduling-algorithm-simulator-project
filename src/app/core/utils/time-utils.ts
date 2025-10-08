import type { GanttBlock } from '../models/gantt.model';

export function average(values: number[]): number {
  if (!values.length) return 0;
  return values.reduce((a, b) => a + b, 0) / values.length;
}

export function sum(values: number[]): number {
  return values.reduce((a, b) => a + b, 0);
}

export function calcMakespan(blocks: GanttBlock[]): number {
  if (!blocks.length) return 0;
  return Math.max(...blocks.map((b) => b.end));
}

export function calcBusyTime(blocks: GanttBlock[]): number {
  return blocks.filter((b) => b.pid !== 'idle').reduce((acc, b) => acc + (b.end - b.start), 0);
}

export function calcThroughput(nFinished: number, makespan: number): number {
  if (makespan <= 0) return 0;
  return nFinished / makespan;
}

export function calcCpuUtilization(busy: number, makespan: number): number {
  if (makespan <= 0) return 0;
  return (busy / makespan) * 100;
}

export const TimeUtils = {
  average,
  sum,
  calcMakespan,
  calcBusyTime,
  calcThroughput,
  calcCpuUtilization,
};
